---
description: "Ekran önce açılır, süs sonra gelir. Her dosyanın bir boy sınırı var."
icon: gauge-high
tone: success
keywords:
  - "boyut"
  - "yükleme"
  - "hız"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# Performans

[Her bileşenin ağırlığını Storybook'ta görün](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/temel-performans--belge#bilesenler)

## Bütçe

Web’de çocuğun soru ekranı bütün koduyla 38,2 KB. Her sayının bir sınırı var, aşılırsa yayın durur.

<figure><img src="../.gitbook/assets/sema/performans/butce.svg" alt="Ölçülen boy ve sınırı. Soru ekranının tamamı 38,2 KB, sınır 55 KB; Yalnızca Button 5,5 KB, sınır 6 KB; Tek ikon 0,5 KB, sınır 1 KB; Fontlar 40,9 KB, sınır 55 KB; Bütün stiller 65,5 KB, sınır 66,3 KB; Tofy’nin oynatıcısı 47,3 KB, sınır 50 KB; Kütüphanenin tamamı 229,4 KB, sınır 229,8 KB."></figure>

| Ne | Ölçülen | Sınır | Not |
| --- | --- | --- | --- |
| Soru ekranının tamamı | 38,2 KB | 55 KB | Çocuğun en çok gördüğü ekran. |
| Yalnızca Button | 5,5 KB | 6 KB | Basış, ses ve titreşim dahil. |
| Tek ikon | 0,5 KB | 1 KB | Yalnızca kullandığınız ikon gelir. |
| Fontlar | 40,9 KB | 55 KB | İngilizce ve Türkçe için üç dosya. |
| Bütün stiller | 65,5 KB | 66,3 KB | Token’lar içinde. Bir kez iner, önbellekte kalır. |
| Tofy’nin oynatıcısı | 47,3 KB | 50 KB | Yalnızca Tofy ekrana gelince iner. |
| Kütüphanenin tamamı | 229,4 KB | 229,8 KB | Web’de hiçbir uygulama bunu indirmez. |

## Ne zaman ne iner

| Ne zaman | Web’de ne iner |
| --- | --- |
| İlk açılışta | Ekrandaki bileşenlerin kodu, tek stil dosyası, üç font dosyası |
| Ekrana gelince | Tofy’nin oynatıcısı ve bir hareketi (6,3 KB ile 53,3 KB arası), damga ve şehir çizimi, aşağıda kalan fotoğraf |
| İstenince | Efekt sesleri, öbür alfabelerin font dosyaları, ayrı yüklediğiniz ekranlar |

## Ağır ekranı ayrı yükleyin

Takvim, tablo ve uzun listeli seçim yetişkin ekranındadır. Çocuğun indirdiği dosyaya girmesin.

{% tabs %}

{% tab title="React" %}

```tsx
const Report = lazy(() => import('./Report.tsx'));

<Suspense fallback={<LoadingState />}>
  <Report />
</Suspense>;
```

{% endtab %}

{% tab title="Expo Router" %}

```tsx
// app/family/report.tsx: her rota kendi dosyasıdır, ekran açılınca yüklenir.
export { Report as default } from '@/screens/Report';
```

{% endtab %}

{% endtabs %}

## Telefon uygulamasına ne ekler

Telefonda kod, çizim ve font uygulamayla birlikte kurulur, ekran açılırken ağ beklenmez. Telefonun paketleyicisi kullanılmayan bileşeni atmaz: tek buton alsanız da kütüphanenin tamamı girer.

| Boş Expo uygulamasına eklenen | Kod | Çizim, hareket, font |
| --- | --- | --- |
| İstenen paketler: Reanimated, SVG, Lottie ve öbürleri | 1,7 MB | 0 MB |
| TofyGo kütüphanesi | 1,2 MB | 4,3 MB |

Boş uygulamanın kodu 1,4 MB. Sayılar Android paketindeki sıkıştırılmamış dosyalardır. Çizim ancak ekrana gelince açılır.

## Hareket neden takılmaz

- Yalnızca `transform` ve `opacity` canlanır. Tarayıcı sayfayı yeniden dizmez.
- React Native’de hareket arayüz iş parçacığında koşar. JavaScript meşgulken de akar.
- Ekrandan çıkan ya da arka sekmede kalan Tofy durur.
- Ekranda aynı anda tek Tofy ve tek hareket vardır.

## En ağır on bileşen

Tek başına alındığında web’de kaç KB geldiği. Bileşenler ortak parçaları paylaşır, bu sayılar toplanmaz.

| Bileşen | Boy |
| --- | --- |
| [Table](../bilesenler/table.md) | 65,9 KB |
| [TagInput](../bilesenler/tag-input.md) | 65,6 KB |
| [Combobox](../bilesenler/combobox.md) | 64,8 KB |
| [LanguageSwitch](../bilesenler/language-switch.md) | 62,1 KB |
| [Select](../bilesenler/select.md) | 60,6 KB |
| [MultiSelect](../bilesenler/multi-select.md) | 59,1 KB |
| [DateRangePicker](../bilesenler/date-range-picker.md) | 58,4 KB |
| [FilterBar](../bilesenler/filter-bar.md) | 58,4 KB |
| [DatePicker](../bilesenler/date-picker.md) | 58,2 KB |
| [Toolbar](../bilesenler/toolbar.md) | 53,3 KB |

{% hint style="info" %}
Sayılar elle yazılmaz. Web’de derlenmiş paket küçültülür, gzip 9 ile sıkıştırılır, React sayılmaz: `pnpm build && pnpm size`. Telefonda boş projeye kurulup ölçülür: `pnpm test:install`.
{% endhint %}
