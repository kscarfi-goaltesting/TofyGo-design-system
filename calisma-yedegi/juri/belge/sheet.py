import sys
from PIL import Image
# sheet.py out cols cellw files...
out, cols, cw = sys.argv[1], int(sys.argv[2]), int(sys.argv[3])
fs = sys.argv[4:]
ims = [Image.open(f).convert('RGB') for f in fs]
cells = []
for im in ims:
    r = cw / im.width
    cells.append(im.resize((cw, round(im.height * r)), Image.LANCZOS))
rows = [cells[i:i+cols] for i in range(0, len(cells), cols)]
g = 12
W = cols * cw + (cols + 1) * g
H = sum(max(c.height for c in r) for r in rows) + (len(rows) + 1) * g
s = Image.new('RGB', (W, H), (255, 0, 255))
y = g
for r in rows:
    x = g
    for c in r:
        s.paste(c, (x, y)); x += cw + g
    y += max(c.height for c in r) + g
s.save(out)
print(out, s.size)
