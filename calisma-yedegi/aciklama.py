import re,glob,os
R='/home/user/tofygo-design-system/packages/'
manage='Verilirse siz yönetirsiniz.'
common={
'size':'Boy. Aynı ad bütün bileşenlerde aynı basamaktır.',
'disabled':'Şimdilik kullanılamaz. Nedeni yakınında yazılır.',
'icon':'`@tofygo/icons` içinden bir ikon: `icon={ListenIcon}`.',
'value':'Şimdiki değer. '+manage,
'defaultValue':'İlk değer. Sonrasını bileşen kendisi yönetir.',
'onChange':'Değer değişince yeni değerle çalışır.',
'onPress':'Basılınca çalışır.',
'description':'Başlığın altındaki kısa açıklama.',
'title':'Başlık.',
'open':'Açık mı? '+manage,
'defaultOpen':'İlk hâli açık olsun mu? Sonrasını bileşen kendisi yönetir.',
'onOpenChange':'Açılınca `true`, kapanınca `false` ile çalışır.',
'children':'İçerik.',
'loading':'Veri beklenirken `true`. Yeri baştan ayrılır, sayfa zıplamaz.',
'placeholder':'Boş alandaki örnek. Etiketin yerine geçmez.',
'options':'Seçenekler. `value` değişmez kimliktir, `label` ekranda görünür.',
'onEnd':'Sonuna gelince çalışır.',
'min':'Kabul edilen en küçük değer.','max':'Kabul edilen en büyük değer.','step':'Bir adımda değişen miktar.',
'checked':'İşaretli mi? '+manage,'defaultChecked':'İlk hâli işaretli olsun mu?',
'status':'Sonuç. `not-yet` düzeltilecek bir şey olduğunu ikon ve cümleyle söyler.',
'message':'Sonucun cümlesi: ne olduğunu ve ne yapılacağını söyler.',
'tone':'Anlamı ve rengi. Rengin yanında hep ikon ya da kelime durur.',
'selected':'Seçili mi?','align':'Yazının hizası.','id':'Değişmeyen kimlik.',
'word':'TofyGo’nun kelime çizimi.','source':'Kendi görseliniz.','lang':'İçeriğin dili. Ekran okuyucu doğru sesle okur.',
}
own={
'Accordion':{'items':'Bölümler: kimlik, başlık ve içerik.','defaultValue':'İlk açılışta açık duran bölümlerin kimlikleri.','onChange':'Açık bölümler değişince kimlikleriyle çalışır.'},
'ActivityRow':{'icon':'Etkinliğin türünü gösteren ikon: `ListeningIcon`.','onPress':'Verilirse satır buton olur ve ayrıntıyı açar.','href':'Verilirse satır bağlantı olur.'},
'Alert':{'icon':'Verilmezse tonun kendi ikonu kullanılır.'},
'AnswerGroup':{'onChoose':'Şıkka basılınca değeriyle çalışır.'},'AnswerOption':{'onChoose':'Şıkka basılınca değeriyle çalışır.'},
'AspectRatio':{'children':'Kutuyu dolduran görsel ya da video.'},
'AudioPlayer':{'title':'Dinlenenin adı.','source':'Ses dosyasının yeri.'},
'AvatarGroup':{'avatars':'Gösterilecek kişiler. `id` benzersizdir.'},
'Banner':{'title':'Haber, tek cümle.','description':'İkinci cümle: ne yapılacağı.','action':'Tek buton ya da bağlantı.'},
'Breadcrumbs':{'onPress':'Bir basamağa basılınca kimliğiyle çalışır.'},
'Button':{'iconPosition':'İkon yazının başında mı, sonunda mı? Sonda yalnızca yön gösteren ok durur.'},
'Calendar':{'defaultValue':'İlk seçili gün: `2026-12-23`.','onChange':'Gün seçilince `2026-12-23` biçimiyle çalışır.','min':'Seçilebilen ilk gün.','max':'Seçilebilen son gün.'},
'Carousel':{'items':'Kartlar: kimlik, ekran okuyucunun söylediği ad ve içerik.','defaultValue':'İlk görünen kartın sırası, sıfırdan başlar.','onChange':'Görünen kart değişince sırasıyla çalışır.'},
'Checkbox':{'onChange':'İşaretlenince `true`, kaldırılınca `false` ile çalışır.','description':'Etiketin altındaki kısa açıklama.'},
'CheckboxGroup':{'value':'Seçili değerler. '+manage,'defaultValue':'İlk seçili değerler.'},
'ChildRow':{'avatar':'Çocuğun pasaport resmi: mürekkep, şehir ya da eşya. Fotoğraf kullanılmaz.','onPress':'Verilirse satır buton olur.'},
'Chip':{'defaultSelected':'İlk hâli seçili olsun mu?','onChange':'Seçim değişince yeni hâliyle çalışır.'},
'CityWindow':{'city':'Girilecek şehir.'},
'Collapsible':{'children':'Açılınca görünen içerik.'},
'Combobox':{'value':'Seçili seçeneğin değeri. Seçim yoksa `null`.','defaultValue':'İlk seçili değer.','onChange':'Seçim değişince değeriyle, silinince `null` ile çalışır.'},
'ContextMenu':{'children':'Üzerinde menü açılan parça.','items':'Menüdeki işler, ayraçlar ve başlıklar.'},
'DatePicker':{'defaultValue':'İlk tarih: `2026-12-23`.','onChange':'Tarih değişince `2026-12-23` biçimiyle, silinince `null` ile çalışır.','min':'Seçilebilen ilk gün.','max':'Seçilebilen son gün.','isUnavailable':'Seçilemeyen günler için `true` döndürür.'},
'DayDone':{'description':'Başlığın altındaki cümle.','onClose':'Çocuk kapatınca çalışır.'},
'Dialog':{'description':'Başlığın altındaki cümle. Ekran okuyucu pencere açılınca okur.','children':'Pencerenin içeriği: alanlar ya da kısa metin.'},
'Divider':{'orientation':'Çizginin yönü.'},
'Fieldset':{'description':'Grubun adının altındaki açıklama.','children':'Birlikte cevaplanan alanlar.'},
'FileUpload':{'UploadItem.name':'Dosyanın adı.','UploadItem.state':'Yükleniyor, bitti ya da henüz olmadı.','PickedFile.name':'Dosyanın adı.','PickedFile.bytes':'Bayt.','PickedFile.mimeType':'Türü: `application/pdf`.','multiple':'Birden çok dosya seçilebilsin mi?','onRemove':'Dosya listeden çıkarılınca kimliğiyle çalışır.','onRetry':'“Try again” butonuna basılınca dosyanın kimliğiyle çalışır.'},
'FlashCard':{'audio':'Kelimenin sesi. Verilirse kartta dinle butonu çıkar.','flipped':'Arka yüz mü görünüyor? '+manage,'defaultFlipped':'İlk görünen arka yüz olsun mu?','onFlip':'Kart dönünce çalışır: arka yüzde `true`, ön yüzde `false`.'},
'GameCard':{'icon':'Oyunun ikonu: `MemoryGameIcon`.','word':'İkonun yerine duran kelime çizimi.','onPress':'Karta basılınca çalışır.'},
'Grid':{'children':'Izgaraya dizilen öğeler.','gap':'Öğeler arası boşluk.'},
'HiddenObject':{'HiddenObjectTarget.y':'Üstten uzaklık, 0 ile 1 arası.','HiddenObjectTarget.width':'Genişliği, sahneye oranla.','HiddenObjectTarget.height':'Yüksekliği, sahneye oranla.','source':'Sahne yerine kendi görseliniz.','alt':'Sahneyi anlatan cümle.','objects':'Aranan nesneler ve yerleri.','onFound':'Bir nesne bulununca kimliğiyle çalışır.','onDone':'Hepsi bulununca çalışır.'},
'IconButton':{'variant':'Görünüşü. Çocuk ekranında yazısız ikon yalnızca kapat, geri ve dinle için kullanılır.','loading':'İş sürerken `true`. İkonun yerinde bekleme işareti durur, buton basılmaz.'},
'Image':{'source':'Görselin yeri: web’de adres, native’de adres ya da `require`.','corner':'Köşe yuvarlaklığı.','onLoad':'Görsel gelince çalışır.','onError':'Görsel gelmezse çalışır.'},
'InkCounter':{'value':'Toplam damla. Yalnızca artar.'},
'JourneyMap':{'JourneyMapStop.city':'Damgası çizilen şehir. Verilmezse durak düz pati izidir.','stops':'Duraklar, gezilme sırasıyla.','onArrive':'Tofy durağa varınca kimliğiyle çalışır.'},
'KeyboardAwareForm':{'children':'Form alanları.'},
'LanguageSwitch':{'languages':'Seçilebilen diller. Her dilin adı kendi dilinde yazılır.','value':'Seçili dilin kodu.','onChange':'Dil değişince koduyla çalışır.'},
'LearningImage':{'ratio':'Görselin oranı. Yeri baştan ayrılır.'},
'LessonProgress':{'total':'Görevdeki soru sayısı.'},
'LetterTile':{'letter':'Tek harf.'},
'ListItem':{'ListProps.children':'`ListItem` satırları.','title':'Satırın adı.','description':'Adın altındaki kısa açıklama.','icon':'Satırın başındaki ikon.','onPress':'Verilirse satır buton olur.'},
'MatchPair':{'right':'Sağ sütundaki parçalar. Sırası soldakinden farklı verilir.','onMatch':'Bir çift tutunca kimliğiyle çalışır.','onDone':'Bütün çiftler bitince deneme sayısıyla çalışır.'},
'MemoryTile':{'source':'Yüzünde duran kendi görseliniz.','status':'Kapalı, açık ya da eşi bulunmuş.'},
'NavigationBar':{'onChange':'Sayfa seçilince kimliğiyle çalışır.'},
'NumberInput':{'value':'Şimdiki sayı. Boş alan `null`.','defaultValue':'İlk sayı.'},
'NumberPad':{'value':'Yazılan rakamlar. '+manage,'defaultValue':'İlk rakamlar.','onChange':'Rakam eklenince ya da silinince bütün yazıyla çalışır.'},
'OfflineState':{'onRetry':'“Try again” butonuna basılınca çalışır.'},
'PageHeader':{'title':'Sayfanın adı. Sayfadaki tek birinci düzey başlıktır.','description':'Başlığın altındaki tek cümle.'},
'Pagination':{'pageCount':'Toplam sayfa sayısı. Tek sayfada bileşen çizilmez.','onChange':'Sayfa değişince numarasıyla çalışır.'},
'PasswordField':{'onSubmit':'Enter’a basılınca çalışır.','onChange':'Her harfte yeni yazıyla çalışır.'},
'PinInput':{'value':'Yazılan kod. '+manage,'onChange':'Her hanede yeni kodla çalışır.'},
'Popover':{'children':'Kutunun içeriği.'},
'ProcessFrames':{'ProcessFrame.scene':'TofyGo’nun şehir sahnesi.','ProcessFrame.alt':'Kareyi anlatan cümle.','frames':'Kareler. Sıralama sorusunda karışık verilir.','onOrder':'Kare taşınınca yeni sırayla çalışır.'},
'PullToRefresh':{'children':'Çekilerek yenilenen içerik.','onRefresh':'Yeterince çekilip bırakılınca çalışır.'},
'RadioGroup':{'value':'Seçili değer. Seçim yoksa `null`.','defaultValue':'İlk seçili değer.'},
'RangeSlider':{'label':'Ayarın adı.','value':'İki ucun değeri: `[10, 20]`.','defaultValue':'İki ucun ilk değeri.','onChange':'Sürüklerken iki ucun değeriyle çalışır.','onChangeEnd':'Parmak kalkınca bir kez çalışır.','formatValue':'Değeri okunur yazar: `20 min`. Ekran okuyucu da bunu söyler.'},
'ReportBars':{'items':'Çubuklar: kimlik, ad ve değer.'},
'ReportCard':{'title':'Raporun adı.'},
'SafeAreaScreen':{'children':'Ekranın içeriği.','tone':'Ekranın zemini.','paw':'Köşeden taşan dev pati izi. Ekranda bir tane bulunur.'},
'ScreenTransition':{'children':'Şimdiki ekran.','direction':'İleri mi, geri mi gidiliyor?','onEnd':'Geçiş bitince çalışır.'},
'ScrollArea':{'children':'Kayan içerik.','orientation':'Kayma yönü.'},
'SearchField':{'value':'Aranan yazı. '+manage,'defaultValue':'İlk yazı.','onChange':'Her harfte yeni yazıyla çalışır.'},
'Select':{'value':'Seçili değer. Seçim yoksa `null`.','defaultValue':'İlk seçili değer.'},
'Sheet':{'title':'Panelin adı. Ekran okuyucu panel açılınca okur.','children':'Panelin içeriği.'},
'SideNavigation':{'label':'Gezinmenin adı. Ekran okuyucu okur.','items':'Sayfalar: kimlik, ad ve ikon.','value':'Açık sayfanın kimliği.','onChange':'Sayfa seçilince kimliğiyle çalışır.','defaultCollapsed':'İlk açılışta yalnızca ikonlar mı görünsün?','footer':'En alttaki parça: hesap, çıkış.'},
'Slider':{'label':'Ayarın adı.'},
'SpeechBubble':{'lang':'Cümlenin dili. Ekran okuyucu doğru sesle okur.'},
'SpellRow':{'onCorrect':'Kelime doğru yazılınca deneme sayısıyla çalışır.','onNotYet':'Harfler yerleşip kelime henüz tutmayınca deneme sayısıyla çalışır.'},
'SplitView':{'list':'Liste sütunu.','detail':'Seçilenin ayrıntısı.','detailLabel':'Ayrıntı sütununun adı. Ekran okuyucu okur.'},
'Stack':{'children':'Dizilen öğeler.','direction':'Dizilme yönü.'},
'Stamp':{'city':'Damganın şehri.'},
'Stepper':{'steps':'Adımlar, sırayla.'},
'Surface':{'padding':'İç boşluk.'},
'SwipeActions':{'SwipeAction.label':'Butonun yazısı.','SwipeAction.onPress':'Butona basılınca çalışır. Kaydırmak tek başına iş yapmaz.','children':'Kaydırılan satır.'},
'Switch':{'description':'Ayarın ne yaptığını anlatan cümle.','checked':'Açık mı? '+manage,'defaultChecked':'İlk hâli açık olsun mu?','onChange':'Açılınca `true`, kapanınca `false` ile çalışır.'},
'Table':{'TableColumn.id':'Sütunun kimliği.','TableColumn.header':'Sütun başlığı.','TableColumn.cell':'Satırdan hücrenin içeriğini çizer.','TableColumn.sortable':'Başlığına basınca sıralansın mı?','TableSort.column':'Sıralanan sütunun kimliği.','TableSort.direction':'Artan ya da azalan.','columns':'Sütunlar, soldan sağa.','rows':'Satırların verisi. Sıralamayı siz yaparsınız.','rowId':'Satırın değişmeyen kimliğini verir.','sort':'Şimdiki sıralama. Sıralama yoksa `null`.','onSortChange':'Başlığa basılınca yeni sıralamayla çalışır.','onSelectedChange':'Seçim değişince satır kimlikleriyle çalışır.'},
'Tabs':{'TabItem.id':'Sekmenin kimliği.','TabItem.label':'Sekmenin adı.','TabItem.icon':'Adın yanındaki ikon.','TabItem.content':'Sekme açılınca görünen içerik.','TabItem.disabled':'Şimdilik açılamaz.','tabs':'Sekmeler, sırayla.','value':'Açık sekmenin kimliği. '+manage,'defaultValue':'İlk açılan sekme. Verilmezse birincisi.','onChange':'Sekme değişince kimliğiyle çalışır.'},
'TagInput':{'value':'Etiketler. '+manage,'defaultValue':'İlk etiketler.','onChange':'Etiket eklenince ya da kaldırılınca bütün listeyle çalışır.'},
'Text':{'children':'Yazı.'},
'TextField':{'value':'Yazılan. '+manage,'defaultValue':'İlk yazı.','onChange':'Her harfte yeni yazıyla çalışır.','maxLength':'En çok harf sayısı.','icon':'Alanın başındaki ikon.'},
'Textarea':{'value':'Yazılan. '+manage,'defaultValue':'İlk yazı.','onChange':'Her harfte yeni yazıyla çalışır.','lang':'Yazılacak metnin dili.'},
'ThemeSwitch':{'value':'Seçili tema. `auto` cihazı izler.','onChange':'Tema seçilince adıyla çalışır.'},
'TimePicker':{'defaultValue':'İlk saat: `16:30`.','onChange':'Saat değişince `16:30` biçimiyle, silinince `null` ile çalışır.','min':'Seçilebilen ilk saat.','max':'Seçilebilen son saat.'},
'Toast':{'ToastContent.description':'İkinci cümle: ne yapılacağı.','ToastContent.icon':'Verilmezse tonun kendi ikonu kullanılır.','ToastProviderProps.children':'Uygulamanın tamamı. Kökte bir kez, `TofyProvider` içinde durur.'},
'TofyProvider':{'children':'Uygulamanın tamamı ya da ayarı değişen bölüm.'},
'TofyStage':{'onEnd':'Hareket bitince adıyla çalışır.'},
'Toolbar':{'items':'Araçlar ve ayraçlar, soldan sağa.'},
'Tooltip':{'placement':'Hangi yanda açılsın? Sığmazsa karşı yana geçer.'},
'VideoPlayer':{'title':'Videonun adı.','onEnd':'Video sonuna gelince çalışır.'},
'VisuallyHidden':{'children':'Yalnızca ekran okuyucunun okuduğu yazı.'},
'Waveform':{'state':'Sessiz, çalıyor ya da dinliyor.'},
'WordCard':{'status':'Kartın durumu: seçili, doğru ya da henüz değil.'},
'shared':{'ChoiceOption.label':'Ekranda görünen ad.','ChoiceOption.icon':'Adın yanındaki ikon.','ChoiceOption.disabled':'Şimdilik seçilemez.','NavigationItem.id':'Sayfanın kimliği.','NavigationItem.label':'Sayfanın adı, bir ya da iki kelime.','NavigationItem.icon':'Adın yanındaki ya da üstündeki ikon.'},
}
used=set(); missing=[]; n=0
for f in sorted(glob.glob(R+'core/src/components/*.ts')):
    name=os.path.basename(f)[:-3]; lines=open(f).read().split('\n'); out=[]; iface=None
    for i,l in enumerate(lines):
        m=re.match(r'export interface (\w+)',l)
        if m: iface=m[1]
        k=re.match(r'^  (\w+)\??:',l)
        if iface and k and not lines[i-1].strip().endswith('*/'):
            key=k[1]; mine=own.get(name,{}); full=f'{iface}.{key}'
            t=mine.get(full) or (mine.get(key) if iface==name+'Props' else None) or common.get(key)
            if full in mine: used.add((name,full))
            elif key in mine and iface==name+'Props': used.add((name,key))
            if not t: missing.append(full)
            else: out.append(f'  /** {t} */'); n+=1
        out.append(l)
        if l=='}': iface=None
    open(f,'w').write('\n'.join(out))
print(n,'açıklama yazıldı, eksik:',missing)
print('kullanılmayan:',[(a,b) for a,v in own.items() for b in v if (a,b) not in used])
def sub(p,pairs):
    s=open(R+p).read()
    for a,b in pairs:
        assert a in s,(p,a); s=s.replace(a,b,1)
    open(R+p,'w').write(s)
sub('react/src/internal/web-props.ts',[("  id?: string | undefined;","  /** Kök öğenin kimliği. */\n  id?: string | undefined;"),("  ref?: Ref<Element> | undefined;","  /** Kök öğeye ulaşır: odak vermek, ölçmek. */\n  ref?: Ref<Element> | undefined;")])
sub('react-native/src/internal/native-props.ts',[("  ref?: Ref<Target> | undefined;","  /** Kök öğeye ulaşır: odak vermek, ölçmek. */\n  ref?: Ref<Target> | undefined;")])
for f in glob.glob(R+'react-native/src/*/*.tsx'):
    s=open(f).read(); a="  ref?: React.Ref<TextInputInstance> | undefined;"
    if a in s and "/** Yazı alanına ulaşır" not in s: open(f,'w').write(s.replace(a,"  /** Yazı alanına ulaşır: `ref.current?.focus()`. */\n"+a,1))
