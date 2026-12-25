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

## Bütçe

Çocuğun soru ekranı bütün koduyla 30,3 KB. Her sayının bir sınırı var, aşılırsa yayın durur.

<figure><img src="../.gitbook/assets/sema/performans/butce.svg" alt="Ölçülen boy ve sınırı. Soru ekranının tamamı 30,3 KB, sınır 55 KB; Yalnızca Button 4,9 KB, sınır 6 KB; Tek ikon 0,5 KB, sınır 1 KB; Fontlar 42,3 KB, sınır 55 KB; Bütün stiller 49,6 KB, sınır 50 KB; Tofy’nin oynatıcısı 47,3 KB, sınır 50 KB; Kütüphanenin tamamı 189,7 KB, sınır 190 KB."></figure>

| Ne | Ölçülen | Sınır | Not |
| --- | --- | --- | --- |
| Soru ekranının tamamı | 30,3 KB | 55 KB | Çocuğun en çok gördüğü ekran. |
| Yalnızca Button | 4,9 KB | 6 KB | Basış, ses ve titreşim dahil. |
| Tek ikon | 0,5 KB | 1 KB | Yalnızca kullandığınız ikon gelir. |
| Fontlar | 42,3 KB | 55 KB | İngilizce ve Türkçe için üç dosya. |
| Bütün stiller | 49,6 KB | 50 KB | Token’lar içinde. Bir kez iner, önbellekte kalır. |
| Tofy’nin oynatıcısı | 47,3 KB | 50 KB | Yalnızca Tofy ekrana gelince iner. |
| Kütüphanenin tamamı | 189,7 KB | 190 KB | Hiçbir uygulama bunu indirmez. |

## Ne zaman ne iner

| Ne zaman | Ne iner |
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
export { Report as default } from '../../screens/Report';
```

{% endtab %}

{% endtabs %}

## Hareket neden takılmaz

- Yalnızca `transform` ve `opacity` canlanır. Tarayıcı sayfayı yeniden dizmez.
- React Native’de hareket arayüz iş parçacığında koşar. JavaScript meşgulken de akar.
- Ekrandan çıkan ya da arka sekmede kalan Tofy durur.
- Ekranda aynı anda tek Tofy ve tek hareket vardır.

## En ağır on bileşen

Tek başına alındığında web’de kaç KB geldiği. Bileşenler ortak parçaları paylaşır, bu sayılar toplanmaz.

| Bileşen | Boy |
| --- | --- |
| [TagInput](../bilesenler/tag-input.md) | 69,4 KB |
| [Combobox](../bilesenler/combobox.md) | 64,3 KB |
| [Table](../bilesenler/table.md) | 63,5 KB |
| [LanguageSwitch](../bilesenler/language-switch.md) | 61,8 KB |
| [Select](../bilesenler/select.md) | 60,2 KB |
| [Toolbar](../bilesenler/toolbar.md) | 54,7 KB |
| [DatePicker](../bilesenler/date-picker.md) | 54,6 KB |
| [ContextMenu](../bilesenler/context-menu.md) | 51,3 KB |
| [DropdownMenu](../bilesenler/dropdown-menu.md) | 51,3 KB |
| [Calendar](../bilesenler/calendar.md) | 37,8 KB |

{% hint style="info" %}
Sayılar elle yazılmaz. Derlenmiş paket küçültülür, gzip 9 ile sıkıştırılır, React sayılmaz: `pnpm build && pnpm size`.
{% endhint %}
