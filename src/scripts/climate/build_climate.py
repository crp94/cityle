"""Builds src/data/climate.json: sourced monthly climate for each city, and its 2041-2070 projection.

    python3 src/scripts/climate/build_climate.py CACHE_DIR      (needs numpy)

CACHE_DIR holds the CHELSA samples written by sample_chelsa.py; the station files are downloaded into it.

Today, in this order, from the nearest station within 40 km and 200 m of elevation:
  1. "normals": WMO Climatological Standard Normals 1991-2020 (NCEI accession 0253808, doi:10.25921/800j-vn07)
  2. "archive": means from GHCN-Monthly v4, with at least 10 years of 1981-2020 for every calendar month. Rain falls back
     to 1951-2020 where no station has that. The years really covered are kept with the value.
  3. "grid":    CHELSA V2.1, 1981-2010 (CC0, doi:10.16904/envidat.228)
A station is skipped when it disagrees with the CHELSA grid far beyond the grid's usual error, which catches
wrong coordinates and typing errors in the station tables.

2041-2070: the change from 1981-2010 that CHELSA V2.1 gives for each of five CMIP6 models, less the
warming between 1981-2010 and the years of today's value (from GHCN-Monthly), added to today's values.
"""
import csv, io, json, math, os, statistics, sys, tarfile, urllib.request
from concurrent.futures import ThreadPoolExecutor

CACHE = os.path.abspath(sys.argv[1])
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../..'))
CITIES = json.load(open(f'{ROOT}/src/data/curated-cities.json'))
NCEI = 'https://www.ncei.noaa.gov'
NORMALS = f'{NCEI}/data/oceans/archive/arc0216/0253808/6.6/data/0-data/data-composite-primary-parameters/wmo_normals_9120_'
RAIN = f'{NCEI}/data/ghcnm/v4/precipitation'
MODELS = ['GFDL-ESM4', 'IPSL-CM6A-LR', 'MPI-ESM1-2-HR', 'MRI-ESM2-0', 'UKESM1-0-LL']
MONTHS = range(1, 13)


def fetch(url, name):
    path = f'{CACHE}/dl/{name}'
    if not os.path.exists(path):
        os.makedirs(os.path.dirname(path), exist_ok=True)
        urllib.request.urlretrieve(url, path + '.part')
        os.replace(path + '.part', path)
    return path


def distance_km(lat1, lon1, lat2, lon2):
    lat1, lon1, lat2, lon2 = map(math.radians, (lat1, lon1, lat2, lon2))
    h = math.sin((lat2 - lat1) / 2) ** 2 + math.cos(lat1) * math.cos(lat2) * math.sin((lon2 - lon1) / 2) ** 2
    return 12742 * math.asin(math.sqrt(h))


def nearby(stations, city):
    """Stations as (km, station), nearest first. A station is (lat, lon, elevation, name, key)."""
    found = []
    for s in stations:
        if abs(s[0] - city['lat']) < 0.4 and abs(s[2] - city['elevation_m']) <= 200:
            km = distance_km(city['lat'], city['lng'], s[0], s[1])
            if km <= 40:
                found.append((km, s))
    return sorted(found, key=lambda x: x[0])


def normals(kind):
    out = []
    for row in csv.reader(open(fetch(f'{NORMALS}{kind}.csv', f'wmo_normals_9120_{kind}.csv'))):
        row = [cell.strip() for cell in row]
        try:
            months = [float(x) for x in row[9:21]]
            place = [float(x) for x in row[4:7]]
        except ValueError:
            continue  # heading, or a month is missing
        if len(months) == 12 and min(months) > -90:
            out.append((*place, row[8], months))
    return out


def monthly_means(readings, since):
    """readings: {month: {year: value}} -> (twelve means, years), or None when the record is too short."""
    kept = {m: {y: v for y, v in readings.get(m, {}).items() if y >= since} for m in MONTHS}
    if any(len(kept[m]) < 10 for m in MONTHS):
        return None
    years = {y for m in MONTHS for y in kept[m]}
    return [statistics.fmean(kept[m].values()) for m in MONTHS], f'{min(years)}-{max(years)}'


def archive_temps():
    """Mean temperature stations of GHCN-Monthly near any city, with their readings."""
    tar = tarfile.open(fetch(f'{NCEI}/pub/data/ghcn/v4/ghcnm.tavg.latest.qcu.tar.gz', 'tavg.tgz'))
    files = {m.name.rsplit('.', 1)[1]: m for m in tar.getmembers() if m.isfile()}
    places = {}
    for line in io.TextIOWrapper(tar.extractfile(files['inv']), errors='replace'):
        places[line[:11]] = (float(line[12:20]), float(line[21:30]), float(line[31:37]), line[38:68].strip())
    wanted = {s[4] for c in CITIES for _, s in nearby([(*p, i) for i, p in places.items()], c)}
    readings = {}
    for line in io.TextIOWrapper(tar.extractfile(files['dat']), errors='replace'):
        if line[:11] in wanted and '1951' <= line[11:15] <= '2020':
            for m in MONTHS:
                cell = line[19 + (m - 1) * 8:27 + (m - 1) * 8]
                if cell[:5] != '-9999' and cell[6] == ' ':
                    readings.setdefault(line[:11], {}).setdefault(m, {})[line[11:15]] = int(cell[:5]) / 100
    return [(*places[i], r) for i, r in readings.items()]


def warming_since_grid(city, stations, years):
    """How much warmer the region was in `years` than in 1981-2010, the period the projections start from.

    Median of the stations around the city that cover both periods, in degrees C.
    """
    first, last = years.split('-')
    if years == '1981-2010':
        return 0

    def mean(readings, a, b):
        values = [v for y, v in readings.items() if a <= y <= b]
        return statistics.fmean(values) if len(values) >= 0.7 * (int(b) - int(a) + 1) else None

    def shift(readings):
        pairs = [(mean(readings.get(m, {}), first, last), mean(readings.get(m, {}), '1981', '2010')) for m in MONTHS]
        return None if any(None in p for p in pairs) else statistics.fmean(a - b for a, b in pairs)

    for radius in (1500, 3000, 6000):
        shifts = [shift(s[4]) for s in stations if distance_km(city['lat'], city['lng'], s[0], s[1]) <= radius]
        shifts = [s for s in shifts if s is not None]
        if len(shifts) >= 5:
            return statistics.median(shifts)
    raise ValueError(f'no stations to compare {years} with 1981-2010 around {city["id"]}')


def rain_stations():
    out = []
    for line in open(fetch(f'{RAIN}/doc/ghcn-m_v4_prcp_inventory.txt', 'prcp_inv.txt'), errors='replace'):
        if int(line[86:90]) <= 2010 and int(line[91:95]) >= 1961:
            out.append((float(line[12:20]), float(line[21:30]), float(line[31:37]), line[41:79].strip(), line[:11]))
    return out


def archive_rain(station_id):
    try:
        path = fetch(f'{RAIN}/access/{station_id}.csv', f'prcp/{station_id}.csv')
    except urllib.error.HTTPError:
        return {}
    readings = {}
    for row in csv.reader(open(path, errors='replace')):
        year, month, value, quality, source = row[5][:4], int(row[5][4:6]), int(row[6]), row[8].strip(), row[9].strip()
        # Source S is the Global Summary of the Day, whose terms limit reuse.
        if '1951' <= year <= '2020' and not quality and source != 'S':
            readings.setdefault(month, {})[year] = max(value, 0) / 10
    return readings


def sample(name):
    return json.load(open(f'{CACHE}/clim/{name}.json'))


def main():
    now_t = [sample(f'now_tas_{m:02d}') for m in MONTHS]
    now_p = [sample(f'now_pr_{m:02d}') for m in MONTHS]
    now_high, now_rain = sample('now_bio5'), sample('now_bio12')
    future = {(s, g): ([sample(f'{s}_{g}_tas_{m:02d}') for m in MONTHS], sample(f'{s}_{g}_bio12'), sample(f'{s}_{g}_bio5'))
              for s in ('ssp370', 'ssp126') for g in MODELS}
    norm_t, norm_p, norm_x = normals('TAVG'), normals('PRCP'), normals('TMAX')
    arch_t, arch_p = archive_temps(), rain_stations()

    def source(kind, found, years):
        km, s = found
        return {'kind': kind, 'station': ' '.join(s[3].replace('_', ' ').split()), 'km': round(km), 'years': years}

    grid = {'kind': 'grid', 'years': '1981-2010'}

    def build(city):
        i = city['id']
        grid_t, grid_p = [t[i] for t in now_t], [p[i] for p in now_p]

        def temp_ok(months):
            return abs(statistics.fmean(months) - statistics.fmean(grid_t)) <= 4

        def rain_ok(months):
            # The grid is far too wet in dry valleys below high mountains, so the lower limit is loose.
            return abs(sum(months) - sum(grid_p)) < 80 or 1 / 3.5 < sum(months) / sum(grid_p) < 2.2

        def from_archive(stations, readings_of, ok, starts):
            for since in starts:
                for km, s in stations:
                    means = monthly_means(readings_of(s), since)
                    if means and ok(means[0]):
                        return means[0], source('archive', (km, s), means[1])
            return None

        def today(official, archive, readings_of, ok, fallback, starts):
            hit = next((x for x in nearby(official, city) if ok(x[1][4])), None)
            if hit:
                return hit[1][4], source('normals', hit, '1991-2020')
            return from_archive(nearby(archive, city)[:40], readings_of, ok, starts) or (fallback, grid)

        # Older temperatures would miss warming that has already happened. Rain has no such steady trend.
        temps, temp_source = today(norm_t, arch_t, lambda s: s[4], temp_ok, grid_t, ['1981'])
        rain, rain_source = today(norm_p, arch_p, lambda s: archive_rain(s[4]), rain_ok, grid_p, ['1981', '1951'])

        # Mean daily high of the hottest month. Without a station, the grid's day-to-mean gap goes on the local mean.
        hit = next((x for x in nearby(norm_x, city) if -4 <= max(x[1][4]) - now_high[i] <= 7), None)
        if hit:
            high, high_source = max(hit[1][4]), source('normals', hit, '1991-2020')
        else:
            high = max(temps) + now_high[i] - max(grid_t)
            high_source = {**grid, **({} if temp_source is grid else {'adjusted': True})}

        # The projected change starts from 1981-2010. Take off what today's values already contain.
        done = warming_since_grid(city, arch_t, temp_source['years'])
        done_high = warming_since_grid(city, arch_t, high_source['years']) if hit else done

        def change(scenario):
            runs = []
            for g in MODELS:
                t, p, x = future[scenario, g]
                monthly = [t[m][i] - grid_t[m] - done for m in range(12)]
                runs.append((monthly, statistics.fmean(monthly), (p[i] / now_rain[i] - 1) * 100, x[i] - now_high[i] - done_high))
            return runs

        def spread(values, digits):
            values = [round(v, digits) for v in values]
            return {'mid': round(statistics.median(values), digits), 'low': min(values), 'high': max(values)}

        high_runs = change('ssp370')
        return i, {
            'temps': [round(v, 1) for v in temps], 'tempSource': temp_source,
            'rain': [round(v, 1) for v in rain], 'rainSource': rain_source,
            'hottestMonthHigh': round(high, 1), 'highSource': high_source,
            'ssp370': {
                'monthlyWarming': [round(statistics.median(r[0][m] for r in high_runs), 1) for m in range(12)],
                'warming': spread([r[1] for r in high_runs], 1),
                'rainPct': spread([r[2] for r in high_runs], 0),
                'highChange': spread([r[3] for r in high_runs], 1),
            },
            'ssp126': {'warming': spread([r[1] for r in change('ssp126')], 1)},
        }

    with ThreadPoolExecutor(16) as pool:
        out = dict(pool.map(build, CITIES))
    with open(f'{ROOT}/src/data/climate.json', 'w') as f:
        f.write('{\n' + ',\n'.join(f'{json.dumps(k)}: {json.dumps(v, ensure_ascii=False)}' for k, v in out.items()) + '\n}\n')
    for field in ('tempSource', 'rainSource', 'highSource'):
        kinds = [v[field]['kind'] for v in out.values()]
        print(field, {k: kinds.count(k) for k in sorted(set(kinds))})


main()
