import sys, numpy as np
sys.argv, args = sys.argv[:1], sys.argv[1:]
import importlib.util
s=importlib.util.spec_from_file_location('n','/tmp/claude-0/s/845220281294/scratchpad/nota.py'); m=importlib.util.module_from_spec(s); s.loader.exec_module(m)
p,a,b,step=args[0],int(args[1]),int(args[2]),int(args[3])
x,sr=m.load(m.K+p); top=np.abs(x).max()
for t in range(a,b,step):
    w=x[int(t*sr/1000):int((t+step)*sr/1000)]
    if len(w)<64: break
    S=np.abs(np.fft.rfft(w*np.hanning(len(w)),16384)); f=np.fft.rfftfreq(16384,1/sr); S[f<50]=0
    print(t, 'rms %.3f'%np.sqrt(np.mean(w**2)), 'tepe %.2f'%(np.abs(w).max()/top), 'frekans', int(f[np.argmax(S)]))
