"""Writes src/data/air.json: each city's mean PM2.5 (µg/m³) for 2021-2023.

    python3 src/scripts/air/build_pm25.py CACHE_DIR      (needs numpy and netCDF4)

Source: SatPM2.5 V6.GL.02.04 (Atmospheric Composition Analysis Group, Washington University in
St. Louis; Shen et al. 2024, doi:10.1021/acsestair.3c00054; CC BY 4.0,
https://www.satpm.org/v6-gl-02-04), annual maps at 0.1 degrees made
from satellites, a chemical model and ground monitors. The value is the mean of the land cells whose
centre lies within RADIUS_KM of the city's coordinates, or of the nearest land cell if there are none.
"""
import json, math, os, sys, urllib.request
import numpy as np
from netCDF4 import Dataset

CACHE = os.path.abspath(sys.argv[1])
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../..'))
URL = 'https://satpmdata.s3.amazonaws.com/archive/V6GL0204/CNNPM25c0p10/Annual/GL/V6GL02.04.CNNPM25.0p10.GL.{0}01-{0}12.nc'
YEARS = (2021, 2022, 2023)
RADIUS_KM = 10

def distance_km(lat, lng, lats, lngs):
    lat, lng, lats, lngs = map(np.radians, (lat, lng, lats, lngs))
    h = np.sin((lats - lat) / 2) ** 2 + np.cos(lat) * np.cos(lats) * np.sin((lngs - lng) / 2) ** 2
    return 12742 * np.arcsin(np.sqrt(h))

maps = []
os.makedirs(CACHE, exist_ok=True)
for year in YEARS:
    path = os.path.join(CACHE, f'{year}.nc')
    if not os.path.exists(path):
        urllib.request.urlretrieve(URL.format(year), path)
    with Dataset(path) as data:
        lats, lngs = data['lat'][:].filled(), data['lon'][:].filled()
        maps.append(data['PM25'][:].filled(np.nan))
mean = np.mean(maps, axis=0)

result = {}
for city in json.load(open(ROOT + '/src/data/curated-cities.json')):
    rows = np.where(abs(lats - city['lat']) < 0.5)[0]
    cols = np.where(abs(lngs - city['lng']) < 0.5 / math.cos(math.radians(city['lat'])))[0]
    values = mean[np.ix_(rows, cols)]
    far = distance_km(city['lat'], city['lng'], *np.meshgrid(lats[rows], lngs[cols], indexing='ij'))
    far[np.isnan(values)] = np.inf
    near = far <= RADIUS_KM
    if not near.any():
        near = far == far.min()
        print(city['id'], 'has no land cell in range; nearest is', round(float(far.min()), 1), 'km away')
    result[city['id']] = round(float(values[near].mean()), 1)

lines = ',\n'.join(f'{json.dumps(id)}: {value}' for id, value in result.items())
open(ROOT + '/src/data/air.json', 'w').write('{\n' + lines + '\n}\n')
print(len(result), 'cities')
