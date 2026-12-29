# TofyGo Design System

TofyGo, 8 yaş ve üstü çocuklar için ücretsiz bir İngilizce uygulaması. Bu depo onun tasarım sistemi: tek token kaynağı, React ve React Native için aynı ad ve prop'larla iki kütüphane, tek Storybook, Tofy'nin hareketleri.

Bu dosya özettir. Kuralların tamamı `docs/BRIEF.md` içindedir; ikisi çelişirse `docs/BRIEF.md` geçerlidir. `docs/decisions/` içindeki daha yeni bir karar, ilgili satırın yerine geçer.

## Her oturumun başında

1. `docs/BRIEF.md` dosyasının tamamını oku.
2. `docs/ilerleme.md` dosyasına bak: biten, sıradaki, bilinen eksik.
3. `docs/decisions/` içindeki kararları oku. Verilmiş bir kararı yeniden tartışma.

Ana dala doğrudan yazılır, belge ve Storybook her gönderimde canlıya çıkar. Takılınca seçimi yap, nedenini `docs/decisions/` içine yaz.

## Kurallar çatışırsa

1. Çocuğun güvenliği ve erişilebilirlik
2. TofyGo marka kuralları
3. İki platformda aynı davranış
4. Performans
5. Görsel gösteriş
6. Leeward ya da Duolingo'da nasıl yapıldığı

Bir kural işi durduruyorsa sessizce dolanma: hangisi olduğunu yaz, seçenek öner.

## Çocuk güvenliği

- Can, kalp, geri sayım, seri kaybı, sıralama ve kıyas yok. Hiçbir kazanım geri alınmaz.
- İlk yanlışta doğru şık açılmaz. Sıra: yeniden dinle, ipucu, cevap.
- Çocuktan ad, okul, adres, telefon ya da fotoğraf istenmez. `FileUpload`, dış bağlantı ve hesap silme yalnızca `adult`.
- Mağaza, dış bağlantı ve ayarlar `ParentGate` arkasında durur.
- Çocuk çıkarken "Emin misin?" diye sorulmaz. Kilit simgesi gösterilmez, eksik kalan "eksik" diye adlandırılmaz.

## Marka

- **Fikir:** Her biçim, hareket ve cümle pati izinden gelir. Dört parmağın sırası değişmez: reading, listening, speaking, writing.
- **Ad:** Uygulama `TofyGo`, ayı `Tofy`, yaş `Ages 8+`. `TOFYGO` ve `TOFY Go!` yazılmaz. TOEFL çocuk ekranında, kod adında ve rotada geçmez.
- **Yüzey:** Gradyan, gölge, parlama, cam efekti, çizimde kontur ve kabarık buton yok. Yükseklik renkle anlatılır.
- **Kırmızı yalnızca yetişkinde:** `danger`, silme ve hata içindir; yanında ikon ve kelime durur ([0014](docs/decisions/0014-kirmizi-danger.md)). Çocuğun yanlış cevabı sarı `not-yet`tir. Reef bir hata rengi değildir.
- **Metin rengi:** Açık zeminde Night Train. Beyaz yalnızca Passport, Night Train ve dolu kırmızı üstünde. Yeşil ve sarı üstüne beyaz yazılmaz.
- **Vurgu:** Ekranda en fazla bir Street Light alanı, tek ana buton ve o da altta.
- **Yazı:** Başlıkta Baloo 2. Soru, buton, öğretilen kelime ve kalan her şeyde Atkinson Hyperlegible Next.
- **Dosyadan gelir:** Logo ve Tofy yeniden çizilmez, rengi ve oranı değişmez. `#CF8B5C` yalnızca Tofy'nindir.
- **Pati dengesi:** Dev iz yalnızca uygulamanın ve kitabın kapağında durur. Başka yerde pati bir iş görür ve ekranda tek işi olur. Kart, liste ve yetişkin ekranı pati taşımaz ([0019](docs/decisions/0019-amblemin-yeri.md)).
- **Tofy büyüktür:** Kalan yeri doldurur ama işi itmez, ayağı kartın ya da çubuğun kenarına basar ([0020](docs/decisions/0020-karakterin-boyu.md)).
- **Tofy nerede durmaz:** Cevap verilmeden önce soru ve şıkların yanında, raporda, hata ve silme uyarısında, hukuk metninde.
- **İkon:** Solar yalnızca Bold, ayrıca TofyGo'nun 19 ikonu. Emoji ikon yerine geçmez.
- Leeward'ın ve Duolingo'nun rengi, fontu, çizimi alınmaz.

## Metin

- Doküman Türkçe, kod ve prop adları İngilizce.
- Cümle başına en fazla: çocuk 8, ebeveyn 18, öğretmen 22 kelime. Çocuk ekranında en fazla bir ünlem.
- Çocuğa "wrong", "lost", "fail", "hurry", "last chance", "miss you", "genius", "perfect" denmez. Yanlış cevabın cümlesi: "Not yet. Listen once more."
- Sahte veri, yorum ve sayı yok. Örnek veri açıkça örnek yazılır.

## Token

- DTCG 2025.10. Katmanlar: marka paketi (`brands/<ad>/`) → ham → anlamsal → bileşen. Ham katmanı yalnızca anlamsal katman okur.
- Kaynakta önek `--ds-`, kapsam `@ds/`. Yayımlanan TofyGo paketinde `--tg-` ve `@tofygo/` olur. `packages/` içinde marka adı geçmez ([0015](docs/decisions/0015-marka-paketi.md)).
- Renk, yazı, boşluk, boyut, köşe, kenarlık, katman sırası, kırılım, opaklık, hareket, ses ve titreşim elle yazılmaz.
- Roller: `primary`, `secondary`, `neutral`, `correct`, `not-yet`, `info`, `accent`, `danger`, `inverse`.
- Modlar: tema × kitle × kontrast. Bileşen kodu hangi modda olduğunu bilmez. En yakın mod kazanır.
- Gölge tokenı açılmaz. Kontrast bir çiftte düşerse derleme durur; marka rengi sessizce değişmez.
- Token ve `core` değişikliği tek elden yürür.

## Bileşen

- Prop tipi `core` içinde bir kez yazılır, iki kütüphane de onu uygular. Platforma özgü prop ayrı ve belgelidir.
- Kontrol yükseklikleri: `xs` 32 (yalnızca `adult`), `sm` 40, `md` 48, `lg` 56, `xl` 64. Aynı boydaki kontroller aynı yüksekliktedir.
- Bileşen ekrana değil kabına uyar: web'de container query, native'de `onLayout`.
- Bitmemiş bileşen dışa aktarılmaz. Boş kabuk yazılmaz.
- React Native Web görünümü native'in kanıtı değildir. Kanıt simülatör ya da cihazdır.

## Hareket

- Ağır kalkar, hızlı basar, iz bırakır. Dört eğri: `lift`, `press`, `settle`, `flow`. `settle` yalnızca konum, dönme ve boyutta.
- Bütçe: basış 100 ms, ekran 280, doğru 900, henüz değil 1500, görev 1900, şehir 2800.
- Dokunuş hareketi yarıda keser. Yalnızca `transform` ve `opacity` canlanır. Native'de JavaScript iş parçacığında hareket yok.
- Azaltılmış harekette son kare 150 ms'de belirir. Titreme, kırmızı parlama ve her doğruda konfeti yok.
- Ekranda aynı anda tek Tofy ve tek hareket.
- Bileşen ses değil an ister: `moment('correct')`. Sesi ve titreşimi `player` verir, üç kanal da kapalı başlar ([0016](docs/decisions/0016-an-ve-oynatici.md)). İngilizce kelime çalarken efekt çalmaz.

## Erişilebilirlik alt sınırı

WCAG 2.2 AA. Ek olarak dokunma 48 × 48 px, hedefler arası 8 px, en küçük yazı 15 px, gövde 18 px, %200 yazıda taşma yok, saniyede üçten fazla parlama yok, her sesin görsel karşılığı var. Renk tek başına anlam taşımaz: ikon, biçim ve kelime de bulunur.

## Çalışma biçimi

- Bir bileşen tek commit: iki platformun kodu, test, hikâye ve belge birlikte.
- Her bileşenden sonra `docs/ilerleme.md`, her hatadan sonra `docs/build-log.md` güncellenir.
- Paket sürümü ezberden yazılmaz. Güncel sürüme ve eş bağımlılık aralığına bakılır, sonra sabitlenir.
- Kalite kapısı tek komuttur: `pnpm verify`. Komutlar `;` ile değil `&&` ile bağlanır.
- Testten geçmek yetmez: ekran görüntüsünü açıp bak (açık, koyu, 390 px, 1280 px).
- Çalıştırmadığın testi geçti diye yazma. Yapamadığını ayrı başlıkta söyle.
- npm'e yayın, başka depoya yazma ve dış servise dosya yükleme yok. Bu depo, GitHub Pages ve GitHub sürümü serbesttir.

Leeward'da yaşanmış ve burada testle yakalanacak hatalar: ölçülerin iki kez dönüştürülmesi, referanssız geçen görsel test, birbirini ezen aynı adlı token grupları, iç içe temada dıştakinin kazanması, eski derlemeyi sunan port, 360 px'te taşma yaratan gizli metin.

## Kaynaklar

- **Marka:** `goal-testing-development/tofygo-branding-website`, dal `ogretim-cizimi`. Yalnızca okunur. Başlangıç: `site/ai/tr/tofygo-tasarim-sistemi-tr.md`, değerler: `site/kit/degerler/TofyGo-degerler.json`.
- **Mimari örnek:** `kscarfi/leeward-design-system`. Yapısı alınır, görünümü alınmaz.
