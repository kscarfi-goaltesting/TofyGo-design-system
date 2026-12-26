import subprocess, sys, numpy as np
K='/home/user/tofygo-branding-website/site/kit/ses/wav/'
def load(p, sr=48000):
    raw=subprocess.run(['ffmpeg','-v','error','-i',p,'-ac','1','-ar',str(sr),'-f','f32le','-'],capture_output=True).stdout
    return np.frombuffer(raw,dtype=np.float32), sr
def onsets(x,sr,thr=0.08):
    h=int(sr*0.004); n=len(x)//h
    e=np.array([np.sqrt(np.mean(x[i*h:(i+1)*h]**2)) for i in range(n)])
    e/=e.max(); d=np.diff(np.concatenate([[0],e])); out=[]
    i=0
    while i<n:
        if d[i]>thr:
            j=i
            while j+1<n and e[j+1]>e[j]: j+=1
            out.append((i*4,j*4,round(float(e[j]),2))); i=j+8
        else: i+=1
    return out
def peaks(x,sr,at,win=0.09,top=4):
    s=x[int(at*sr/1000):int(at*sr/1000)+int(win*sr)]; s=s*np.hanning(len(s)); S=np.abs(np.fft.rfft(s,65536)); f=np.fft.rfftfreq(65536,1/sr)
    low=np.sum(S[(f>40)&(f<200)]**2)/np.sum(S[f>40]**2); hi=np.sum(S[f>4000]**2)/np.sum(S[f>40]**2)
    c=[]
    T=S.copy(); T[f<60]=0
    for _ in range(top):
        k=int(np.argmax(T)); c.append((int(f[k]),round(float(T[k]/S.max()),2))); T[(f>f[k]*0.94)&(f<f[k]*1.06)]=0
    return round(float(low),2),round(float(hi),2),c
for p in sys.argv[1:]:
    x,sr=load(K+p); print('==',p,round(len(x)/sr*1000))
    for a,b,e in onsets(x,sr): print('  ',a,'->',b,e,*peaks(x,sr,a))
