import json,re
R='/home/user/tofygo-design-system/'
S='/tmp/claude-0/s/845220281294/scratchpad/'
names={c['name'] for c in json.load(open(R+'docs/bilesen-matrisi.json'))['components']}
var='var'; ad='başka adla'; ek='eklendi'; yok='gerek yok'
# ad -> (karar, karşılığı, açıklama)
M={
'Accordion':(var,'Accordion',''),'Alert':(var,'Alert',''),'Avatar':(var,'Avatar',''),'Avatar group':(var,'AvatarGroup',''),'Badge':(var,'Badge',''),
'Breadcrumbs':(var,'Breadcrumbs',''),'Breadcrumb':(var,'Breadcrumbs',''),'Button':(var,'Button',''),'Button group':(ek,'ButtonGroup','Rapor satırındaki "Aç, yazdır, gönder" üçlüsü'),
'Card':(var,'Card',''),'Carousel':(var,'Carousel',''),'Checkbox':(var,'Checkbox, CheckboxGroup',''),
'Color picker':(yok,'','Çocuk ya da öğretmen renk seçmez. Sınıf rengi gibi birkaç seçenek RadioGroup ile sorulur'),
'Combobox':(var,'Combobox',''),'Date input':(ad,'DatePicker','Tarih aynı kutuya elle de yazılır'),'Datepicker':(var,'DatePicker, Calendar',''),'Date picker':(var,'DatePicker, Calendar',''),
'Date range picker':(ek,'DateRangePicker','Öğretmenin raporu hangi günler arasında istediği'),
'Drawer':(ad,'Sheet, SideNavigation','Alttan açılan panel ve yandaki menü'),'Dropdown menu':(var,'DropdownMenu',''),'Empty state':(var,'EmptyState',''),
'Fieldset':(var,'Fieldset',''),'File':(ad,'FileUpload','Yüklenen dosya onun listesindeki satırdır'),'File upload':(var,'FileUpload',''),
'Footer':(ek,'Footer','Tanıtım sayfasının ve ayarların sonu: gizlilik metni, sürüm, dil'),'Form':(ek,'Form','Sınıf açma ve hesap ekranları'),
'Header':(ad,'PageHeader',''),'Heading':(var,'Heading',''),'Hero':(ad,'Surface, Heading','Karşılama ekranı bu ikisiyle kurulur'),'Icon':(var,'Icon',''),'Image':(var,'Image, LearningImage',''),
'Label':(ek,'Label','Kendi alanını kuran için. Hazır alanın etiketi içindedir'),'Link':(var,'Link',''),'List':(var,'ListItem','Liste ve satırı aynı sayfadadır'),
'Modal':(ad,'Dialog, Sheet, AlertDialog',''),'Navigation':(ad,'NavigationBar, SideNavigation','Telefonda altta, geniş ekranda yanda'),'Pagination':(var,'Pagination',''),
'Popover':(var,'Popover',''),'Progress bar':(var,'ProgressBar',''),'Progress indicator':(ad,'Stepper, LessonProgress',''),
'Quote':(yok,'','Alıntı yayımlanan bir ekran yok. Uydurma yorum da yazılmaz'),'Blockquote':(yok,'','Alıntı yayımlanan bir ekran yok. Uydurma yorum da yazılmaz'),
'Radio button':(var,'RadioGroup','Tek daire olarak satılmaz, hep grubuyla gelir'),'Radio group':(var,'RadioGroup',''),
'Rating':(yok,'','Çocuğa ve ebeveyne puan sorulmaz. Görevin yıldızı TaskStars ile gösterilir, istenmez'),
'Rich text editor':(yok,'','Biçimli yazı yazılan ekran yok. Not alanı Textarea'),'Search input':(var,'SearchField',''),'Segmented control':(var,'SegmentedControl',''),
'Select':(var,'Select',''),'Separator':(ad,'Divider',''),'Divider':(var,'Divider',''),'Skeleton':(var,'Skeleton',''),'Skip link':(var,'SkipLink',''),
'Slider':(var,'Slider, RangeSlider',''),'Spinner':(var,'Spinner, LoadingState',''),'Stack':(var,'Stack, Grid',''),
'Stepper':(var,'Stepper','component.gallery bu adla sayı artıran alanı da gösterir, o bizde NumberInput'),'Table':(var,'Table',''),'Tabs':(var,'Tabs',''),
'Text input':(ad,'TextField',''),'Textarea':(var,'Textarea',''),'Toast':(var,'Toast',''),'Toggle':(ad,'Switch',''),'Tooltip':(var,'Tooltip',''),
'Tree view':(yok,'','İç içe klasör yok. Sınıf, öğrenci ve ders iki basamaktır: ListItem ve Accordion'),
'Video':(ad,'VideoPlayer',''),'Visually hidden':(var,'VisuallyHidden',''),
'Close button':(ad,'IconButton','Her katmanın kapatma butonu odur'),'Icon button':(var,'IconButton',''),
'Split button':(yok,'','Tek ana buton kuralına aykırı: yan iş DropdownMenu ya da ButtonGroup ile verilir'),
'Menu button':(ad,'DropdownMenu',''),'Copy control':(ek,'CopyButton','Sınıf kodu ve davet bağlantısı'),'Context menu':(var,'ContextMenu',''),
'Inline edit':(yok,'','Çocuk ekranında yazı yerinde değişmez. Yetişkin formda düzenler, kaydettiğini görür'),
'Menu':(ad,'DropdownMenu',''),'Overflow menu':(ad,'DropdownMenu, Toolbar','Sığmayan butonlar menüye geçer'),'Toolbar':(var,'Toolbar',''),
'Character count':(ad,'TextField, Textarea','`maxLength` verilince kalanı yazar'),'Error summary':(ek,'ErrorSummary','Formda iki ve daha çok hata varsa'),
'Validation message':(ek,'FieldMessage','Kendi alanını kuran için'),'Field':(ad,'TextField, Label, HintText, FieldMessage','Hazır alan üçünü birlikte taşır'),
'Hint text':(ek,'HintText','Kendi alanını kuran için'),'Number input':(var,'NumberInput, NumberPad',''),'OTP input':(ad,'PinInput',''),'Password input':(ad,'PasswordField',''),
'Phone input':(ad,'TextField','`type="tel"`. Çocuktan telefon istenmez'),'Time picker':(var,'TimePicker',''),'Token input':(ad,'TagInput',''),
'Choice card':(ad,'RadioGroup, CheckboxGroup','Açıklamalı satır biçimi'),'Filter':(ek,'FilterBar','Öğretmenin rapor listesi'),
'Listbox':(ad,'Select, Combobox','Açılan listedir. Hep açık duracaksa RadioGroup'),'Multiselect':(ek,'MultiSelect','Ödevi birkaç sınıfa birden verme'),
'Toggle button':(ek,'ToggleButton','Yazıyı göster, yavaş çal'),'Transfer list':(yok,'','İki kutu arasında taşıma telefonda çalışmaz. MultiSelect aynı işi görür'),
'Wizard':(ad,'Stepper, Form',''),'Tag':(ad,'Chip, Badge','Basılan Chip, yalnız okunan Badge'),'Meter':(ad,'ProgressBar, ReportBars',''),
'Notification':(ad,'Toast, Banner, ActivityRow',''),'Tour':(ek,'CoachMark','İlk kez görülen mikrofon butonu. Üçten çok adım yok'),
'Calendar':(var,'Calendar, VisitedDays',''),'Chart':(ad,'ReportBars, VisitedDays, SkillProgress','Çubuk ve takvim yeter: çizgi, pasta ve kıyas grafiği yok'),
'Description list':(var,'DescriptionList',''),'QR code':(ek,'QRCode','Sınıfa telefonla katılma, basılı pano'),'Timeline':(ek,'Timeline','Çocuğun haftası, hesabın geçmişi'),
'Timestamp':(ek,'Timestamp','Son ders ve bildirim zamanı'),'Caption':(ad,'Text','`size="sm"`'),
'Code block':(yok,'','Üründe kod gösterilen ekran yok. Belge sitesininki siteye aittir'),'Code editor':(yok,'','Üründe kod yazılan ekran yok'),
'Kbd':(yok,'','Çocuk kısayol tuşu kullanmaz. Belge sitesinde düz yazıyla geçer'),'Logo':(var,'Logo',''),'Media object':(ad,'ListItem',''),
'Paragraph':(ad,'Text',''),'Disclosure':(ad,'Collapsible',''),'Aspect ratio':(var,'AspectRatio',''),'Panel':(ad,'Card, Surface',''),
'Chat log':(yok,'','Çocuk uygulamada kimseyle yazışmaz. Tek cümlelik söz SpeechBubble'),'Chat message':(yok,'','Çocuk uygulamada kimseyle yazışmaz. Tek cümlelik söz SpeechBubble'),
'Prompt input':(yok,'','Yapay zekâya yazı yazılan ekran yok. Çocuğun yazdığı bir modele gönderilmez'),
}
src=open(S+'galeri.md').read()
first,second=src.split('## designsystem.gallery/components')
second=second.split('## Notlar')[0]
rows=lambda t:[ [c.strip() for c in l.strip('|').split('|')] for l in t.splitlines() if l.startswith('| ') and not l.startswith('| Ad')]
a,b=rows(first),rows(second)
assert (len(a),len(b))==(60,110),(len(a),len(b))
used=set()
def line(r,group):
    name=r[0]; k,to,why=M[name]; used.add(name)
    for t in [x.strip() for x in to.split(',') if x.strip()]: assert t in names,(name,t)
    links=', '.join('`%s`'%t.strip() for t in to.split(',')) if to else 'yok'
    assert k==yok or to,name
    cells=[name]+([r[1]] if group else [])+[r[2],k,links,why or ('aynı iş, aynı ad' if k==var else 'aynı iş')]
    return '| '+' | '.join(cells)+' |'
ta=[line(r,False) for r in a]; tb=[line(r,True) for r in b]
assert not set(M)-used,set(M)-used
from collections import Counter
ca=Counter(M[r[0]][0] for r in a); cb=Counter(M[r[0]][0] for r in b)
new=[c['name'] for c in json.load(open(R+'docs/bilesen-matrisi.json'))['components'] if c.get('list')=='E']
print(ca,cb,len(new),new)
own=[n for n in sorted(names) if not any(n in [t.strip() for t in M[r[0]][1].split(',')] for r in a+b)]
print(len(own),own)
json.dump({'a':ta,'b':tb,'ca':ca,'cb':cb,'own':own,'new':new},open(S+'galeri-satir.json','w'),ensure_ascii=False)
