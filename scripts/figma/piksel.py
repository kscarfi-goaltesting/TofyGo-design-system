"""Figma'daki varyantı koddan çizilen hâliyle karşılaştırır. Koddan çizilenleri `piksel.ts` kaydeder.
   python3 scripts/figma/piksel.py <yerler.json> <figma png klasörü> <kod klasörü> <rapor.json> [Ad …]
Figma yazıyı bir iki piksel başka yuvarlar: 5×5 komşusunda da bulunmayan renk farktır."""
import json, os, sys
from multiprocessing import Pool
import numpy as np
from PIL import Image

Image.MAX_IMAGE_PIXELS = None
spots, sheets, code, report, *names = sys.argv[1:]
PAD = 8
NEAR = 2


def missing(a, b):
    """a'nın rengi b'nin komşuluğunda yoksa True."""
    near = np.zeros(a.shape[:2], bool)
    wide = np.pad(b, ((NEAR, NEAR), (NEAR, NEAR), (0, 0)), mode='edge')
    h, w = a.shape[:2]
    for dy in range(2 * NEAR + 1):
        for dx in range(2 * NEAR + 1):
            near |= (np.abs(a - wide[dy:dy + h, dx:dx + w]) < 48).all(axis=2)
    return ~near


def run(entry):
    name = entry['name']
    if not os.path.exists(f'{code}/{name}.json') or not os.path.exists(f'{sheets}/{name}.png'):
        return name, None
    # Figma'nın görüntüsü saydam gelebilir: kod da beyaz zeminde çekilir.
    drawing = Image.open(f'{sheets}/{name}.png').convert('RGBA')
    sheet = np.asarray(Image.alpha_composite(Image.new('RGBA', drawing.size, 'white'), drawing).convert('RGB'), dtype=np.int16)
    drawn = {one['id']: one for one in json.load(open(f'{code}/{name}.json'))}
    found = []
    for spot in entry['v']:
        one = drawn.get(spot['id'], {})
        if 'box' not in one:
            found.append(dict(id=spot['id'], yok=True))
            continue
        real = np.asarray(Image.open(f"{code}/{name}/{spot['id'].replace(':', '-')}.png").convert('RGB'), dtype=np.int16)
        ox, oy, rw, rh = one['box']
        x, y = round(spot['x']) - PAD + round(ox), round(spot['y']) - PAD + round(oy)
        ours = np.full_like(real, 255)
        x0, y0, x1, y1 = max(0, x), max(0, y), min(sheet.shape[1], x + real.shape[1]), min(sheet.shape[0], y + real.shape[0])
        ours[y0 - y:y1 - y, x0 - x:x1 - x] = sheet[y0:y1, x0:x1]
        wrong = missing(real, ours) | missing(ours, real)
        # İki kenar payı komşu varyantın halkasını da görebilir: yalnız kutu ve 6 px çevresi sayılır.
        wrong[:2] = wrong[-2:] = False
        wrong[:, :2] = wrong[:, -2:] = False
        n = int(wrong.sum())
        ys, xs = np.nonzero(wrong)
        ink = max(1, int((np.abs(real - 255).max(axis=2) > 24).sum()))
        found.append(dict(id=spot['id'], n=n, pay=round(100 * n / ink, 2), dw=round(spot['w'] - rw, 1), dh=round(spot['h'] - rh, 1),
                          yer=[int(xs.min()) - PAD, int(ys.min()) - PAD, int(xs.max()) - PAD, int(ys.max()) - PAD] if n else None,
                          ad=','.join(f'{k}={v}' for k, v in one['combo'].items())))
    return name, found


if __name__ == '__main__':
    entries = [one for one in json.load(open(spots)) if not names or one['name'] in names]
    with Pool(3) as pool:
        out = {name: found for name, found in pool.imap_unordered(run, entries, chunksize=1) if found}
    json.dump(out, open(report, 'w'), ensure_ascii=False)
    for name, found in sorted(out.items(), key=lambda x: -sum(v.get('n', 0) > 12 for v in x[1])):
        bad = [v for v in found if v.get('n', 0) > 12 or v.get('yok') or abs(v.get('dw', 0)) > 1 or abs(v.get('dh', 0)) > 1]
        if bad:
            top = max(bad, key=lambda v: v.get('n', 0))
            print(f"{name} {len(bad)}/{len(found)} | boy {sum(abs(v.get('dw', 0)) > 1 or abs(v.get('dh', 0)) > 1 for v in bad)} yok {sum('yok' in v for v in bad)} | en çok {top.get('n')} px %{top.get('pay')} {top.get('yer')} {top.get('ad', '')[:110]}")
