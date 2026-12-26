import subprocess,sys,glob,numpy as np
def load(p):
    w,h=map(int,subprocess.run(['ffprobe','-v','error','-select_streams','v:0','-show_entries','stream=width,height','-of','csv=p=0',p],capture_output=True,text=True).stdout.strip().split(',')[:2])
    raw=subprocess.run(['ffmpeg','-v','error','-i',p,'-f','rawvideo','-pix_fmt','rgba','-'],capture_output=True).stdout
    return np.frombuffer(raw,np.uint8).reshape(h,w,4).astype(float)
for p in sorted(sum([glob.glob(g) for g in sys.argv[1:]],[])):
    a=load(p); h,w=a.shape[:2]
    def edge(b): # kenar satırı ile bir içerideki, ve ondan sonraki ikisi arasındaki fark
        return np.abs(b[0]-b[1]).mean(), np.abs(b[1]-b[2]).mean(), (b[0]-b[1]).mean()
    out=[]
    for name,b in (('üst',a),('alt',a[::-1]),('sol',a.transpose(1,0,2)),('sağ',a.transpose(1,0,2)[::-1])):
        e=edge(b)
        if e[0]>3*max(e[1],.6): out.append(f'{name} {e[0]:.1f} (komşu {e[1]:.1f}, işaret {e[2]:+.1f})')
    print(f"{p.split('/pictures/')[-1].split('/src/')[-1]:34} {w}x{h}", ' | '.join(out) or 'temiz')
