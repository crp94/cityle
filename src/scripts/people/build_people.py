"""Writes src/data/people.json (city size and density) and src/data/countries.json (country figures).

    python3 src/scripts/people/build_people.py CACHE_DIR      (needs openpyxl and xlrd)

Put these three UN files in CACHE_DIR first (all CC BY 3.0 IGO); the country files download themselves.

- WUP2025-F21-DEGURBA-Cities_Pop.xlsx and WUP2025-F34-DEGURBA-Cities_Pop_density.xlsx, from
  https://population.un.org/wup/assets/Download/Cities/ - World Urbanization Prospects 2025: every
  "dense city" (joined-up area of at least 1,500 people per km2), by one rule for the whole world.
- WUP2018-F12-Cities_Over_300K.xls, from
  https://web.archive.org/web/2023id_/https://population.un.org/wup/Download/Files/ - World Urbanization
  Prospects 2018: the urban agglomeration as each country draws it, projected to 2025.

Neither alone gives a fair metro size. The dense city leaves out low-rise suburbs (Dallas would have 1.5
million people); national borders cut some cities short (Jakarta 12 million, Colombo 0.7). So the metro
population is the larger of the two counts for 2025, and `count` says which one it is.
Density is always that of the dense city.

Three low-rise cities are too small for the 2018 list, and their dense city is only a fraction of them, so
their size comes from the national statistics office (NATIONAL_COUNT below).

Country figures come from Our World in Data (CC BY 4.0): median age (UN WPP 2024), GDP per person at
purchasing power parity in 2021 prices (World Bank), CO2 from fossil fuels and industry per person
(Global Carbon Budget) and the Gini index (World Bank PIP). Each is [value, year].
"""
import csv, json, math, os, re, sys, unicodedata, urllib.request
import openpyxl, xlrd

CACHE = os.path.abspath(sys.argv[1])
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../..'))
YEAR = 2025
# A Gini index older than this says too little about today.
OLDEST_FIGURE = 2010
COUNTRY_SERIES = {
    'medianAge': ('median-age', 1),
    'gdpPerPerson': ('gdp-per-capita-worldbank', 0),
    'co2PerPerson': ('co-emissions-per-capita', 2),
    'gini': ('economic-inequality-gini-index', 2),
}
# Cities whose record is not the one the rules below would pick: the UN's name for it.
DENSE_CITY = {'durban-za': 'Durban', 'brasilia-br': 'Brasília', 'conakry-gn': 'Coyah (Conacry)'}
AGGLOMERATION = {'dallas-us': 'Dallas-Fort Worth'}
# The UN's population map misses most of Iquitos (71,000 people instead of about half a million).
BAD_DENSE_CITY = {'iquitos-pe'}

# Australian Bureau of Statistics, Regional population 2024-25 (CC BY 4.0), significant urban areas, June 2025;
# US Census Bureau, metropolitan area estimates, vintage 2024 (public domain), July 2024.
NATIONAL_COUNT = {'hobart-au': 233736, 'geelong-au': 314381, 'anchorage-us': 407213}

def distance_km(lat1, lng1, lat2, lng2):
    lat1, lng1, lat2, lng2 = map(math.radians, (lat1, lng1, lat2, lng2))
    h = math.sin((lat2 - lat1) / 2) ** 2 + math.cos(lat1) * math.cos(lat2) * math.sin((lng2 - lng1) / 2) ** 2
    return 12742 * math.asin(math.sqrt(h))

def key(name):
    return re.sub('[^a-z]', '', unicodedata.normalize('NFD', name).lower())

dense, iso3 = {}, {}
for field, file in (('population', 'F21-DEGURBA-Cities_Pop'), ('density', 'F34-DEGURBA-Cities_Pop_density')):
    rows = openpyxl.load_workbook(f'{CACHE}/WUP2025-{file}.xlsx', read_only=True)['Data'].iter_rows(values_only=True)
    header = next(row for row in rows if row and 'City_Code' in row)
    at = {str(name): i for i, name in enumerate(header)}
    for row in rows:
        if row[at['City_Code']] is None:
            continue
        iso3[row[at['ISO2_Code']]] = row[at['ISO3_Code']]
        if row[at[str(YEAR)]]:
            dense.setdefault(row[at['City_Code']], {
                'name': row[at['City_Name']], 'country': row[at['ISO2_Code']],
                'lat': row[at['PWCent_Latitude']], 'lng': row[at['PWCent_Longitude']],
            })[field] = row[at[str(YEAR)]]

sheet = xlrd.open_workbook(f'{CACHE}/WUP2018-F12-Cities_Over_300K.xls').sheet_by_index(0)
year_column = sheet.row_values(16).index(YEAR)
agglomerations = [
    {'name': row[4], 'lat': float(row[6]), 'lng': float(row[7]), 'population': row[year_column]}
    for row in (sheet.row_values(i) for i in range(17, sheet.nrows)) if row[4]
]

def find_dense(city):
    options = []
    for record in dense.values():
        if record['country'] != city['countryCode'] or abs(record['lat'] - city['lat']) > 0.6:
            continue
        far = distance_km(city['lat'], city['lng'], record['lat'], record['lng'])
        if city['id'] in DENSE_CITY:
            if far < 60 and record['name'] == DENSE_CITY[city['id']]:
                return record
            continue
        # The biggest dense city whose own circle holds the city's coordinates.
        radius = math.sqrt(record['population'] * 1000 / record['density'] / math.pi)
        if far < max(12, 1.3 * radius):
            options.append(record)
    return max(options, key=lambda record: record['population'], default=None)

def find_agglomeration(city):
    near = sorted(((distance_km(city['lat'], city['lng'], r['lat'], r['lng']), r) for r in agglomerations), key=lambda x: x[0])
    near = [(far, record) for far, record in near if far < 60]
    if city['id'] in AGGLOMERATION:
        return next(record for _, record in near if record['name'] == AGGLOMERATION[city['id']])
    same_name = [r for far, r in near if far < 40 and key(r['name'])[:4] == key(city['name'])[:4]]
    return next(iter(same_name + [r for far, r in near if far < 12]), None)

cities = json.load(open(ROOT + '/src/data/curated-cities.json'))
people = {}
for city in cities:
    core = None if city['id'] in BAD_DENSE_CITY else find_dense(city)
    wide = find_agglomeration(city)
    best = max((r for r in (core, wide) if r), key=lambda r: r['population'])
    people[city['id']] = {
        'population': round(best['population']) * 1000,
        'count': 'dense-city' if best is core else 'agglomeration',
        **({'density': round(core['density'])} if core else {}),
    }
    if city['id'] in NATIONAL_COUNT:
        people[city['id']].update(population=round(NATIONAL_COUNT[city['id']], -3), count='national')
    if not core or not wide or key(best['name'])[:4] != key(city['name'])[:4]:
        print(city['id'], '| dense:', core and core['name'], '| agglomeration:', wide and wide['name'])

countries = {code: {} for code in sorted({city['countryCode'] for city in cities})}
for field, (slug, digits) in COUNTRY_SERIES.items():
    path = f'{CACHE}/{slug}.csv'
    if not os.path.exists(path):
        url = f'https://ourworldindata.org/grapher/{slug}.csv?v=1&csvType=full&useColumnShortNames=true'
        with urllib.request.urlopen(urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})) as response:
            open(path, 'wb').write(response.read())
    latest = {}
    for row in csv.reader(open(path)):
        if row[3] and row[2].isdigit() and OLDEST_FIGURE <= int(row[2]) <= YEAR:
            if row[1] not in latest or int(row[2]) > latest[row[1]][1]:
                latest[row[1]] = [round(float(row[3]), digits or None), int(row[2])]
    for code, figures in countries.items():
        if iso3[code] in latest:
            figures[field] = latest[iso3[code]]
    print(field, 'missing for', [code for code, figures in countries.items() if field not in figures])

for name, records in (('people', people), ('countries', countries)):
    lines = ',\n'.join(f'{json.dumps(id)}: {json.dumps(record)}' for id, record in records.items())
    open(f'{ROOT}/src/data/{name}.json', 'w').write('{\n' + lines + '\n}\n')
