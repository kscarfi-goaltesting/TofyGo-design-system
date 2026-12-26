import sys, glob, os
from PIL import Image
fs = sorted(glob.glob(sys.argv[1] + '/*.png')); prev = None
for f in fs:
    im = Image.open(f).convert('RGB').resize((30, 60)); p = list(im.getdata()); n = len(p)
    m = tuple(round(sum(x[i] for x in p) / n) for i in range(3))
    d = 0 if prev is None else sum(abs(a - b) for a, b in zip(m, prev))
    if prev is None or d > 6: print(os.path.basename(f)[:-4], m, 'fark', d)
    prev = m
