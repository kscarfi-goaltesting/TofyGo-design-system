import re,subprocess
R='/home/user/tofygo-design-system/'
def edit(p,f):
    s=open(R+p).read(); n=f(s); assert n!=s,p; open(R+p,'w').write(n)
# import sırası: önce değerler, sonra tipler
files=subprocess.run("git diff --name-only -- packages/react/src packages/react-native/src apps/docs/src apps/docs-native",shell=True,capture_output=True,text=True,cwd=R).stdout.split()
for f in files:
    s=open(R+f).read(); m=re.search(r"import \{([^}]*)\} from '@tofygo/core';",s)
    if not m or 'Texts' not in m[1]: continue
    items=[x.strip() for x in m[1].split(',') if x.strip()]
    vals=sorted([x for x in items if not x.startswith('type ')],key=str.lower); typ=sorted([x for x in items if x.startswith('type ')],key=str.lower)
    s=s.replace(m[0],"import { "+', '.join(vals+typ)+" } from '@tofygo/core';",1); open(R+f,'w').write(s)
for f in ['packages/react/src/DatePicker/DatePicker.tsx','packages/react-native/src/DatePicker/DatePicker.tsx']:
    s=open(R+f).read()
    if 'const messages = all;' in s:
        s=s.replace('  const all = useMessages(DatePickerTexts);\n','  const messages = useMessages(DatePickerTexts);\n').replace('  const messages = all;\n','')
        open(R+f,'w').write(s)
edit('packages/core/src/logic/table.ts',lambda s:s.replace('useMessages().Table','useMessages(TableTexts)'))
edit('packages/core/src/logic/upload-text.ts',lambda s:s.replace('useMessages().FileUpload','useMessages(FileUploadTexts)'))
edit('packages/art/tsdown.config.ts',lambda s:s.replace("  dts: true,","  // Bir bileşen yalnızca kullandığı biçimi alır; şehir listesi pati izinin yanında gelmez.\n  unbundle: true,\n  dts: true,"))
edit('packages/react/tsdown.config.ts',lambda s:s.replace("""/** Derlenen kütüphanelerin lisans""","""/** İki dilimiz de miladi takvim kullanır. Tarih kütüphanesinin öbür takvimleri pakete girmez. */
const oneCalendar = {
  name: 'tofygo-takvim',
  resolveId: (id: string, from?: string) => from?.includes('@internationalized/date') && /\\/(Buddhist|Ethiopic|Hebrew|Indian|Islamic|Japanese|Persian|Taiwan)Calendar\\.m?js$/.test(id) ? '\\0other-calendars' : null,
  load: (id: string) => id === '\\0other-calendars' ? ['Buddhist', 'Ethiopic', 'EthiopicAmeteAlem', 'Coptic', 'Hebrew', 'Indian', 'IslamicCivil', 'IslamicTabular', 'IslamicUmalqura', 'Japanese', 'Persian', 'Taiwan'].map((name) => `export { GregorianCalendar as ${name}Calendar } from '@internationalized/date';`).join('\\n') : null,
};

/** Derlenen kütüphanelerin lisans""",1).replace("plugins: [nativeStore,","plugins: [nativeStore, oneCalendar,"))
