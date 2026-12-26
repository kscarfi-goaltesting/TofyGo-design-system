# Yeni örnek ekran: iş tanımı

Önce `/tmp/claude-0/s/845220281294/scratchpad/brief/ortak-ekran.md` dosyasını, sonra `docs/SON-TUR.md` §4, §5, §7'yi oku. Ardından var olan üç ekranı baştan sona oku: `apps/docs/src/screens/{Question,TeacherPanel,ClassForm}/` (`.tsx`, `.stories.tsx`, `.doc.ts`). Yeni ekran onlarla aynı düzende, aynı kısalıkta ve aynı titizlikte olur.

## Neden
Her bileşen sayfasında "kullanıldığı gerçek ekran" istenir. 75 bileşen bugün hiçbir örnek ekranda yok; sayfası bunu söylüyor. Üç yeni ekran onları gerçek yerlerinde gösterir. **Ekran bir vitrin değildir:** her parça orada bir iş görür. Listendeki bir bileşen ekranda doğal durmuyorsa koyma, raporunda nedenini yaz.

## Kurallar
- Tek dosya iki platformda çalışır: `import { … } from '@ds/ui'`. Yalnız native'de olan parça (`SwipeActions`, `PullToRefresh`, `KeyboardAwareForm`) için var olan ekranların ve hikâyelerin yaptığını izle; web'de aynı iş görünür bir butonla da yapılır.
- Kod, geliştiricinin kopyalayacağı örnektir: kısa, düz, hazır kancalarla (`useMemoryGame`, `useSelection`, `useForm`, `useFileUpload`, `usePagination` …). Geçici çözüm, `style`, ham ölçü, ham renk yok. Bir bileşen yetmiyorsa bileşeni değiştirme, raporuna yaz.
- Örnek veri açıkça örnektir ve hikâyenin `args`'ında durur; adlar var olan ekranlardakilerdir (Deniz, Ada, Can, Elif). Uydurma başarı sayısı, sahte yorum yok. Çocuk ekranının sözleri İngilizce ve A1 düzeyindedir; TOEFL sözü geçmez; can, geri sayım, sıralama, kilit, "Emin misin?" yok; kişisel bilgi istenmez. Çocuğun yanlışı sarı `not-yet`; kırmızı yalnız yetişkinde ve ikon + kelimeyle.
- Ekranda tek ana buton (altta), en çok bir vurgu alanı. Başlık sırası doğru (`h1` bir kez). Dokunma alanı en az 48 px, aralık en az 8.
- Ekranın düzeni `useAtLeast` ile menünün ve geçişin dışında, ekranın kökünde seçilir.
- Hikâye: `id: 'ekranlar-<ad>'`, `title: 'Ekranlar/<Ad>'`, `parameters: { bleed: true, audience: 'child'|'adult' (çocuksa yazma), screen: '<Bileşen>' }`. Boş, yüklenen, bağlantısız ya da ilk kez açılan hâl ayrı hikâyedir ve üstünde tek satır Türkçe açıklama durur. Hikâye adı `Default` ile başlar.
- `.doc.ts`: `ScreenDoc`; `summary` tek cümle; `tryIt` 4-6 adım, gerçekten çalışan adımlar; `why` 5-7 karar, her biri bir konu ve en çok iki kısa cümle. Yetişkin cümlesi en çok 22 kelime, uzun çizgi yok, "sen/siz" karışmaz (belge "siz" der).
- Bileşen ilk karede görünmüyorsa `apps/docs/src/doc/screen-ways.ts`'e **eklenmesi gereken satırı** raporunda ver (o dosyaya yazma): `{ screen, press: [buton yazıları sırayla], when: 'Ne zaman görünür?' }`. Yolu kendin tarayıcıda deneyip doğrula.
- `scripts/acceptance.ts` içindeki `flows` tablosuna eklenecek akışı raporunda kod olarak ver (o dosyaya yazma). Akış iki platformda koşar; var olan `ogretmen-paneli` ve `sinif-formu` akışlarını örnek al. Kendi karalama betiğinle iki önizlemede koşup geçtiğini gör (betik karalama klasöründe durur).
- Başka hiçbir dosyaya yazma. Bileşende kusur görürsen düzeltme; adımlarıyla raporla.

## Bakılacaklar
`DS_ROOT=<ağacın> node /tmp/claude-0/s/845220281294/scratchpad/ile.mjs --web --native -- bash -c '… {web} … {native} …'` ağacındaki kodu derler ve yalnız komut sürerken sunar (~1 dk; `DS_ROOT` verilmezse ana ağaç derlenir, senin ekranın orada yoktur). Kendi önizleme sunucunu açık bırakma, `npx storybook dev` başlatma. Bir derlemeyi birkaç iş için kullan (derleme 1-2 dk).
Her sayfası ve her hâli için: web ve native; açık ve koyu; 375×667, 390×844, 768, 1280; %200 yazı (`&globals=text:200`) 390'da; Kerte ve Pırpır markası (`--marka kerte`, `--marka pirpir`) 390 ve 1280'de. Birden çok bakışı tek föyde topla: `node /tmp/claude-0/s/845220281294/scratchpad/bak.mjs çıktı.png light,dark 390 6 0.6 --base {web} --h 844 hikâye…` (`--native` ile `--base {native}`; `--click seçici` bir kez basar). Görüntüyü Read ile AÇ ve ödül jürisi gibi bak: hizalar, ritim, boşluk, denge, tek bakışta ne yapılacağı. Sonra `node scripts/audit.ts --base <web|native önizleme> [--native] --every-mode ekranlar-<ad>--default …` sıfır sorun vermeli.
Bir hareket, ses ya da odak sırası varsa onu da dene: klavyeyle baştan sona geçilir; pencere kapanınca odak yerine döner.
Lint ve tip: `npx eslint apps/docs/src/screens/<Ad>`, `npx tsc -p apps/docs --noEmit`, `npx tsc -p apps/docs-native --noEmit`.

## Rapor (şema ile)
Hangi bileşen nerede duruyor (bileşen → sayfa/yol), konmayanlar ve neden, `ways` satırları, `flows` kodu, baktığın görüntülerin yolu, koştuğun komutlar ve sonuçları, denemediklerin, bileşenlerde gördüğün kusurlar, istekler.
