# 0004. Web davranış katmanı

**Durum:** Onaylandı. Kullanıcı kararları bana bıraktı (23 Aralık 2026)

**24 Aralık 2026, bileşenler yazılırken değişen:** Accordion, Collapsible, Tabs, Toast, Slider ve RangeSlider React Aria'sız yazıldı: yerel HTML ve `core` içindeki ortak mantıkla. Neden:

- Native'de zaten aynı mantığı kendimiz yazıyoruz. İki platform aynı kodu kullanınca davranışları ayrışmıyor.
- Toast'un hazır parçası `UNSTABLE_` ön ekliydi, Slider'ınki dikey kaydırmada değeri değiştiriyordu. İkisi de aşağıdaki tabloda yazıyor.
- Tarayıcının kendi `details` benzeri davranışı (`hidden="until-found"`) kapalı bölümde sayfa içi aramayı da çalıştırıyor.

React Aria'da kalanlar: Dialog, Sheet, Popover, Tooltip, DropdownMenu, ContextMenu, Select, Combobox, Calendar, DatePicker, TimePicker ve TagInput'un öneri listesi. Boyut tahminleri aşağıda eski hâliyle duruyor; gerçek ölçü `pnpm verify` çıktısındadır.

**29 Aralık 2026:** TagInput'un etiket listesi de bizim gezinme yardımcımızla (`internal/roving.ts`) yazıldı. React Aria'nın ızgarası yalnızca bu bileşen için pakete giriyordu ve 4,6 KB tutuyordu. Klavye, ekran okuyucu ve odak davranışı aynıdır.

React Aria'nın hiç kullanmadığımız dalları derlemeden önce ayıklanır: `packages/react/build/behaviors.ts`. Yayınlanan paket, bileşen testleri ve Storybook aynı listeyi kullanır.

## Sorun

Dialog, Select ve Calendar gibi bileşenler odak, klavye, dokunma ve ekran okuyucu davranışı ister. Görev dosyası bunların yeniden yazılmamasını, Radix ile React Aria'dan birinin ölçerek seçilmesini istiyor.

## Karar

1. **Yerel HTML yetiyorsa kütüphane kullanılmaz.** Button, TextField, Checkbox, CheckboxGroup, RadioGroup, Switch, SegmentedControl, NumberInput, PinInput, FileUpload ve Table böyle yazılır.
2. **Kalan 19 web bileşeni React Aria üstüne kurulur** (`react-aria-components`). [Matriste](../bilesen-matrisi.md) "Davranış katmanı" diye geçerler.
3. **Boyut bütçesi büyür.** Bütün kütüphanenin JavaScript'i için sınır 110 KB'tan 180 KB'a çıkar. Görev dosyası bütçenin ilk ölçümden sonra gerekçesiyle değişmesine izin veriyor.
4. **Her katman çizileceği kabı prop olarak alır.** Karar sonradan değişirse bileşenler tek tek geçirilebilsin.

**İki seçenek birbirine yakın.** Ölçümü yapan ajan 110 KB'a bakıp Radix dedi. Onu denetleyen ajan, bütçe büyüse de Radix dedi. Son denetçi React Aria kararını çürütemedi. En güçlü itirazlar "Karşı görüş" bölümünde.

**Radix dersen** sınır 120 KB, soru ekranında 48 KB olur. O zaman Calendar, DatePicker, TimePicker, Combobox ve TagInput'un klavye ve ekran okuyucu davranışını biz yazarız. 110 KB kesinse tek aday Radix'tir ve o da sınırdadır.

## Dört yol

Yalnızca JavaScript, gzip ile sıkıştırılmış, React hariç. Basit kontroller dört yolda da yerel HTML.

| Yol | Davranışını bizim yazdığımız | Eklerle geçen test | Ölçülen 30 bileşen | Bütün kütüphane, **tahmin** | Bizim yazdığımız satır |
|---|---|---|---|---|---|
| **React Aria** | TagInput'un bir bölümü | 60 / 60 | 125 KB | 164 KB (158-175) | 405 |
| React Aria, beşi elle | Beş bileşen | 60 / 60 | 87 KB | 126 KB (120-137) | 643 |
| Radix, `cmdk` ve `react-day-picker` | TimePicker, TagInput | Denenmedi | 93 KB | 132 KB (126-142) | 595 |
| Radix, beşi elle | Beş bileşen | 57 / 60 | 67 KB | 106 KB (100-116) | 716 |

- "Beş": Calendar, DatePicker, TimePicker, Combobox, TagInput. Beşi de yalnızca yetişkin ekranlarında.
- Satır, davranış katmanına değen 18 bileşen için dört yolda aynı kuralla sayıldı.
- Tahmin: ölçülen 30 bileşen, kalan 81 bileşen için Leeward'ın ortalaması, ürün kodunun fazlası ve bileşen içi ikonlar.
- **İkinci yol gerçek bir ara seçenek.** Testlerin hepsini geçti ve önerilenden 38 KB küçük. Bedeli, beş bileşenin davranışını yine bizim yazmamız.
- Beşi çıkınca kalan 25 bileşende, yani eşit işte: React Aria 83 KB, Radix 63 KB.

## Çocuğun indirdiği

| | React Aria | Radix |
|---|---|---|
| Soru ekranından altı bileşen: Button, IconButton, RadioGroup, Popover, Dialog, Sheet | 37,7 KB | 30,6 KB |
| Soru ekranının tamamı, 21 bileşen, **tahmin** | 48 KB (47-50) | 41 KB (40-43) |
| Çocuk ekranlarındaki 18 ölçülen bileşen | 77,3 KB | 56,0 KB |
| Çocuk ekranlarındaki 87 bileşen, **tahmin** | 110 KB | 89 KB |

Soru ekranının tamamında altı bileşen ölçüldü. Şıklar, geri bildirim çubuğu ve `CharacterStage` dahil on beşinin yeri Leeward ortalamasıyla dolduruldu.

## Davranış

Aynı testler, aynı örnek sayfa. `react-aria-components` 1.23.0, `radix-ui` 1.9.1, Chromium 159. Yalnızca iki yolda da geçti ya da kaldı denebilen testler sayıldı.

| | React Aria | Radix |
|---|---|---|
| Kendi hâliyle geçen test | 59 testin 54'ü | 59 testin 42'si |
| **Eklerimizle geçen test** | 60 testin 60'ı | 60 testin 57'si |
| axe ile WCAG ihlali olan bileşen | 2, eklerle 0 | 3, eklerle 0 |
| Dışına dokununca alttaki butona da basılan katman, beşte | 1, eklerle 0 | 5, eklerle 0 |
| Türkçe klavye ve arayüzle yazarak seçme, 11 denemede | 11, eklerle 11 | 5, eklerle 11 |
| Kapatınca sayfanın yeniden kaydırılabilmesi, 280 ms çıkış dahil | 32-83 ms | 330-382 ms |

Radix'te kalan üç test son satırdandır: Dialog, Select ve DropdownMenu kapanırken sayfa, çıkış bitene kadar kilitli kalıyor.

## Neden React Aria

- **Görev dosyasının ölçütü bu:** "Odak, klavye ve ekran okuyucu yeniden yazılmaz." React Aria'da 19 bileşenin 18'i hazır. TagInput'ta etiket listesi hazır; ekleme alanı, Geri tuşu ve silme duyurusu bizden. Radix'te beşi yok.
- **Elle yazmak gerçekten hata getirdi.** Leeward'ın mantığıyla yazdığımız Combobox, yeniden açılıp Enter'a basılınca seçimi sessizce değiştiriyordu. Testlerimiz bunu yakalamadı, denetçi buldu. Aynı hata Leeward'da da var; onun Combobox'ında bulunan beşinci hata bu.
- **Bakacağımız kod daha az:** 405 satıra karşı 716.
- **Bedeli taşınabilir.** Soru ekranında 7 KB, çocuğa giden bütün bileşenlerde 21 KB. Tek bir Tofy hareketi 23-241 KB.

## Karşı görüş

- **Kazancın çoğu yetişkinin gördüğü beş bileşende, bedelini ise çocuğun ekranı da ödüyor.** En güçlü itiraz bu. Çocukta kalan kazanç küçük: Dialog ve Select kapanınca sayfa 0,3 saniye erken kayıyor.
- Eklerimizden sonra ölçülen erişilebilirlik iki yolda eşit. Kalan fark, elle yazılan beş bileşenin gerçek ekran okuyucudaki riskidir. Onu ölçemedik.
- Yavaşlatılmış işlemcide 100 seçenekli liste Radix'te 77 ms'de, React Aria'da 124 ms'de açılıyor. Pencerede fark küçük: 11 ve 14 ms.
- Radix'in prop adları bizimkine daha yakın.
- React Aria'nın tabakası (Sheet) yavaş sürüklenince kapanmıyordu. Bunu bir ekle çözdük; gerçek telefonda denenmedi. Radix'te tutamağın tamamını zaten biz yazıyoruz.
- İki yolun ekleri de iç işaretlere ya da kararsız parçalara dayanıyor. React Aria'da bunlar `aria-hidden` işareti, `UNSTABLE_` ön ekli Toast ve `UNSAFE_` ön ekli kaptır. Sürüm sabitlenir, testler korur.

## Bütçe

| Ölçü | Görev dosyası | Bugün | Öneri |
|---|---|---|---|
| Yalnızca Button | 6 KB | 0,2 KB, örnek sayfadaki yalın hâli | 6 KB |
| Çocuğun soru ekranının tamamı | Yok | Tahmin 48 KB, en çok 50 | 55 KB |
| Kütüphanenin tamamı | 110 KB | Tahmin 164 KB, en çok 175 | 180 KB |
| Bütün bileşenlerin stilleri (CSS) | Yok | Tahmin 17 KB | 20 KB |

- **İlk üç satır yalnızca JavaScript'i sayar.** Stiller ve token CSS'i (15 KB) ayrı sınırdadır. Üç sınırın toplamı 215 KB'tır.
- **Ölçü gzip'tir:** düzey 9, esbuild ile küçültülmüş, React hariç. Görev dosyasının denetlenebilen boyutları da gzip çıkıyor. brotli bu sayılardan yüzde 11-17 küçüktür.
- **Tofy'nin oynatıcısı bu sayıların dışındadır** ve Tofy ekrana gelince yüklenir. `lottie-web` hafif sürümü 46 KB, markanın `tofy.js` dosyası 20 KB. `lottie-web` seçildi ([0013](0013-tofy-oynatici.md)). Radix seçilse de bu yük aynıdır.

### İlk ölçüm: 24 Aralık 2026

Sayılar derlenmiş paketten geliyor, betik `packages/react/build/size.ts`. Her bileşenin boyu `docs/boyutlar.json` içinde.

| Ölçü | Eski sınır | Ölçüm | Yeni sınır |
|---|---|---|---|
| Yalnızca Button | 6 KB | 4,3 KB | 6 KB |
| Çocuğun soru ekranının tamamı | 55 KB | 25,5 KB | 55 KB |
| Kütüphanenin tamamı | 180 KB | 186,5 KB | 190 KB |
| Bütün bileşenlerin stilleri | 20 KB | 33,8 KB | Token'larla birlikte 48 KB |

- **Çocuğun ekranı tahminin yarısı kadar.** Tahmin 48 KB'tı. Her bileşen yalnızca kendi metnini ve kendi çizimini getiriyor.
- **Kütüphanenin tamamı tahmini 11,5 KB aştı.** 115 yerine 120 bileşen var ve iki dilin metni içinde. Hiçbir uygulama bu dosyanın tamamını indirmez, kullanılmayan bileşen pakete girmez.
- **Stil tahmini yanlıştı.** 30 bileşenin örneğinden büyütülmüştü. Yüksek kontrast, zorunlu renk ve kap kırılımları hesaba katılmamıştı. Dosya bir kez iner ve önbellekte kalır.

### İkinci ölçüm: 24 Aralık 2026, bağımsız denetimden sonra

| Ölçü | Sınır | Ölçüm | Yeni sınır |
|---|---|---|---|
| Çocuğun soru ekranının tamamı | 55 KB | 27,7 KB | 55 KB |
| Kütüphanenin tamamı | 190 KB | 190,8 KB, elemeden sonra 189,5 KB | **190 KB'ta dondu** |
| Bütün bileşenlerin stilleri, tokenlar dahil | 48 KB | 48,7 KB | 50 KB |

- **Kütüphane sınırı bir daha yükselmez.** Aşınca paketten bir şey çıkar. (Son tur yeni bileşen isteyince bu satırın yerini [0018](0018-boyut-butcesi.md) aldı: donan, bileşen başına paydır.) Bu kez geliştirici uyarıları çıktı: uygulamanın ürün derlemesi uyarıyı da metnini de eler (`scripts/lib/dev-only.ts`).
- **Stillerin sınırını görev dosyası değil bu karar koymuştu.** Denetimin istediği düzeltmeler 3 KB ekledi: dar telefonda yüzde 200 yazı, yatay telefon, gece tonları, yüksek kontrast. Ölü kural ve ölü değişken arandı, bulunan 12 token silindi. Kalanı işin kendisi.

## Bizim ekleyeceklerimiz

| Bileşen | Eksik | Ne yapıyoruz |
|---|---|---|
| Dialog, Sheet, Popover, DropdownMenu | Yerel butonla açılmıyorlar | Buton, kütüphanenin `Pressable` parçasıyla sarılır (+0,2 KB) |
| Açılan her katman | Gövdeye çizilince temasını ve kitlesini yitirir | Tetikleyicinin üç modu katmana taşınır ([0003](0003-token-mimarisi.md)) |
| Select | İngilizce arayüzde "ışık" Sivas'a gidiyor | `core` içinde ortak Türkçe arama; ölçümde bütün denemeler doğru çıktı |
| Combobox | Hazır süzgeç "isik", "sisli" gibi yazışları bulmuyor | Aynı ortak arama |
| Sheet | Yavaş sürükleyince ancak ekranın yarısını geçince kapanıyor; kısa tabakada bu hiç olmuyor | Tabakanın üçte biri inmişse parmak kalkınca kapanır |
| TagInput | Yalnızca etiket listesi hazır | Ekleme alanı, boş alanda Geri tuşu ve silme duyurusu bizden |
| Combobox | Açıkken arka planda odaklanılabilen öğe kalıyor, dışına dokunuş alttaki butona geçiyor | Arka plan `inert` olur, ikisi birden çözülür |
| Slider, RangeSlider | Üstünden dikey kaydırınca değer değişiyor | `touch-action: pan-y`, değer geri alınır |
| Tooltip | Dokununca açılmıyor | Dokunuşla aç ve kapat |
| Toast | Parmak üstündeyken kapanıyor, parça `UNSTABLE_` ön ekli | Süre parmak kalkana kadar durur; parça değişirse yerine kendi canlı bölgemiz geçer |
| ContextMenu | Uzun basış denenemedi | Aynı eylemler zaten görünen menü butonunda |
| Toolbar | Açık-kapalı buton grubu bir axe ihlali veriyor | Butonlar yerel, gezinme kütüphaneden |
| Hepsi | Hazır Türkçe metin hatalı: "5 seçenekler kullanılabilir." | Metin bizim sözlüğümüzden gelir ([0009](0009-dil.md)) |
| Hepsi | 34 dilin metnini taşıyor: +30 KB | Yalnızca Türkçe ve İngilizce kalır. React Aria'nın kodu web paketinin içine derlenir ve süzgeç orada çalışır; uygulama bir şey kurmaz |

## Kararı ne değiştirir

- **Gerçek cihaz denemesi açık duruyor.** Dialog, Sheet, Select, Popover ve TimePicker, iPhone'da VoiceOver ve Android'de TalkBack ile denenmeli. Bunun için bir iPhone ve bir Android telefon gerekir; bu ortamda yoktu.
- **React Aria orada sorun çıkarırsa karar yeniden açılır.** Prop tipleri `core` içinde durduğu için uygulamanın kodu değişmez.
- **Geçiş parça parça yapılabilir.** İçteki katman pencerenin içindeki kaba çizilince iki kütüphane iç içe çalıştı: 6 davranıştan bir yönde 5'i, öbür yönde 6'sı. Kap verilmeyince 2'si ve 1'i çalışıyordu. Kalan sorun Escape'tir: liste ile pencereyi birlikte kapatıyor.
- **Geçiş dışında tek kütüphane kullanılır.** İkisini birden taşımak boyutu büyütür.

## Ölçülmeyen

- Safari, Firefox, gerçek telefon ve gerçek ekran okuyucu.
- `cmdk` ve `react-day-picker` yolunun davranışı.
- Yerel `dialog` öğesi ve `popover` özniteliği.
- Collapsible. Accordion ile aynı parçayı kullanacağı için ayrıca ölçülmedi.
- Combobox'ın telefonda açılma süresi. React Aria ekran klavyesini en çok 600 ms bekliyor; bu tarayıcıda klavye hiç açılmadığı için hep o kadar sürdü.

## Denetim

- Testler, dört yol ve tahminin hesabı depoda: `docs/olcumler/davranis-katmani`. Yukarıdaki boyut, davranış ve hız ölçümleri oradaki `sonuc-*.json` dosyalarındandır.
- Aynı davranışlar bileşenlerin kendi testlerinde de sınanır, üç tarayıcıda. Dışına dokunma testi, alttaki butona basılırsa kalır.
- `pnpm verify` dört bütçeyi de ölçer, aşan derlemeyi durdurur. Boyut, paketin kurulduğu boş projede de ölçülür; dil süzgeci çalışmazsa orada görünür.
