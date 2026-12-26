import sys, json
from PIL import Image, ImageDraw, ImageFont
tmp, out = sys.argv[1], sys.argv[2]
d = json.load(open(f'{tmp}/list.json'))
cols, w = d['cols'], d['w']
ims = []
for s in d['shots']:
    im = Image.open(s['f']).convert('RGB'); r = w / im.size[0]
    ims.append((im.resize((w, max(1, round(im.size[1] * r))), Image.LANCZOS), s['t']))
h = max(i.size[1] for i, _ in ims); lab = 16; gap = 6
rows = (len(ims) + cols - 1) // cols
S = Image.new('RGB', (cols * (w + gap) - gap, rows * (h + lab + gap)), (30, 60, 60))
dr = ImageDraw.Draw(S)
try: font = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 12)
except Exception: font = ImageFont.load_default()
for n, (im, t) in enumerate(ims):
    x = (n % cols) * (w + gap); y = (n // cols) * (h + lab + gap)
    dr.text((x + 3, y + 1), f'{t} ms', fill=(255, 255, 255), font=font)
    S.paste(im, (x, y + lab))
if S.size[0] > 1280:
    r = 1280 / S.size[0]; S = S.resize((1280, round(S.size[1] * r)), Image.LANCZOS)
S.save(out, optimize=True)
