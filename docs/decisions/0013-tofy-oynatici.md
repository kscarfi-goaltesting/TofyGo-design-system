# 0013. Tofy'yi ne oynatır, dosyaları nasıl küçüldü

**Durum:** Onaylandı, kararı kullanıcı bana bıraktı · 24 Aralık 2026

## Sorun

Tofy'nin 16 hareketi markada Lottie dosyası olarak duruyor. Toplamı sıkıştırılmış 1625 KB, en büyüğü 241 KB. Görev dosyası hareket başına 100 KB altı istiyor.

Üç oynatma yolu var. 0011 bunların ölçülmesini istemişti:

| Yol | Ne iner | Nasıl çizer |
|---|---|---|
| Lottie | Oynatıcı 45 KB, sonra her hareket için 6-53 KB | SVG |
| Markanın iskelet kodu | 15 KB; 16 hareketin hepsi içinde | Canvas |
| Canlı SVG | Oynatıcı yok, her hareket 13-97 KB | SVG, tarayıcının kendi hareketi |

## Karar

**Bileşenler iki platformda da Lottie oynatır.** Web'de `lottie-web`'in hafif sürümü, native'de `lottie-react-native`.

1. **Tek kaynak.** Aynı çizim, aynı süre, aynı kare iki platformda da çıkar. İskelet kodu yalnızca Canvas'ta çalışır; React Native için ikinci bir çizici yazmak gerekirdi.
2. **Daha akıcı.** Dört kat yavaşlatılmış işlemcide, altı karşılaştırmanın beşinde Lottie iskeletten daha çok kare çizdi. Tek istisna `jump`'ın ikinci turu.
3. **Çocuk beklemez.** İlk anda duran kare görünür (3-5 KB). Hareket gelince onun yerini alır.

**Kaybettiğimiz:** Yavaş ağda hareketin başlaması iskelete göre 0,5-0,7 saniye geç kalır. Bu yüzden duran kare ilk çizimdedir ve sıradaki hareket önceden indirilebilir.

**Canlı SVG dosyaları da paketle gelir.** Kod çalışmayan yerde kullanılır: e-posta, belge, tanıtım sayfası. Uygulamada kullanılmaz; büyük hareketlerde en çok kareyi o kaçırdı.

## Ölçüm

280 px Tofy, 390 × 844 pencere, işlemci dört kat yavaş. Her sayı yedi denemenin ortancasıdır. İki tur ayrı ayrı yazıldı, çünkü bilgisayar ikinci turda başka işler de yapıyordu.

| Hareket | Yol | İlk kare | Saniyede kare | JavaScript belleği |
|---|---|---|---|---|
| `correct` | Lottie | 227 / 366 ms | 60 / 48 | 3,1 MB |
| | İskelet | 173 / 246 ms | 54 / 33 | 1,5 MB |
| | Canlı SVG | 87 / 132 ms | 60 / 54 | 0,4 MB |
| `stamp` | Lottie | 285 / 512 ms | 51 / 41 | 4,1 MB |
| | İskelet | 374 / 232 ms | 44 / 33 | 1,4 MB |
| | Canlı SVG | 179 / 310 ms | 40 / 24 | 0,4 MB |
| `jump` | Lottie | 326 / 411 ms | 50 / 39 | 4,3 MB |
| | İskelet | 337 / 229 ms | 40 / 48 | 1,6 MB |
| | Canlı SVG | 209 / 263 ms | 32 / 35 | 0,4 MB |

Yavaş ağda (1,6 Mbit/sn, 150 ms gecikme) ilk kare: Lottie 0,9-1,3 sn, iskelet 0,4-0,6 sn, canlı SVG 0,5-0,9 sn.

**Bu ölçümün sınırı:** Ölçülen bilgisayarda ekran kartı yok, her piksel işlemciyle çiziliyor. Gerçek telefonda sayılar daha iyi olur, ama yolların sırası değişebilir. Orta seviye bir Android telefonda elle denenmesi raporda ayrı bir maddedir.

## Dosyalar nasıl küçüldü

Marka dosyaları her karede her noktayı yazıyor. `brands/tofygo/tools/motion` aynı hareketi markanın iskelet kodundan yeniden üretir. Yalnızca gereken anahtar kareleri bırakır ve aradaki hareketi tek eğriyle anlatır.

| | Marka | Bizim |
|---|---|---|
| 16 hareketin toplamı | 1625 KB | 408 KB |
| En büyük dosya (`jump`) | 241 KB | 53 KB |
| En küçük dosya (`rest`) | 23 KB | 6 KB |

**Çizim aynı mı?** Üretilen her dosya, markanın iskelet kodunun çizdiği kareyle piksel piksel karşılaştırılır. Kısa denetim her testte seçilmiş karelere bakar. Uzun denetim her karenin dört anına bakar: `pnpm --filter @brand/tofygo-tools compare:motion`.

24 Aralık 2026 denetimi (512 × 512 piksel, kenar yumuşatması sayılmadan):

| Ne | Bakılan an | Farklı piksel, ortalama | En çok |
|---|---|---|---|
| Tofy'nin 16 hareketi | 8.496 | hareket başına 3 ile 13 | 226 |
| Üç pati hareketi | 1.128 | 0,1'in altında | 2 |

Karede 262.144 piksel var. 80 pikseli aşan yalnızca iki an çıktı: `stamp` 19,25. karede 226, `found` 4,75. karede 205 piksel. İkisi de iki kare arasındaki ince çizgide kalıyor. İki kareye de gözle bakıldı, fark ayırt edilmiyor.

## Kurallar

- Her hareket ayrı parçadır; istenmeden hiçbiri inmez.
- Dosyalarda gradyan, efekt, görsel, ifade ya da kod yoktur. Yalnızca marka renkleri geçer. İkisi de testle denetlenir.
- `#CF8B5C` yalnızca Tofy dosyalarında bulunur.
- Marka iskeleti değişirse `brands/tofygo/tools/motion/rig` yeniden kopyalanır, ardından `pnpm --filter @brand/tofygo-tools generate:motion && pnpm marka` çalışır.
- Native oynatıcı `.lottie` dosyasını okur. Metro'nun bu uzantıyı tanıması için `metro.config.js` içinde `withCharacterMotion` kullanılır.
