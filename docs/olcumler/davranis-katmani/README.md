# Davranış katmanı ölçümü

`radix-ui` ile `react-aria-components` aynı 30 bileşende karşılaştırılır: boyut, davranış, erişilebilirlik ve hız.
Bu klasör ürün kodu değildir. Örnek metin ve veriler gerçek değildir.

## Çalıştırma

Node 22 gerekir. Playwright makinede genel kurulu olmalıdır, `package.json` içinde yoktur. Ölçümde 1.63.0 ve Chromium 159 kullanıldı.

```sh
npm ci
export NODE_PATH=$(npm root -g)   # betikler Playwright'ı buradan bulur
npm run boyut      # yaklaşık 40 saniye, sonuc-boyut.json
npm run davranis   # yaklaşık 115 saniye, sonuc-davranis.json
npm run hiz        # yaklaşık 50 saniye, sonuc-hiz.json
npm run ek         # yaklaşık 60 saniye, sonuc-ek.json
npm run denetim    # yaklaşık 160 saniye, sonuc-denetim.json
npm run olc        # beşini sırayla çalıştırır
```

Süreler 4 çekirdekli bir makinede, başka işler çalışırken ölçüldü.

Tek bir testi denemek için adından bir parça yaz. Bu durumda sonuç dosyası değişmez:

```sh
node olc-davranis.mjs "Dialog"
```

Hız ölçümünü başka iş çalışmazken yap. Davranış testlerinde yük artınca hareket testleri ikinci denemede geçebilir, çıktı bunu yazar.

## Kümeler

| Küme | Ne |
| --- | --- |
| `radix` | Radix'in kendi hâli. Vermediği bileşenler Leeward kalıbında elle yazıldı. |
| `aria` | React Aria'nın kendi hâli. PinInput elle yazıldı. |
| `karma-radix` | Bileşen matrisindeki dağılım: basit kontroller yerel HTML, kalanı Radix. `src/radix-duzeltme` eklidir. |
| `karma-aria` | Aynı dağılım, kalanı React Aria. `src/karma-aria` eklidir. |
| `karma-aria-el` | `karma-aria`, ama Radix'te bulunmayan beş bileşen burada da elle yazılır. |

Beş küme aynı prop sözleşmesini uygular ve aynı örnek sayfayı (`src/demo/demolar.jsx`) kullanır.

## Klasörler

- `src/radix`, `src/aria`: kütüphane başına bir dosya, bileşen başına bir dosya.
- `src/yerel`: yalnızca HTML öğeleriyle yazılanlar.
- `src/el-yazimi`: kütüphanenin vermediği bileşenler.
- `src/radix-duzeltme`, `src/karma-aria`: kütüphanenin eksiğini kapatan ekler.
- `src/aria-el-yazimi`: elle yazılan beş bileşenin React Aria katmanı üstündeki hâli.
- `src/ortak`: iki yolun da kullandığı işlevler. Türkçe arama, dokunma ve dışına dokunma ekleri buradadır.
- `src/paket`: `cmdk` ve `react-day-picker` ile yazılanlar, yalnızca boyut için.
- `testler`: davranış testleri ve parmak, klavye, erişilebilirlik ağacı yardımcıları.

`denetim.mjs`, ölçümü bağımsız inceleyen ajanların bulduğu açıkları beş kümede yeniden koşturur: açık katmanın dışına dokunma, Combobox'ı yeniden açıp Enter'a basma, kapanıştan sonra kaydırma ve iki kütüphanenin iç içe kullanımı.

## Dört yol

`olc-boyut.mjs`, bileşen matrisindeki dağılımla dört yolu tartar: `matris_aria`, `matris_aria-el`, `matris_radix-paket`, `matris_radix`. Hangi bileşenin nereden geldiği tek yerde, `ortak-derleme.mjs` içindeki `matris` işlevinde yazılıdır. `esit25_*` satırları beş bileşen çıkınca kalan eşit iştir.

## Sonuçları okurken

- 1 KB = 1024 bayt. `gzip` düzeyi 9, `brotli` düzeyi 11. `react` ve `react-dom` boyuta girmez.
- Toplamlar tek pakette ölçülür. Bileşenler ortak kodu paylaşır, tek tek boyutlar toplanmaz.
- Davranışta `null` değeri bilgi demektir: geçti ya da kaldı denmez.
- Karardaki "60 testin 57'si" gibi sayılar, yalnızca iki sütunda da geçti ya da kaldı denen testleri sayar. Kendi hâlinde `radix` ile `aria`, eklerle `karma-radix` ile `karma-aria` karşılaştırılır. Dosyadaki bütün satırları saymak başka sayı verir.
- `axe` sonucunda `wcag: true` olanlar WCAG ihlalidir. Kalanı öneridir ve örnek sayfanın düzeninden gelir.
- Hızda ortanca ve çeyrekler yazılır. Çeyrekler örtüşüyorsa sonuç berabere sayılır.
- `tahmin` bir ölçüm değildir. Ölçülen bileşenlere, kalan bileşen sayısı × Leeward ortalaması, ürün kodunun fazlası ve ikonlar eklenir. Kolay ve zor bileşen ortalaması aralığı verir. Yalnızca JavaScript'i sayar; bileşen stilleri `bilesenStilleri` satırında ayrı durur.
- Leeward'ın `packages/react/src` klasörü `LEEWARD_SRC` değişkeniyle verilir. Bulunamazsa sonuç dosyasındaki önceki ortalama kullanılır. O depo yalnızca okunur.
- Süre ölçümleri Escape'e basınca başlar; 280 ms'lik çıkış hareketi sürenin içindedir.

## Bilinen sınırlar

- Safari, Firefox, gerçek telefon ve gerçek ekran okuyucu yoktur. Ekran okuyucu yerine Chromium'un erişilebilirlik ağacı okunur.
- Tarayıcıda ekran klavyesi açılmaz. React Aria `Combobox` listesi bu yüzden 600 ms bekler.
- Uzun basışta `contextmenu` olayı elle gönderilir.
- Vite'ın kütüphane kipi boşlukları atmaz. Bu yüzden `ikinciDerleyici` sayıları olduğundan yüzde 7-8 büyüktür; yalnızca sıralamaya bakılır.
- React Aria'nın resmî dil süzgeci `esbuild` ile çalışmadı. `esbuild` için `ortak-derleme.mjs` içindeki süzgeç, Vite için resmî eklenti kullanılır.
