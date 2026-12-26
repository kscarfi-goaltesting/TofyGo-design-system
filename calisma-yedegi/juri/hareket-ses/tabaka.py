# Birkaç görüntüyü yan yana koyar: tabaka.py cikti sutun genislik dosya...
import sys
from PIL import Image
out, cols, w = sys.argv[1], int(sys.argv[2]), int(sys.argv[3])
ims = []
for f in sys.argv[4:]:
    im = Image.open(f).convert('RGB'); r = w / im.size[0]
    ims.append(im.resize((w, round(im.size[1] * r)), Image.LANCZOS))
gap = 8
rows = [ims[i:i + cols] for i in range(0, len(ims), cols)]
W = cols * (w + gap) - gap; H = sum(max(i.size[1] for i in r) + gap for r in rows) - gap
S = Image.new('RGB', (W, H), (30, 60, 60)); y = 0
for r in rows:
    x = 0
    for i in r: S.paste(i, (x, y)); x += w + gap
    y += max(i.size[1] for i in r) + gap
S.save(out, optimize=True)
print(S.size)
