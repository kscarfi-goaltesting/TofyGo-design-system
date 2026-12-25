# Galeri karşılaştırması

İki bileşen galerisindeki her ad burada bir satırdır. Ölçü tek sorudur: **bu üründe ya da bu sistemden çıkacak bir klon üründe onu kullanacak bir ekran var mı?** Yoksa eklenmez, nedeni yazılır.

| Galeri | Ad | Sonuç |
|---|---|---|
| component.gallery | 60 | 39 var, 12 başka adla, 4 eklendi, 5 gerek yok |
| designsystem.gallery | 110 | 49 var, 31 başka adla, 16 eklendi, 14 gerek yok |

**Bu listeler nereden geldi?** İki site bu çalışma ortamından açılamadı. Adlar ve örnek sayıları 24 Aralık 2026 günü arama motorunun özetlerinden alındı. Toplamlar sitelerin kendi yazdığı toplamı tutuyor: 2563 ve 2471 örnek. İkinci sitenin arama kopyası yaklaşık dört buçuk aylıktı; bugün yeni bir ad eklenmiş olabilir.

**Karar sözleri.** `var`: aynı adla vardı. `başka adla`: aynı işi başka adlı bileşen yapıyor. `eklendi`: son turda yazıldı. `gerek yok`: kullanacak ekran yok.

**Eklemeden önce** var olan bileşenle kurulup kurulamadığına bakıldı. Örneğin "Phone input" için ayrı bileşen yazılmadı: `TextField` telefon klavyesini zaten açıyor.

## component.gallery

| Ad | Örnek | Karar | Bizde | Not |
|---|---|---|---|---|
| Accordion | 94 | var | `Accordion` | aynı iş, aynı ad |
| Alert | 104 | var | `Alert` | aynı iş, aynı ad |
| Avatar | 39 | var | `Avatar` | aynı iş, aynı ad |
| Badge | 118 | var | `Badge` | aynı iş, aynı ad |
| Breadcrumbs | 52 | var | `Breadcrumbs` | aynı iş, aynı ad |
| Button | 115 | var | `Button` | aynı iş, aynı ad |
| Button group | 33 | eklendi | `ButtonGroup` | Rapor satırındaki "Aç, yazdır, gönder" üçlüsü |
| Card | 73 | var | `Card` | aynı iş, aynı ad |
| Carousel | 20 | var | `Carousel` | aynı iş, aynı ad |
| Checkbox | 80 | var | `Checkbox`, `CheckboxGroup` | aynı iş, aynı ad |
| Color picker | 17 | gerek yok | yok | Çocuk ya da öğretmen renk seçmez. Sınıf rengi gibi birkaç seçenek RadioGroup ile sorulur |
| Combobox | 36 | var | `Combobox` | aynı iş, aynı ad |
| Date input | 19 | başka adla | `DatePicker` | Tarih aynı kutuya elle de yazılır |
| Datepicker | 42 | var | `DatePicker`, `Calendar` | aynı iş, aynı ad |
| Drawer | 36 | başka adla | `Sheet`, `SideNavigation` | Alttan açılan panel ve yandaki menü |
| Dropdown menu | 47 | var | `DropdownMenu` | aynı iş, aynı ad |
| Empty state | 15 | var | `EmptyState` | aynı iş, aynı ad |
| Fieldset | 28 | var | `Fieldset` | aynı iş, aynı ad |
| File | 6 | başka adla | `FileUpload` | Yüklenen dosya onun listesindeki satırdır |
| File upload | 33 | var | `FileUpload` | aynı iş, aynı ad |
| Footer | 17 | eklendi | `Footer` | Tanıtım sayfasının ve ayarların sonu: gizlilik metni, sürüm, dil |
| Form | 21 | eklendi | `Form` | Sınıf açma ve hesap ekranları |
| Header | 35 | başka adla | `PageHeader` | aynı iş |
| Heading | 28 | var | `Heading` | aynı iş, aynı ad |
| Hero | 9 | başka adla | `Surface`, `Heading` | Karşılama ekranı bu ikisiyle kurulur |
| Icon | 45 | var | `Icon` | aynı iş, aynı ad |
| Image | 29 | var | `Image`, `LearningImage` | aynı iş, aynı ad |
| Label | 14 | eklendi | `Label` | Kendi alanını kuran için. Hazır alanın etiketi içindedir |
| Link | 61 | var | `Link` | aynı iş, aynı ad |
| List | 62 | var | `ListItem` | Liste ve satırı aynı sayfadadır |
| Modal | 78 | başka adla | `Dialog`, `Sheet`, `AlertDialog` | aynı iş |
| Navigation | 62 | başka adla | `NavigationBar`, `SideNavigation` | Telefonda altta, geniş ekranda yanda |
| Pagination | 46 | var | `Pagination` | aynı iş, aynı ad |
| Popover | 49 | var | `Popover` | aynı iş, aynı ad |
| Progress bar | 39 | var | `ProgressBar` | aynı iş, aynı ad |
| Progress indicator | 37 | başka adla | `Stepper`, `LessonProgress` | aynı iş |
| Quote | 11 | gerek yok | yok | Alıntı yayımlanan bir ekran yok. Uydurma yorum da yazılmaz |
| Radio button | 82 | var | `RadioGroup` | Tek daire olarak satılmaz, hep grubuyla gelir |
| Rating | 18 | gerek yok | yok | Çocuğa ve ebeveyne puan sorulmaz. Görevin yıldızı TaskStars ile gösterilir, istenmez |
| Rich text editor | 5 | gerek yok | yok | Biçimli yazı yazılan ekran yok. Not alanı Textarea |
| Search input | 31 | var | `SearchField` | aynı iş, aynı ad |
| Segmented control | 26 | var | `SegmentedControl` | aynı iş, aynı ad |
| Select | 80 | var | `Select` | aynı iş, aynı ad |
| Separator | 34 | başka adla | `Divider` | aynı iş |
| Skeleton | 29 | var | `Skeleton` | aynı iş, aynı ad |
| Skip link | 13 | var | `SkipLink` | aynı iş, aynı ad |
| Slider | 34 | var | `Slider`, `RangeSlider` | aynı iş, aynı ad |
| Spinner | 63 | var | `Spinner`, `LoadingState` | aynı iş, aynı ad |
| Stack | 10 | var | `Stack`, `Grid` | aynı iş, aynı ad |
| Stepper | 15 | var | `Stepper` | component.gallery bu adla sayı artıran alanı da gösterir, o bizde NumberInput |
| Table | 71 | var | `Table` | aynı iş, aynı ad |
| Tabs | 76 | var | `Tabs` | aynı iş, aynı ad |
| Text input | 69 | başka adla | `TextField` | aynı iş |
| Textarea | 51 | var | `Textarea` | aynı iş, aynı ad |
| Toast | 38 | var | `Toast` | aynı iş, aynı ad |
| Toggle | 58 | başka adla | `Switch` | aynı iş |
| Tooltip | 70 | var | `Tooltip` | aynı iş, aynı ad |
| Tree view | 14 | gerek yok | yok | İç içe klasör yok. Sınıf, öğrenci ve ders iki basamaktır: ListItem ve Accordion |
| Video | 16 | başka adla | `VideoPlayer` | aynı iş |
| Visually hidden | 10 | var | `VisuallyHidden` | aynı iş, aynı ad |

## designsystem.gallery

| Ad | Grup | Örnek | Karar | Bizde | Not |
|---|---|---|---|---|---|
| Button | Actions | 81 | var | `Button` | aynı iş, aynı ad |
| Close button | Actions | 4 | başka adla | `IconButton` | Her katmanın kapatma butonu odur |
| Icon button | Actions | 10 | var | `IconButton` | aynı iş, aynı ad |
| Split button | Actions | 3 | gerek yok | yok | Tek ana buton kuralına aykırı: yan iş DropdownMenu ya da ButtonGroup ile verilir |
| Menu button | Actions | 2 | başka adla | `DropdownMenu` | aynı iş |
| Copy control | Actions | 5 | eklendi | `CopyButton` | Sınıf kodu ve davet bağlantısı |
| Button group | Actions | 26 | eklendi | `ButtonGroup` | Rapor satırındaki "Aç, yazdır, gönder" üçlüsü |
| Context menu | Actions | 4 | var | `ContextMenu` | aynı iş, aynı ad |
| Dropdown menu | Actions | 24 | var | `DropdownMenu` | aynı iş, aynı ad |
| Inline edit | Actions | 1 | gerek yok | yok | Çocuk ekranında yazı yerinde değişmez. Yetişkin formda düzenler, kaydettiğini görür |
| Link | Actions | 61 | var | `Link` | aynı iş, aynı ad |
| Menu | Actions | 29 | başka adla | `DropdownMenu` | aynı iş |
| Overflow menu | Actions | 1 | başka adla | `DropdownMenu`, `Toolbar` | Sığmayan butonlar menüye geçer |
| Toolbar | Actions | 8 | var | `Toolbar` | aynı iş, aynı ad |
| Character count | Forms | 3 | başka adla | `TextField`, `Textarea` | `maxLength` verilince kalanı yazar |
| Error summary | Forms | 10 | eklendi | `ErrorSummary` | Formda iki ve daha çok hata varsa |
| Validation message | Forms | 1 | eklendi | `FieldMessage` | Kendi alanını kuran için |
| Field | Forms | 17 | başka adla | `TextField`, `Label`, `HintText`, `FieldMessage` | Hazır alan üçünü birlikte taşır |
| Fieldset | Forms | 18 | var | `Fieldset` | aynı iş, aynı ad |
| Form | Forms | 22 | eklendi | `Form` | Sınıf açma ve hesap ekranları |
| Hint text | Forms | 3 | eklendi | `HintText` | Kendi alanını kuran için |
| Label | Forms | 26 | eklendi | `Label` | Kendi alanını kuran için. Hazır alanın etiketi içindedir |
| Color picker | Inputs and pickers | 8 | gerek yok | yok | Çocuk ya da öğretmen renk seçmez. Sınıf rengi gibi birkaç seçenek RadioGroup ile sorulur |
| Date picker | Inputs and pickers | 38 | var | `DatePicker`, `Calendar` | aynı iş, aynı ad |
| Date range picker | Inputs and pickers | 6 | eklendi | `DateRangePicker` | Öğretmenin raporu hangi günler arasında istediği |
| File upload | Inputs and pickers | 32 | var | `FileUpload` | aynı iş, aynı ad |
| Number input | Inputs and pickers | 15 | var | `NumberInput`, `NumberPad` | aynı iş, aynı ad |
| OTP input | Inputs and pickers | 3 | başka adla | `PinInput` | aynı iş |
| Password input | Inputs and pickers | 10 | başka adla | `PasswordField` | aynı iş |
| Phone input | Inputs and pickers | 5 | başka adla | `TextField` | `type="tel"`. Çocuktan telefon istenmez |
| Search input | Inputs and pickers | 25 | var | `SearchField` | aynı iş, aynı ad |
| Text input | Inputs and pickers | 53 | başka adla | `TextField` | aynı iş |
| Textarea | Inputs and pickers | 45 | var | `Textarea` | aynı iş, aynı ad |
| Time picker | Inputs and pickers | 13 | var | `TimePicker` | aynı iş, aynı ad |
| Token input | Inputs and pickers | 3 | başka adla | `TagInput` | aynı iş |
| Checkbox | Selection controls | 65 | var | `Checkbox`, `CheckboxGroup` | aynı iş, aynı ad |
| Choice card | Selection controls | 4 | başka adla | `RadioGroup`, `CheckboxGroup` | Açıklamalı satır biçimi |
| Combobox | Selection controls | 27 | var | `Combobox` | aynı iş, aynı ad |
| Filter | Selection controls | 8 | eklendi | `FilterBar` | Öğretmenin rapor listesi |
| Listbox | Selection controls | 5 | başka adla | `Select`, `Combobox` | Açılan listedir. Hep açık duracaksa RadioGroup |
| Multiselect | Selection controls | 13 | eklendi | `MultiSelect` | Ödevi birkaç sınıfa birden verme |
| Radio button | Selection controls | 55 | var | `RadioGroup` | Tek daire olarak satılmaz, hep grubuyla gelir |
| Radio group | Selection controls | 18 | var | `RadioGroup` | aynı iş, aynı ad |
| Rating | Selection controls | 11 | gerek yok | yok | Çocuğa ve ebeveyne puan sorulmaz. Görevin yıldızı TaskStars ile gösterilir, istenmez |
| Segmented control | Selection controls | 15 | var | `SegmentedControl` | aynı iş, aynı ad |
| Select | Selection controls | 60 | var | `Select` | aynı iş, aynı ad |
| Slider | Selection controls | 30 | var | `Slider`, `RangeSlider` | aynı iş, aynı ad |
| Toggle | Selection controls | 50 | başka adla | `Switch` | aynı iş |
| Toggle button | Selection controls | 10 | eklendi | `ToggleButton` | Yazıyı göster, yavaş çal |
| Transfer list | Selection controls | 1 | gerek yok | yok | İki kutu arasında taşıma telefonda çalışmaz. MultiSelect aynı işi görür |
| Breadcrumb | Navigation | 41 | var | `Breadcrumbs` | aynı iş, aynı ad |
| Navigation | Navigation | 64 | başka adla | `NavigationBar`, `SideNavigation` | Telefonda altta, geniş ekranda yanda |
| Pagination | Navigation | 38 | var | `Pagination` | aynı iş, aynı ad |
| Skip link | Navigation | 4 | var | `SkipLink` | aynı iş, aynı ad |
| Tabs | Navigation | 63 | var | `Tabs` | aynı iş, aynı ad |
| Tree view | Navigation | 12 | gerek yok | yok | İç içe klasör yok. Sınıf, öğrenci ve ders iki basamaktır: ListItem ve Accordion |
| Wizard | Navigation | 2 | başka adla | `Stepper`, `Form` | aynı iş |
| Alert | Feedback and status | 73 | var | `Alert` | aynı iş, aynı ad |
| Badge | Feedback and status | 58 | var | `Badge` | aynı iş, aynı ad |
| Tag | Feedback and status | 36 | başka adla | `Chip`, `Badge` | Basılan Chip, yalnız okunan Badge |
| Empty state | Feedback and status | 18 | var | `EmptyState` | aynı iş, aynı ad |
| Meter | Feedback and status | 5 | başka adla | `ProgressBar`, `ReportBars` | aynı iş |
| Notification | Feedback and status | 17 | başka adla | `Toast`, `Banner`, `ActivityRow` | aynı iş |
| Progress bar | Feedback and status | 35 | var | `ProgressBar` | aynı iş, aynı ad |
| Progress indicator | Feedback and status | 35 | başka adla | `Stepper`, `LessonProgress` | aynı iş |
| Skeleton | Feedback and status | 30 | var | `Skeleton` | aynı iş, aynı ad |
| Spinner | Feedback and status | 41 | var | `Spinner`, `LoadingState` | aynı iş, aynı ad |
| Toast | Feedback and status | 30 | var | `Toast` | aynı iş, aynı ad |
| Tooltip | Feedback and status | 42 | var | `Tooltip` | aynı iş, aynı ad |
| Tour | Feedback and status | 1 | eklendi | `CoachMark` | İlk kez görülen mikrofon butonu. Üçten çok adım yok |
| Avatar | Data display | 37 | var | `Avatar` | aynı iş, aynı ad |
| Avatar group | Data display | 5 | var | `AvatarGroup` | aynı iş, aynı ad |
| Calendar | Data display | 10 | var | `Calendar`, `VisitedDays` | aynı iş, aynı ad |
| Carousel | Data display | 19 | var | `Carousel` | aynı iş, aynı ad |
| Chart | Data display | 45 | başka adla | `ReportBars`, `VisitedDays`, `SkillProgress` | Çubuk ve takvim yeter: çizgi, pasta ve kıyas grafiği yok |
| Description list | Data display | 12 | var | `DescriptionList` | aynı iş, aynı ad |
| List | Data display | 67 | var | `ListItem` | Liste ve satırı aynı sayfadadır |
| QR code | Data display | 3 | eklendi | `QRCode` | Sınıfa telefonla katılma, basılı pano |
| Table | Data display | 66 | var | `Table` | aynı iş, aynı ad |
| Timeline | Data display | 7 | eklendi | `Timeline` | Çocuğun haftası, hesabın geçmişi |
| Timestamp | Data display | 2 | eklendi | `Timestamp` | Son ders ve bildirim zamanı |
| Blockquote | Content and media | 8 | gerek yok | yok | Alıntı yayımlanan bir ekran yok. Uydurma yorum da yazılmaz |
| Caption | Content and media | 2 | başka adla | `Text` | `size="sm"` |
| Code block | Content and media | 9 | gerek yok | yok | Üründe kod gösterilen ekran yok. Belge sitesininki siteye aittir |
| Code editor | Content and media | 3 | gerek yok | yok | Üründe kod yazılan ekran yok |
| Heading | Content and media | 26 | var | `Heading` | aynı iş, aynı ad |
| Icon | Content and media | 41 | var | `Icon` | aynı iş, aynı ad |
| Image | Content and media | 25 | var | `Image`, `LearningImage` | aynı iş, aynı ad |
| Kbd | Content and media | 5 | gerek yok | yok | Çocuk kısayol tuşu kullanmaz. Belge sitesinde düz yazıyla geçer |
| Logo | Content and media | 3 | var | `Logo` | aynı iş, aynı ad |
| Media object | Content and media | 2 | başka adla | `ListItem` | aynı iş |
| Paragraph | Content and media | 26 | başka adla | `Text` | aynı iş |
| Rich text editor | Content and media | 4 | gerek yok | yok | Biçimli yazı yazılan ekran yok. Not alanı Textarea |
| Video | Content and media | 8 | başka adla | `VideoPlayer` | aynı iş |
| Visually hidden | Content and media | 5 | var | `VisuallyHidden` | aynı iş, aynı ad |
| Accordion | Structure and disclosure | 52 | var | `Accordion` | aynı iş, aynı ad |
| Disclosure | Structure and disclosure | 15 | başka adla | `Collapsible` | aynı iş |
| Aspect ratio | Structure and disclosure | 4 | var | `AspectRatio` | aynı iş, aynı ad |
| Card | Structure and disclosure | 88 | var | `Card` | aynı iş, aynı ad |
| Divider | Structure and disclosure | 24 | var | `Divider` | aynı iş, aynı ad |
| Footer | Structure and disclosure | 22 | eklendi | `Footer` | Tanıtım sayfasının ve ayarların sonu: gizlilik metni, sürüm, dil |
| Header | Structure and disclosure | 37 | başka adla | `PageHeader` | aynı iş |
| Hero | Structure and disclosure | 8 | başka adla | `Surface`, `Heading` | Karşılama ekranı bu ikisiyle kurulur |
| Panel | Structure and disclosure | 5 | başka adla | `Card`, `Surface` | aynı iş |
| Drawer | Overlays | 37 | başka adla | `Sheet`, `SideNavigation` | Alttan açılan panel ve yandaki menü |
| Modal | Overlays | 60 | başka adla | `Dialog`, `Sheet`, `AlertDialog` | aynı iş |
| Popover | Overlays | 40 | var | `Popover` | aynı iş, aynı ad |
| Chat log | AI and conversation | 3 | gerek yok | yok | Çocuk uygulamada kimseyle yazışmaz. Tek cümlelik söz SpeechBubble |
| Chat message | AI and conversation | 1 | gerek yok | yok | Çocuk uygulamada kimseyle yazışmaz. Tek cümlelik söz SpeechBubble |
| Prompt input | AI and conversation | 3 | gerek yok | yok | Yapay zekâya yazı yazılan ekran yok. Çocuğun yazdığı bir modele gönderilmez |

## Galerilerde olmayıp son turda eklenenler

| Bileşen | Neden |
|---|---|
| `AlertDialog` | Geri alınamayan silmede odak zararsız butonda durur, dışına dokunmak kapatmaz. Dialog'un bir ayarı olsaydı unutulurdu |
| `SoundSettings` | Efekt, müzik ve titreşim ayrı açılır, yanındaki buton önce duyurur |
| `SoundWelcome` | Ses ve titreşim kapalı gelir. İlk açılışta çocuk önce duyar, sonra seçer |
| `AppOpening` | Açılış hareketi, sesi ve titreşimi tek zaman çizgisindedir |

## Bizde olup galerilerde olmayanlar

Bunlar çocuk için bir dil uygulamasının kendi parçalarıdır: `AnswerGroup`, `AnswerOption`, `AudioButton`, `AudioPlayer`, `Celebration`, `CharacterStage`, `ChildRow`, `CityWindow`, `DayDone`, `FeedbackBar`, `FlashCard`, `GameCard`, `HiddenObject`, `HintButton`, `Indicator`, `InkCounter`, `JourneyMap`, `KeyboardAwareForm`, `LanguageSwitch`, `LetterTile`, `MatchPair`, `MemoryTile`, `OfflineState`, `ParentGate`, `PassportPage`, `ProcessFrames`, `PullToRefresh`, `QuestionHeader`, `ReportCard`, `SafeAreaScreen`, `ScreenTransition`, `ScrollArea`, `SpeakButton`, `SpeechBubble`, `SpellRow`, `SplitView`, `Stamp`, `SwipeActions`, `ThemeSwitch`, `Waveform`, `WordCard`.
