import importlib.util
sp=importlib.util.spec_from_file_location('ok','/tmp/claude-0/s/845220281294/scratchpad/oklch.py'); ok=importlib.util.module_from_spec(sp); sp.loader.exec_module(ok)
for n,C,H in (('sun',.078,90),('mint',.075,152),('coral',.085,355),('paper',.036,20)):
    for L in (.345,.355,.365,.385,.395,.405):
        h=ok.hexof(L,C if L<.38 else C*1.06,H)
        print(n,L,h,'text %.1f soft %.2f softHC %.2f kenar %.2f canvas %.2f card %.2f'%(ok.cr(h,'#f7f5ff'),ok.cr(h,'#d7cbf7'),ok.cr(h,'#e3ddfc'),ok.cr(h,'#9c86cc'),ok.cr(h,'#241640'),ok.cr(h,'#2f1d52')))
