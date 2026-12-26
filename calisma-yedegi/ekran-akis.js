export const meta = {
  name: 'yeni-ekranlar',
  description: 'Hiçbir örnek ekranda görünmeyen 75 bileşen için üç yeni gerçek ekran yapar',
  phases: [{ title: 'Ekranlar', detail: 'oyunlar, sınıf sayfası, aile hesabı' }],
}
const line = { type: 'array', items: { type: 'string' } }
const SCHEMA = {
  type: 'object',
  required: ['yerler', 'konmayan', 'ways', 'flows', 'goruntuler', 'kosulan', 'denenmeyen', 'kusurlar', 'istekler'],
  properties: {
    yerler: { type: 'array', items: { type: 'object', required: ['bilesen', 'yer'], properties: { bilesen: { type: 'string' }, yer: { type: 'string' } } } },
    konmayan: { type: 'array', items: { type: 'object', required: ['bilesen', 'neden'], properties: { bilesen: { type: 'string' }, neden: { type: 'string' } } } },
    ways: { type: 'string', description: 'screen-ways.ts içine girecek satırlar, kod olarak' },
    flows: { type: 'string', description: 'acceptance.ts flows tablosuna girecek kod' },
    goruntuler: line, kosulan: line, denenmeyen: line,
    kusurlar: { type: 'array', items: { type: 'object', required: ['bilesen', 'sorun', 'adimlar'], properties: { bilesen: { type: 'string' }, sorun: { type: 'string' }, adimlar: { type: 'string' } } } },
    istekler: line,
  },
}
const SCREENS = [
  {
    key: 'oyunlar',
    folder: 'Games',
    text: `Çocuk ekranı "Games" (hikâye kimliği ekranlar-oyunlar, başlık "Ekranlar/Oyunlar", telefon önce). Fikir: ders bitince çocuk kelimeleriyle oynar.
Baş sayfa: kısa bir başlık ve oyun kartları (GameCard). Üstte dinlenecek öykü ve kısa film (AudioPlayer, VideoPlayer, AspectRatio); kart sayısı dar ekrana sığmıyorsa Carousel. Oyunlar kendi sayfasında açılır, geri dönülür: çiftleri bul (MemoryTile), kelimeyi eşle (MatchPair), kelimeyi yaz (SpellRow, LetterTile), resimde bul (HiddenObject), sıraya diz (ProcessFrames), kartı çevir (FlashCard). İlerleme ProgressBar ile, biten oyun sakin bir kutlamayla. Oyun açılırken LoadingState, bağlantı yokken OfflineState (ayrı hikâye). Uygulamanın ilk açılışı için ikinci bir hikâye: AppOpening, ardından SoundWelcome, ardından bu sayfa.
Listen: GameCard, Carousel, AudioPlayer, VideoPlayer, AspectRatio, FlashCard, MemoryTile, MatchPair, LetterTile, SpellRow, HiddenObject, ProcessFrames, ProgressBar, LoadingState, OfflineState, AppOpening, SoundWelcome.
Örnek ses ve film için apps/docs/src/media/ ve var olan hikâyelerdeki kaynakları kullan.`,
  },
  {
    key: 'sinif',
    folder: 'ClassPage',
    text: `Öğretmen ekranı "ClassPage" (hikâye kimliği ekranlar-sinif, başlık "Ekranlar/Sınıf sayfası", masaüstü önce, telefonda da eksiksiz). Fikir: öğretmen bir sınıfın içine girer; var olan "Öğretmen paneli" bütün sınıfa bakar, bu ekran tek sınıfın çocuklarını, ödevlerini ve dosyalarını yönetir.
Baş: Breadcrumbs, sınıf adı, AvatarGroup, davet: QRCode ve CopyButton. Duyuru varsa Banner. Tabs: çocuklar, görevler, dosyalar, geçmiş (haberi olan sekmede Indicator). Çocuklar: SearchField, FilterBar, Toolbar içinde ButtonGroup ve ToggleButton (liste/kart), ChildRow listesi, SwipeActions ve PullToRefresh (yalnız native), DropdownMenu ve ContextMenu, Tooltip, Pagination; seçilen çocuk SplitView'in ikinci yarısında: Avatar, Badge, DescriptionList, Timestamp. Görevler: Calendar ile gün, Popover ile ayrıntı. Dosyalar: FileUpload, TagInput. Geçmiş: Timeline, ScrollArea. Yüklenirken Skeleton (ayrı hikâye), ilk gelişte CoachMark (ayrı hikâye). Divider yalnız gerçekten ayırdığı yerde.
Çocuklar puana göre sıralanmaz, karşılaştırılmaz.
Listen: Breadcrumbs, Tabs, Toolbar, ButtonGroup, ToggleButton, CopyButton, QRCode, Avatar, AvatarGroup, Badge, Indicator, SearchField, FilterBar, Pagination, DropdownMenu, ContextMenu, Tooltip, Popover, Banner, ChildRow, SwipeActions, PullToRefresh, Timeline, Timestamp, DescriptionList, ScrollArea, SplitView, Skeleton, CoachMark, Divider, FileUpload, TagInput, Calendar.`,
  },
  {
    key: 'aile',
    folder: 'FamilyAccount',
    text: `Yetişkin ekranı "FamilyAccount" (hikâye kimliği ekranlar-aile-hesabi, başlık "Ekranlar/Aile hesabı", telefon önce, masaüstünde de düzgün). Fikir: ebeveyn önce kapıdan geçer (ParentGate, NumberPad), sonra üç kısa adımda hesabı kurar (Stepper): giriş bilgisi, çocuğun günü, görünüm ve gizlilik.
Adım 1: Fieldset içinde e-posta ve PasswordField, e-postaya gelen kod PinInput; HintText ve FieldMessage yalnız bileşenlerin kendi ipucu yetmediğinde. Adım 2: çocuk için takma ad (kişisel bilgi istenmediği söylenir), RadioGroup ile düzey, CheckboxGroup ile günler, Slider ya da NumberInput ile günlük dakika, RangeSlider ile sessiz saatler, DatePicker ile başlangıç, Combobox ile saat dilimi. Adım 3: LanguageSwitch, ThemeSwitch, özet; Accordion ile sorular, Collapsible ile ayrıntı, Link ile gizlilik yazısı. Altta Footer. Native'de KeyboardAwareForm. Web'de SkipLink ve görünmeyen yazı için VisuallyHidden doğru yerinde. Label yalnız kendi alanını kuran geliştiricinin örneği olarak, gerçekten gerekiyorsa.
Hatalar kaydederken değil alandan çıkınca ve yalnız yazılan alanda söylenir; adım geçişi veriyi kaybetmez; geri dönülebilir.
Listen: ParentGate, NumberPad, Stepper, Fieldset, PasswordField, PinInput, RadioGroup, CheckboxGroup, NumberInput, Slider, RangeSlider, DatePicker, Combobox, LanguageSwitch, ThemeSwitch, Label, HintText, FieldMessage, KeyboardAwareForm, Accordion, Collapsible, Link, Footer, SkipLink, VisuallyHidden.`,
  },
]
phase('Ekranlar')
const out = await parallel(SCREENS.map(({ key, folder, text }) => () =>
  agent(`İş tanımını baştan sona oku ve uygula: /tmp/claude-0/s/845220281294/scratchpad/brief/ekran.md
Senin ekranın: ${text}
Ağacın (AGAC, DS_ROOT): /tmp/claude-0/s/845220281294/scratchpad/ek-agac/${key} . Her Bash komutunu "cd /tmp/claude-0/s/845220281294/scratchpad/ek-agac/${key};" ile başlat.
Yazacağın tek klasör: /tmp/claude-0/s/845220281294/scratchpad/ek-agac/${key}/apps/docs/src/screens/${folder}/ . Karalama klasörün: /tmp/claude-0/s/845220281294/scratchpad/ek-${key}/ .
Anlatılan yerleşim bir öneridir; daha iyi bir düzen görürsen onu kur ve nedenini yaz. Bitmeden önce ekranı taze gözle, sırayla telefon ve masaüstünde baştan sona kullan.`, { label: key, phase: 'Ekranlar', schema: SCHEMA })))
return SCREENS.map(({ key }, index) => ({ key, sonuc: out[index] }))
