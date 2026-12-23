# 0004. Web davranış katmanı

**Durum:** Öneri, DUR 1 onayı bekliyor · 23 Aralık 2026

## Sorun

Dialog, Select ve Calendar gibi bileşenler odak, klavye, dokunma ve ekran okuyucu davranışı ister. Görev dosyası bunların yeniden yazılmamasını, Radix ile React Aria'dan birinin ölçerek seçilmesini istiyor.

## Karar

1. **Yerel HTML yetiyorsa kütüphane kullanılmaz.** Button, TextField, Checkbox, RadioGroup, Switch, SegmentedControl, NumberInput, PinInput, FileUpload ve Table böyle yazılır.
2. **Kalan 19 web bileşeni React Aria üstüne kurulur** (`react-aria-components`). [Matriste](../bilesen-matrisi.md) "Davranış katmanı" diye geçerler.
3. **Boyut bütçesi büyür.** Bütün kütüphane için sınır 110 KB'tan 150 KB'a çıkar. Görev dosyası bütçenin ilk ölçümden sonra gerekçesiyle değişmesine izin veriyor.
4. **İki kütüphane birlikte kullanılmaz.** Birinin listesi ötekinin penceresi içinde bozuluyor.

**110 KB kalsın dersen Radix kurulur.** O zaman Calendar, DatePicker, TimePicker, Combobox ve TagInput'un klavye ve ekran okuyucu davranışını biz yazarız.

Bu seçim Faz 1'i durdurmaz: Faz 1'deki 13 bileşenin hiçbiri bu katmanı kullanmıyor.

## Ölçüm

Aynı 30 bileşen, aynı prop'lar, aynı örnek sayfa, aynı testler. `react-aria-components` 1.23.0, `radix-ui` 1.9.1, Chromium 159. Basit denetimler iki yolda da yerel HTML.

| Boyut, brotli, React hariç | React Aria | Radix |
|---|---|---|
| Çocuğun soru ekranı (Button, IconButton, RadioGroup, Popover, Dialog) | 29,6 KB | 26,6 KB |
| Çocuk ekranlarında geçen 18 bileşen | 66,7 KB | 48,8 KB |
| İkisinin de verdiği 25 bileşen | 71,0 KB | 54,1 KB |
| 30 bileşenin hepsi; beşi Radix'te elle yazıldı | 103,9 KB | 56,8 KB |
| Bütün kütüphane, **tahmin** | 138 KB | 91 KB |

gzip ile 30 bileşen 125,7 ve 66,3 KB. Tahmin, kalan 81 bileşen ile bileşenlerin içindeki ikonlar için Leeward'ın kendi kodunu örnek alır.

| Davranış | React Aria | Radix |
|---|---|---|
| Kendi hâliyle geçen test | 59 testin 54'ü | 59 testin 41'i |
| Bizim eklerimizle geçen test | 60 testin 60'ı | 60 testin 57'si |
| Eklerle bile, açık katmanın dışına dokununca alttaki butona da basılıyor | 5 katmanın hiçbirinde | 5 katmanın 5'inde |
| Kapanırken yeniden dokunmak | Yeniden açılıyor | Açılmıyor, ek gerekiyor |
| Kapandıktan sonra sayfanın yeniden kayması (280 ms'lik çıkışla) | 31-82 ms | 331-399 ms |
| Türkçe klavye ve arayüzle yazarak seçmek | 11 denemenin 11'i | 11 denemenin 5'i |
| axe ile WCAG ihlali olan bileşen, eklerden önce | 2 | 3 |
| Bizim yazacağımız satır, ölçümdeki hâliyle | 165 | 563 |

## Neden React Aria

- **Görev dosyasının ölçütü bu:** "Odak, klavye ve ekran okuyucu yeniden yazılmaz." Radix'te beş yetişkin bileşeni yok. Ölçüm için yazdığımız Combobox'ta sessiz bir hata çıktı: yeniden açıp Enter'a basınca seçim değişiyor. Leeward'ınkinde de dört hata bulunmuştu.
- **Öncelik sırası bunu söylüyor.** Çocuğun güvenliği ve erişilebilirlik birinci, performans dördüncü sırada.
- **Yanlış dokunuşu önlüyor.** Soru ekranında açık bir katmanı kapatan dokunuş alttaki şıkkı seçmemeli.
- **"Dokunuş hareketi yarıda keser" kuralı onda hazır.** Radix'te Dialog, Sheet, Select ve DropdownMenu için ayrı kod gerekiyor.
- **Çocuk ekranında bedeli küçük.** Soru ekranında fark 3 KB.

## Karşı görüş

Bu dengeli bir seçim. Ölçümü yapan ajan da, onu denetleyen ikinci ajan da 110 KB'ı esas alıp Radix dedi. Haklı oldukları yerler:

- Radix'in açıkları kendi kodumuzla kapanıyor; dışına dokunma açığı da. Geriye yalnızca kapanıştan sonraki kaydırma gecikmesi kalıyor.
- Eşit işte Radix 17 KB küçük. Uzun listeyi açmada da daha hızlı.
- Prop adları bizimkine daha yakın.

Yine de Radix'in ekleri `data-aria-hidden` gibi iç işaretlere dayanıyor. Bir güncelleme bunları sessizce bozabilir. React Aria'nın ekleri açık API'yi kullanıyor.

Arada bir yol daha var: React Aria alınır, eksik beş bileşen yine elle yazılır. Tahmin 108 KB. Sınırda kalıyor ve "yeniden yazılmaz" kuralını deliyor; önermiyorum.

## Bütçe

| Ölçü | Görev dosyası | Öneri |
|---|---|---|
| Yalnızca Button | 6 KB | 6 KB |
| Çocuğun soru ekranı | - | 45 KB |
| Kütüphanenin tamamı | 110 KB | 150 KB |

- Ölçü: esbuild ile küçültülmüş, brotli 11, React hariç. Görev dosyası sıkıştırma türünü yazmıyor; brotli, tarayıcıların aldığı biçim olduğu için seçildi.
- **Tofy'nin oynatıcısı bu sayıların dışındadır** ve Tofy ekrana gelince yüklenir. `lottie-web` hafif sürümü 39 KB, markanın `tofy.js` dosyası 18 KB. Hangisi olacağı Faz 2'de ölçülür. Radix seçilse de bu yük aynıdır.

## Bizim ekleyeceklerimiz

| Bileşen | Eksik | Karşılığı |
|---|---|---|
| Select | İngilizce arayüzde "ışık" Sivas'a gidiyor | `core` içinde ortak Türkçe arama; ölçümde bütün denemeler doğru çıktı |
| Combobox | Hazır süzgeç "isik", "sisli" gibi yazışları bulmuyor | Aynı ortak arama |
| Combobox | Açıkken arka planda odaklanılabilen öğe kalıyor | Arka plan `inert` olur |
| Slider, RangeSlider | Üstünden dikey kaydırınca değer değişiyor | `touch-action: pan-y`, değer geri alınır |
| Tooltip | Dokununca açılmıyor | Dokunuşla aç ve kapat |
| Toast | Parmak üstündeyken kapanıyor, parça `UNSTABLE_` ön ekli | Süre parmak kalkana kadar durur; parça değişirse yerine kendi canlı bölgemiz geçer |
| ContextMenu | Uzun basış denenemedi | Aynı eylemler zaten görünen menü butonunda |
| Toolbar | Açık-kapalı buton grubu bir axe ihlali veriyor | Butonlar yerel, gezinme kütüphaneden |
| Hepsi | Hazır Türkçe metin hatalı: "5 seçenekler kullanılabilir." | Metin bizim sözlüğümüzden gelir ([0009](0009-dil.md)) |
| Hepsi | 34 dilin metnini taşıyor: +20 KB | Yalnızca Türkçe ve İngilizce kalır; süzgeç bizim derlememizde kurulur |

## Kararı ne değiştirir

- **Faz 3 başlarken gerçek cihaz denemesi yapılır.** Dialog, Select, Popover ve TimePicker, iPhone'da VoiceOver ve Android'de TalkBack ile denenir. React Aria orada sorun çıkarırsa karar yeniden açılır.
- **Dönüş toptan olur.** Prop tipleri `core` içinde durduğu için uygulamanın kodu değişmez. Ama iki kütüphane iç içe çalışmadığından bileşenler tek tek geçirilemez: 6 davranıştan bir yönde 2'si, öbür yönde 1'i geçti. Bu yüzden deneme, bileşenler yazılmadan önce yapılır.

## Ölçülmeyen

- Safari, Firefox, gerçek telefon ve gerçek ekran okuyucu.
- Yerel `dialog` öğesi ve `popover` özniteliği.
- Combobox'ın telefonda açılma süresi. React Aria ekran klavyesini en çok 600 ms bekliyor; bu tarayıcıda klavye hiç açılmadığı için hep o kadar sürdü.

## Denetim

- Testler depoda: `docs/olcumler/davranis-katmani`. Ölçüm temiz bir kopyada yeniden koştu; boyutlar ve test sonuçları aynı çıktı.
- İkinci ajanın koşusunda React Aria'nın bir testi makine yükü altında kaldı, tek başına üç koşuda da geçti.
- Faz 3'te bu testler gerçek bileşenlere taşınır. Dışına dokunma testi, alttaki butona basılırsa kalır.
- Her katman çizileceği kabı prop olarak alır.
- `pnpm verify` üç bütçeyi de ölçer, aşan derlemeyi durdurur.
