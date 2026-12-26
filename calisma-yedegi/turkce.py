R='/home/user/tofygo-design-system/'
def edit(p,*pairs):
    s=open(R+p).read()
    for a,b in pairs:
        assert s.count(a)==1,(p,a[:80],s.count(a)); s=s.replace(a,b)
    open(R+p,'w').write(s)
words='''Heading: başlık manşet
Text: yazı metin paragraf gövde
Icon: ikon simge sembol
Stack: dizi sütun satır aralık boşluk yerleşim
Card: kart kutu
Divider: ayırıcı çizgi
Image: görsel resim fotoğraf
Avatar: profil resmi kullanıcı resmi
AvatarGroup: profil resimleri sınıf
Badge: rozet etiket durum
Indicator: nokta bildirim noktası yeni işareti
Grid: ızgara sütun kart düzeni
AspectRatio: en boy oranı
ScrollArea: kaydırma alanı
SplitView: bölünmüş görünüm iki sütun liste ayrıntı
VisuallyHidden: gizli yazı ekran okuyucu
SafeAreaScreen: ekran güvenli alan çentik ekran iskeleti
Surface: yüzey zemin renkli alan arka plan
Logo: logo marka
Button: düğme buton ana buton gönder kaydet
IconButton: ikon butonu ikonlu düğme
Link: bağlantı
Chip: süzgeç filtre seçilebilir etiket
Toolbar: araç çubuğu
SwipeActions: satırı kaydırma kaydırarak silme
PullToRefresh: aşağı çek yenile yenileme
TextField: yazı alanı metin kutusu giriş alanı
Textarea: çok satırlı yazı alanı not mesaj
SearchField: arama kutusu arama alanı ara
NumberInput: sayı alanı adet artır azalt
Checkbox: onay kutusu işaret kutusu
CheckboxGroup: onay kutuları çoklu seçim
RadioGroup: radyo düğmesi tek seçim seçenekler
Switch: anahtar aç kapat
Slider: kaydırıcı sürgü
SegmentedControl: parçalı seçim görünüm değiştirme
Select: açılır liste seçim kutusu
Combobox: yazarak seçme aramalı liste otomatik tamamlama
Calendar: takvim ay gün
DatePicker: tarih seçici tarih alanı takvim
Fieldset: alan grubu form bölümü
FileUpload: dosya yükleme dosya yükle belge ekle
PasswordField: şifre parola
PinInput: doğrulama kodu tek kullanımlık kod
TimePicker: saat seçici saat alanı
TagInput: etiket ekleme etiket girişi
RangeSlider: aralık kaydırıcı en az en çok
LanguageSwitch: dil seçimi dil değiştirme
ThemeSwitch: tema seçimi koyu mod karanlık mod
KeyboardAwareForm: klavye açılınca form
NumberPad: sayı tuşları tuş takımı rakam
NavigationBar: alt menü alt çubuk gezinme
PageHeader: sayfa başlığı üst çubuk geri
Tabs: sekme sekmeler
Breadcrumbs: sayfa yolu içerik haritası
Pagination: sayfalama sayfa numarası
Stepper: adımlar adım göstergesi sihirbaz
SkipLink: içeriğe geç atlama bağlantısı
SideNavigation: yan menü kenar çubuğu sol menü
ActionBar: yapışan çubuk alttaki ana buton
Dialog: pencere açılır pencere onay silme uyarısı
Sheet: alttan panel alt panel çekmece
Popover: açılır kutu küçük panel
DropdownMenu: açılır menü üç nokta
Tooltip: bilgi balonu açıklama balonu
Toast: kısa bildirim geçici mesaj
Alert: uyarı hata mesajı bilgi kutusu bildirim
Banner: duyuru şeridi bildirim
ContextMenu: sağ tık menüsü uzun basma menüsü
ListItem: liste satırı liste öğesi
Table: tablo sütunlar kayıtlar
Accordion: akordeon açılır bölümler sorular ve cevaplar
ProgressBar: ilerleme çubuğu yüzde
Spinner: yükleniyor bekleme dönen halka
Skeleton: iskelet yükleniyor yer tutucu
EmptyState: boş durum sonuç yok veri yok
Collapsible: açılıp kapanan bölüm daha fazla göster
Carousel: kaydırmalı kartlar yana kaydırma slayt
DescriptionList: bilgi listesi ad ve değer ayrıntılar
AudioPlayer: ses oynatıcı ses çalar hikâye dinleme
VideoPlayer: video oynatıcı
QuestionHeader: soru başlığı soru cümlesi
LearningImage: soru görseli soru resmi
ProcessFrames: sıralı kareler resimli adımlar
AnswerOption: şık seçenek cevap
AnswerGroup: şıklar çoktan seçmeli soru cevaplar
FeedbackBar: geri bildirim doğru cevap henüz değil
HintButton: ipucu yardım
LessonProgress: ders ilerlemesi soru sayısı
AudioButton: dinle ses butonu kelimeyi çal hoparlör
SpeakButton: konuş mikrofon söyle
Waveform: ses dalgası
WordCard: kelime kartı
FlashCard: dönen kart ezber kartı
MemoryTile: hafıza oyunu eş kart
MatchPair: eşleştirme eşleştir
LetterTile: harf taşı
SpellRow: heceleme kelimeyi harf harf yazma
HiddenObject: gizli nesne bulma
GameCard: oyun kartı oyun seçimi
PawProgress: pati izi ilerleme dört beceri
Stamp: damga şehir damgası
PassportPage: pasaport sayfası damgalar
JourneyMap: yolculuk haritası
CityWindow: şehir penceresi parmaktan görünen şehir
VisitedDays: gelinen günler haftanın günleri
InkCounter: mürekkep sayacı puan
TaskStars: yıldız görev sonucu
TofyStage: ayı karakter sahne
SpeechBubble: konuşma balonu
Celebration: kutlama görev bitti tebrik
ScreenTransition: ekran geçişi sayfa geçişi
LoadingPaws: yükleniyor bekleme ekranı
OfflineState: çevrimdışı internet yok bağlantı yok
DayDone: gün bitti günlük iş
ParentGate: ebeveyn kapısı yetişkin onayı
ReportCard: rapor kartı özet
ReportBars: çubuk grafik karşılaştırma
ChildRow: çocuk satırı öğrenci satırı
ActivityRow: etkinlik satırı geçmiş'''.split('\n')
rows=[w.split(': ',1) for w in words]
assert len(rows)==len({r[0] for r in rows})==120,len(rows)
body=''.join(f"  {n}: '{t}',\n" for n,t in rows)
p='scripts/lib/ai-catalog.ts'
s=open(R+p).read()
a="/** Ad → [ne işe yarar, arama kelimeleri]. Platformu ve kitlesi yazılmaz, matristen eklenir. */\n"
assert s.count(a)==1
s=s.replace(a,"/** Ad → Türkçe arama sözleri. Kitabın araması ve yapay zekâ sunucusu okur: \"sekme\" yazan Tabs'i bulur. */\nexport const turkishWords: Record<string, string> = {\n"+body+"};\n\n"+a)
open(R+p,'w').write(s)
