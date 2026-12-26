import subprocess, glob, os, json, re
import numpy as np
from PIL import Image, ImageDraw
D = '/home/user/tofygo-design-system/brands/tofygo/sounds'
O = '/tmp/claude-0/s/845220281294/scratchpad/juri/hareket-ses'
src = open('/home/user/tofygo-design-system/packages/player/generated/index.js').read()
def rd(f):
    r = subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-ac', '1', '-ar', '48000', '-f', 'f32le', '-'], capture_output=True).stdout
    return np.frombuffer(r, np.float32)
rows = []
for f in sorted(glob.glob(D + '/*')):
    x = rd(f); n = os.path.splitext(os.path.basename(f))[0]
    if len(x) == 0: print('bos', f); continue
    a = np.abs(x); pk = a.max(); w = 480
    e = np.sqrt(np.convolve(x * x, np.ones(w) / w, 'same'))
    first = np.argmax(a > pk * .1) / 48; peak = np.argmax(a) / 48
    loud = subprocess.run(['ffmpeg', '-hide_banner', '-i', f, '-af', 'ebur128=peak=true', '-f', 'null', '-'], capture_output=True, text=True).stderr
    m = re.findall(r'M:\s*(-?[\d.]+)', loud); M = max(map(float, m)) if m else float('nan')
    rows.append((n, len(x) / 48, first, peak, 20 * np.log10(pk + 1e-9), M, os.path.getsize(f), x))
print(f"{'ad':26}{'süre':>7}{'ilk%10':>8}{'tepe@':>8}{'tepe dB':>9}{'M maks':>8}{'bayt':>8}")
for r in rows: print(f"{r[0]:26}{r[1]:7.0f}{r[2]:8.0f}{r[3]:8.0f}{r[4]:9.1f}{r[5]:8.1f}{r[6]:8d}")
W, H, C = 312, 74, 4; R = -(-len(rows) // C)
im = Image.new('RGB', (W * C, H * R), (247, 245, 255)); d = ImageDraw.Draw(im)
for i, r in enumerate(rows):
    x0, y0 = (i % C) * W, (i // C) * H; x = r[7]; T = 1600 * 48  # ortak ölçek: 1600 ms
    d.text((x0 + 6, y0 + 2), f"{r[0]}  {r[1]:.0f} ms", fill=(56, 35, 95))
    for px in range(300):
        s = x[int(px / 300 * T):int((px + 1) / 300 * T)]
        if len(s): h = float(np.abs(s).max()) * 26; d.line((x0 + 6 + px, y0 + 44 - h, x0 + 6 + px, y0 + 44 + h), fill=(131, 80, 218))
    d.line((x0 + 6, y0 + 72, x0 + 306, y0 + 72), fill=(224, 218, 246))
im.save(O + '/dalgalar.png'); print(im.size)
