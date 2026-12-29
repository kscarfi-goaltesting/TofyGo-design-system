<!-- scripts/index.ts yazar, elle değiştirme. Sesler ve titreşim: brands/tofygo. Bileşenler: iki kütüphanenin kaynağı. -->

# Ses eşleşmesi

54 dosya: 44 efekt, 10 müzik. Her satır bir dosyadır. Aynı kod adını taşıyan satırlar çeşittir, sırayla çalar. Marka kitindeki dosya adlarının başında bir de `TofyGo-ses-` ya da `TofyGo-muzik-` vardır.

Efekt, titreşim ve müzik baştan kapalıdır. Bileşen anı kendisi ister, uygulama hiçbir ses için kod yazmaz. Kelime çalarken ve kayıt sürerken hiçbiri çalmaz.

Oynatıcının kuralları: [0016](../decisions/0016-an-ve-oynatici.md).

## Dosyalar

| Dosya | Kod adı | Çalan bileşen | An | Titreşim | Web | Native |
| --- | --- | --- | --- | --- | --- | --- |
| dokun.m4a | `tap` | Accordion, AudioPlayer, Breadcrumbs (web), Button, Card, Chip, Collapsible, Combobox, ContextMenu, CopyButton, DatePicker, DateRangePicker, DropdownMenu, ErrorSummary, FileUpload, FilterBar, GameCard, HintButton, IconButton, JourneyMap, Link, ListItem, MultiSelect, NavigationBar, NumberInput, NumberPad, Pagination, PassportPage, PasswordField, SearchField, Select, SideNavigation, StampPress, SwipeActions (native), Table, TagInput, TimePicker, Toolbar (web), VideoPlayer | Her dokunuş | `tick` | çalar | çalar |
| buton.m4a | `press` | Button, CityWindow, NumberPad | Ana buton | `press` | çalar | çalar |
| secim.m4a | `select` | AnswerOption, Calendar, Card, Checkbox, CheckboxGroup (native), Chip, Combobox, ContextMenu, DateRangePicker, DropdownMenu, FilterBar, HiddenObject, ListItem, MatchPair, MultiSelect, ProcessFrames, RadioGroup (native), RangeSlider, ReportBars, SegmentedControl, Select, Slider, Table, Tabs, TagInput, TimePicker, ToggleButton, WordCard | Şık ya da kart seçimi | `tick` | çalar | çalar |
| geri.m4a | `back` | Breadcrumbs (native), PageHeader | Bir önceki ekran | `tick` | çalar | çalar |
| anahtar-acik.m4a | `switch-on` | SoundWelcome, Switch | Ayar açıldı | `toggle-on` | çalar | çalar |
| anahtar-kapali.m4a | `switch-off` | Switch | Ayar kapandı | `toggle-off` | çalar | çalar |
| gecis.m4a | `screen-change` | ScreenTransition | Ekran geçişi | yok | çalar | çalar |
| bildirim.m4a | `notice` | Toast | Ebeveynin açtığı bildirim | yok | çalar | çalar |
| dogru-1.m4a | `correct` | FeedbackBar, SpellRow | Doğru cevap | `correct` | çalar | çalar |
| dogru-2.m4a | `correct` | FeedbackBar, SpellRow | Doğru cevap | `correct` | çalar | çalar |
| dogru-3.m4a | `correct` | FeedbackBar, SpellRow | Doğru cevap | `correct` | çalar | çalar |
| dogru-4.m4a | `correct` | FeedbackBar, SpellRow | Doğru cevap | `correct` | çalar | çalar |
| henuz-degil.m4a | `not-yet` | FeedbackBar, ProcessFrames, SpellRow | Henüz değil | `not-yet` | çalar | çalar |
| ipucu.m4a | `hint` | FeedbackBar, HiddenObject, HintButton | İpucu açıldı | yok | çalar | çalar |
| mikrofon-acik.m4a | `your-turn` | SpeakButton | Sıra sende: bitince mikrofon açılır | `turn` | çalar | çalar |
| mikrofon-kapali.m4a | `recorded` | SpeakButton | Kayıt bitti | `turn` | çalar | çalar |
| parmak-reading.m4a | `skill-reading` | SkillProgress | Reading görevi bitti | `segment` | çalar | çalar |
| parmak-listening.m4a | `skill-listening` | SkillProgress | Listening görevi bitti | `segment` | çalar | çalar |
| parmak-speaking.m4a | `skill-speaking` | SkillProgress | Speaking görevi bitti | `segment` | çalar | çalar |
| parmak-writing.m4a | `skill-writing` | SkillProgress | Writing görevi bitti | `segment` | çalar | çalar |
| xp-murekkep.m4a | `ink` | InkCounter | XP kazanıldı | yok | çalar | çalar |
| damga.m4a | `stamp` | Stamp, StampPress | Damga basıldı | `stamp` | çalar | çalar |
| gorev-bitti.m4a | `task-done` | Celebration | Görev bitti | `task-done` | çalar | çalar |
| sehir-bitti.m4a | `city-done` | Celebration | Şehir bitti | `city-done` | çalar | çalar |
| pasaport-acilis.m4a | `passport-open` | PassportPage, StampPress | Pasaport açıldı | yok | çalar | çalar |
| kart-cevir.m4a | `card-flip` | FlashCard, MemoryTile | Kart döndü (Flashcards, Memory Game) | `tick` | çalar | çalar |
| eslesti.m4a | `match` | MatchPair, MemoryTile | Çift eşleşti (Match the Words) | `match` | çalar | çalar |
| harf.m4a | `letter` | LetterTile, SpellRow | Harf yerleşti (Spell Sprint) | `tick` | çalar | çalar |
| nesne-bulundu.m4a | `object-found` | HiddenObject | Nesne bulundu (Hidden Objects) | `found` | çalar | çalar |
| tofy-merhaba.m4a | `character-hello` | CharacterStage | Tofy el sallıyor | yok | çalar | çalar |
| tofy-evet.m4a | `character-correct` | CharacterStage, tek başına kullanılırsa | Tofy evet diyor | yok | çalar | çalar |
| tofy-henuz.m4a | `character-not-yet` | CharacterStage, tek başına kullanılırsa | Tofy patisini uzatıyor | yok | çalar | çalar |
| tofy-buldum.m4a | `character-found` | CharacterStage, tek başına kullanılırsa | Tofy şaşırıyor | yok | çalar | çalar |
| tofy-dusun.m4a | `character-think` | CharacterStage, tek başına kullanılırsa | Tofy düşünüyor | yok | çalar | çalar |
| tofy-mola.m4a | `character-rest` | CharacterStage | Tofy dinleniyor | yok | çalar | çalar |
| tofy-zipla.m4a | `character-jump` | CharacterStage, tek başına kullanılırsa | Tofy şehir bitince zıplıyor | yok | çalar | çalar |
| tofy-cak.m4a | `character-high-five` | CharacterStage, tek başına kullanılırsa | Tofy pati çakıyor | yok | çalar | çalar |
| tofy-adim-1.m4a | `character-walk` | CharacterStage | Tofy adım atıyor, 480 ms arayla | yok | çalar | çalar |
| tofy-adim-2.m4a | `character-walk` | CharacterStage | Tofy adım atıyor, 480 ms arayla | yok | çalar | çalar |
| tofy-adim-3.m4a | `character-walk` | CharacterStage | Tofy adım atıyor, 480 ms arayla | yok | çalar | çalar |
| tofy-adim-4.m4a | `character-walk` | CharacterStage | Tofy adım atıyor, 480 ms arayla | yok | çalar | çalar |
| uygulama-acilis.m4a | `app-open` | AppOpening | Logo açılış hareketi | yok | sayfaya dokunulduysa | çalar |
| marka-imza.m4a | `signature` | reklam ve video | Video sonu ve reklam | yok | yok | yok |
| marka-imza-kisa.m4a | `signature-short` | uygulama açılışının videosu, kısa video | Kısa video | yok | yok | yok |
| tema.m4a | `theme` | uygulama, `createMusic()` | Ana ekran, tanıtım | yok | çalar | çalar |
| tema-sakin.m4a | `calm` | uygulama, `createMusic()` | Okuma ve dinleme arası, mola | yok | çalar | çalar |
| istanbul.m4a | `istanbul` | uygulama, `createMusic()` | İstanbul görevleri | yok | çalar | çalar |
| londra.m4a | `london` | uygulama, `createMusic()` | Londra görevleri | yok | çalar | çalar |
| new-york.m4a | `new-york` | uygulama, `createMusic()` | New York görevleri | yok | çalar | çalar |
| tokyo.m4a | `tokyo` | uygulama, `createMusic()` | Tokyo görevleri | yok | çalar | çalar |
| lizbon.m4a | `lisbon` | uygulama, `createMusic()` | Lizbon görevleri | yok | çalar | çalar |
| kahire.m4a | `cairo` | uygulama, `createMusic()` | Kahire görevleri | yok | çalar | çalar |
| rio.m4a | `rio` | uygulama, `createMusic()` | Rio de Janeiro görevleri | yok | çalar | çalar |
| seul.m4a | `seoul` | uygulama, `createMusic()` | Seul görevleri | yok | çalar | çalar |

## Titreşimler

Vuruşlar anın başından sayılır: `116: 24`, 116. ms'de 24 ms. Web'de yalnızca Android'deki Chrome titrer.

| Ad | Web | iPhone | Android | Anlar |
| --- | --- | --- | --- | --- |
| `tick` | 0: 8 | 0: selection | 0: clock-tick | `tap`, `select`, `back`, `step`, `card-flip`, `letter` |
| `toggle-on` | 0: 12 | 0: light | 0: toggle-on | `switch-on` |
| `toggle-off` | 0: 10 | 0: selection | 0: toggle-off | `switch-off` |
| `press` | 0: 14 | 0: rigid | 0: virtual-key | `press` |
| `hold` | 0: 24 | 0: medium | 0: long-press | `hold` |
| `turn` | 0: 18 | 0: light | 0: gesture-start | `your-turn`, `recorded` |
| `correct` | 0: 10, 116: 24 | 0: light, 116: medium | 0: context-click, 116: confirm | `correct` |
| `match` | 0: 10, 36: 20 | 0: light, 36: rigid | 0: confirm | `match` |
| `found` | 0: 10, 152: 24 | 0: light, 152: medium | 0: context-click, 152: confirm | `object-found` |
| `not-yet` | 0: 22 | 0: soft | 0: gesture-end | `not-yet` |
| `segment` | 200: 20 | 200: medium | 200: virtual-key | `skill-reading`, `skill-listening`, `skill-speaking`, `skill-writing` |
| `stamp` | 0: 40 | 0: heavy | 0: long-press | `stamp` |
| `task-done` | 0: 10, 160: 10, 320: 40 | 0: light, 160: light, 320: heavy | 0: context-click, 160: context-click, 320: long-press | `task-done` |
| `city-done` | 760: 40, 1080: 10, 1232: 10, 1380: 10, 1536: 10, 1700: 28 | 760: heavy, 1080: light, 1232: light, 1380: light, 1536: light, 1700: medium | 760: long-press, 1080: context-click, 1232: context-click, 1380: context-click, 1536: context-click, 1700: confirm | `city-done` |
| `danger` | 0: 48 | 0: heavy | 0: long-press | `danger` |

## Sesi olmayan anlar

| Kod adı | İsteyen bileşen | Titreşim |
| --- | --- | --- |
| `step` | ProcessFrames, PullToRefresh (native), RangeSlider, Slider, SoundWelcome, StampPress, SwipeActions (native) | `tick` |
| `hold` | ContextMenu (native), ProcessFrames (native) | `hold` |
| `listen` | AudioButton, AudioPlayer, SoundSettings, SoundWelcome, VideoPlayer | yok |
| `danger` | AlertDialog | `danger` |
