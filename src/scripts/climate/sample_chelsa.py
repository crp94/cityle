"""Reads CHELSA V2.1 climatologies (CC0, doi:10.16904/envidat.228) at each city's coordinates.

    python3 src/scripts/climate/sample_chelsa.py CACHE_DIR      (needs numpy)

The maps are GeoTIFFs with one compressed strip per pixel row, so each city needs one small
range request. Writes CACHE_DIR/clim/<map>.json, and skips maps already done.
"""
import http.client, json, os, struct, sys, threading, time, zlib
from concurrent.futures import ThreadPoolExecutor
import numpy as np
CACHE = os.path.abspath(sys.argv[1]); os.makedirs(CACHE + '/clim', exist_ok=True)
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../..'))
CITIES = json.load(open(ROOT + '/src/data/curated-cities.json'))
HOST, ROOT = 'os.zhdk.cloud.switch.ch', '/chelsav2/GLOBAL/climatologies/'
MODELS = {'GFDL-ESM4': 'gfdl-esm4_r1i1p1f1', 'IPSL-CM6A-LR': 'ipsl-cm6a-lr_r1i1p1f1', 'MPI-ESM1-2-HR': 'mpi-esm1-2-hr_r1i1p1f1',
          'MRI-ESM2-0': 'mri-esm2-0_r1i1p1f1', 'UKESM1-0-LL': 'ukesm1-0-ll_r1i1p1f1'}
jobs = [(f'now_{v}_{m:02d}', f'1981-2010/{v}/CHELSA_{v}_{m:02d}_1981-2010_V.2.1.tif', v) for v in ('tas', 'pr') for m in range(1, 13)]
jobs += [(f'now_bio12', '1981-2010/bio/CHELSA_bio12_1981-2010_V.2.1.tif', 'pr')]
jobs += [('now_bio5', '1981-2010/bio/CHELSA_bio5_1981-2010_V.2.1.tif', 'tas')]
for ssp in ('ssp370', 'ssp126'):
    for g, r in MODELS.items():
        jobs.append((f'{ssp}_{g}_bio12', f'2041-2070/{g}/{ssp}/bio/CHELSA_bio12_2041-2070_{g.lower()}_{ssp}_V.2.1.tif', 'pr'))
        jobs.append((f'{ssp}_{g}_bio5', f'2041-2070/{g}/{ssp}/bio/CHELSA_bio5_2041-2070_{g.lower()}_{ssp}_V.2.1.tif', 'tas'))
        jobs += [(f'{ssp}_{g}_tas_{m:02d}', f'2041-2070/{g}/{ssp}/tas/CHELSA_{r}_w5e5_{ssp}_tas_{m:02d}_2041_2070_norm.tif', 'tas') for m in range(1, 13)]
local = threading.local()
def get(path, a, n):
    for k in range(5):
        try:
            c = getattr(local, 'c', None) or http.client.HTTPSConnection(HOST, timeout=30); local.c = c
            c.request('GET', path, headers={'Range': f'bytes={a}-{a+n-1}'}); r = c.getresponse(); b = r.read()
            if r.status == 206: return b
            if r.status == 404: raise FileNotFoundError(path)
        except (OSError, http.client.HTTPException) as e:
            if isinstance(e, FileNotFoundError): raise
        local.c = None; time.sleep(1 + k)
    raise IOError('gave up ' + path)
SIZE = {1: 1, 2: 1, 3: 2, 4: 4, 5: 8, 12: 8, 13: 4, 16: 8}; FMT = {3: 'H', 4: 'I', 16: 'Q', 12: 'd'}
def header(path):
    h = get(path, 0, 16); e = '<' if h[:2] == b'II' else '>'; big = struct.unpack(e + 'H', h[2:4])[0] == 43
    pos = struct.unpack(e + ('Q' if big else 'I'), h[8:16] if big else h[4:8])[0]; d = get(path, pos, 1024)
    n = struct.unpack(e + ('Q' if big else 'H'), d[:8 if big else 2])[0]; o = 8 if big else 2; w = 20 if big else 12; t = {}
    for i in range(n):
        x = d[o+i*w:o+(i+1)*w]; tag, ty = struct.unpack(e + 'HH', x[:4]); cnt = struct.unpack(e + ('Q' if big else 'I'), x[4:12] if big else x[4:8])[0]
        t[tag] = (ty, cnt, x[12:] if big else x[8:])
    def val(tag, at=0, k=None):
        ty, cnt, raw = t[tag]; k = k or cnt; s = SIZE[ty]
        b = raw if cnt*s <= len(raw) else get(path, struct.unpack(e + ('Q' if big else 'I'), raw)[0] + at*s, k*s)
        return struct.unpack(e + f'{k}{FMT[ty]}', b[:k*s])
    return e, t, val
def run(j):
    name, u, v = j; f = f'{CACHE}/clim/{name}.json'
    if os.path.exists(f): return
    try:
        path = ROOT + u; e, t, val = header(path)
        W, H, bits = val(256)[0], val(257)[0], val(258)[0]; pred = val(317)[0] if 317 in t else 1; rps = val(278)[0]
        assert rps == 1 and val(259)[0] in (8, 32946), (rps, val(259))
        sx, sy, _ = val(33550); tp = val(33922); off, cnt = val(273), val(279); rows = {}; out = {}
        for c in CITIES:
            r, k = int((tp[4]-c['lat'])/sy), int((c['lng']-tp[3])/sx)
            if r not in rows:
                a = np.frombuffer(zlib.decompress(get(path, off[r], cnt[r])), dtype=f'{e}u{bits//8}')
                rows[r] = np.cumsum(a, dtype=a.dtype.newbyteorder('=')) if pred == 2 else a
            q = float(rows[r][k]); out[c['id']] = None if q in (65535, 4294967295) else round(q*.1 - (273.15 if v == 'tas' else 0), 2)
        json.dump(out, open(f + '.t', 'w')); os.replace(f + '.t', f)
    except Exception as x: print('ERR', name, repr(x)[:200], flush=True)
with ThreadPoolExecutor(16) as p: list(p.map(run, jobs))
print('done', sum(os.path.exists(f'{CACHE}/clim/{n}.json') for n, _, _ in jobs), 'of', len(jobs))
