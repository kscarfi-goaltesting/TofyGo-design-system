# 0010. Yayın ve paket adı

**Durum:** Onaylandı. Kullanıcı kararları bana bıraktı (23 Aralık 2026)

**24 Aralık 2026:** Paketler şimdilik hiçbir kayda yüklenmiyor. Her şey bu depoda duruyor; uygulama paketleri depodan alıyor. Kod içindeki ad `@tofygo/...`. Kayda yükleme ileride istenirse aşağıdaki seçenekler geçerli.

## Neden soruluyor

Paket adı, uygulamada her `import` satırının başında durur. Yayından sonra değiştirmek bütün bu satırları değiştirmek demektir.

GitHub Packages'ta adın başındaki `@...`, paketin duracağı hesabın ya da kuruluşun adıdır. Deponun orada durması şart değildir. Başka hesaptaysa yayın için ayrı bir erişim anahtarı gerekir.

## Seçenekler

| | Paket adı | Gereken | Eksiği |
|---|---|---|---|
| **A (öneri)** | `@tofygo/react` | GitHub'da `tofygo` adlı ücretsiz bir kuruluş. Depoyu oraya taşımak kolaylık sağlar, şart değil | Ad boş mu, bilmiyorum; senin bakman gerekir |
| B | `@goal-testing-development/react` | Şirket kuruluşunda paket yayınlama yetkisi | Uzun; ürünün değil şirketin adını taşır |
| C | `@kscarfi-goaltesting/react` | Hiçbir şey, bugün çalışır | Kişisel kullanıcı adı uygulamanın kodunda kalır |

Üçünde de paketler özeldir.

## Bilmen gereken sınırlar

- Ücretsiz hesapta 500 MB depolama ve ayda 1 GB indirme vardır. 500 MB, Actions'ın çıktı dosyalarıyla ortaktır.
- Paketi kuran herkes, `read:packages` yetkili bir GitHub erişim anahtarı ister.

## Bugünkü yol

- Kod içinde `@tofygo/...` adı kullanılır. Paketler depo içinde birbirini `workspace:` ile bulur, yayın gerekmez.
- Her `package.json` dosyasında `"private": true` durur. Bu satır yanlışlıkla yayını engeller.
- npm'e ya da GitHub Packages'a yayın yoktur. Paketler GitHub sürümünden `.tgz` dosyası olarak kurulur. Depoda yayın anahtarı bulunmaz.

## Denetim

- `pnpm verify`, `private: true` satırı olmayan paketi görürse durur.
- Paketler boş bir projeye dosyadan kurulup denenir (`pnpm test:install`). Kayda hiçbir şey yüklenmez.
- Web'de kurulan paket, depodaki kaynakla karşılaştırılır. Her örnek iki kez çizilir, her öğenin hesaplanan stili aynı olmalıdır: üç genişlik, açık ve koyu tema, odak halkası, basınca açılan parçalar.

## Kaynak

[GitHub: npm paket kaydı](https://docs.github.com/en/packages/working-with-a-github-packages-registry/working-with-the-npm-registry), [paket erişimi](https://docs.github.com/en/packages/learn-github-packages/configuring-a-packages-access-control-and-visibility), [planlara dahil kullanım](https://docs.github.com/en/billing/reference/product-usage-included)
