# İlk satırlardaki her izin çubuğa göre üst ve alt boşluğu (css px). Görseller 4 kat yoğunlukta.
import sys
from PIL import Image
for f in sys.argv[1:]:
    im = Image.open(f).convert('RGB'); w, h = im.size; px = im.load(); s = 4
    bar = [y for y in range(h) if px[24*s + 40, y] == px[24*s + 40, 140]]
    def white(p): return min(p) > 235 and max(p) - min(p) < 12
    # 10 / 10 satırı: 205..225 css px civarı
    rows = []
    y = 0
    col = 24*s + 60
    out = []
    purple = lambda p: p[2] > 180 and p[0] < 150 and p[1] < 100
    ys = [y for y in range(h) if purple(px[24*s + 6*s + 0, y]) or purple(px[24*s + 2*s, y])]
    groups = []
    for y in ys:
        if groups and y - groups[-1][1] <= 2: groups[-1][1] = y
        else: groups.append([y, y])
    for a, b in groups:
        if b - a < 40: continue
        mid = (a + b) // 2
        # tam satır sınırı: dolu rengin en üst ve en alt noktası
        X = range(24*s + 10*s, 24*s + 14*s)
        top = min(y for y in range(max(0, a - 40), mid) if any(purple(px[x, y]) for x in X)); bot = max(y for y in range(mid, min(h, b + 40)) if any(purple(px[x, y]) for x in X))
        cols = [x for x in range(24*s, w - 60*s) if any(white(px[x, y]) for y in range(top + 1, bot))]
        prints = []
        for x in cols:
            if prints and x - prints[-1][1] <= 6: prints[-1][1] = x
            else: prints.append([x, x])
        res = []
        for x0, x1 in prints:
            if x1 - x0 < 20: continue
            wy = [y for y in range(top, bot + 1) if any(white(px[x, y]) for x in range(x0, x1 + 1))]
            res.append(f"{(wy[0]-top)/s:.2f}/{(bot-wy[-1])/s:.2f} ({(x1-x0+1)/s:.1f}x{(wy[-1]-wy[0]+1)/s:.1f})")
        out.append(f"  çubuk {(bot-top+1)/s:.1f}px: " + ', '.join(res[:4]))
    print(f); print('\n'.join(out))
