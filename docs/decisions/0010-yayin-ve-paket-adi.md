# 0010. Yayın ve paket adı

**Durum:** Soru, yanıtını bekliyor · 23 Aralık 2026

## Neden şimdi karar gerekiyor

Paket adı, uygulamada her `import` satırının başında durur. Yayından sonra değiştirmek bütün bu satırları değiştirmek demektir. GitHub Packages, adın başındaki `@...` bölümünün depo sahibiyle aynı olmasını şart koşar.

## Seçenekler

| | Paket adı | Gereken | Eksiği |
|---|---|---|---|
| **A (öneri)** | `@tofygo/react` | GitHub'da `tofygo` adlı ücretsiz bir kuruluş, deponun oraya taşınması | Ad boş mu, kontrol etmen gerekir |
| B | `@goal-testing-development/react` | Deponun şirket kuruluşuna taşınması | Uzun; ürünün değil şirketin adını taşır |
| C | `@kscarfi-goaltesting/react` | Hiçbir şey, bugün çalışır | Kişisel kullanıcı adı uygulamanın kodunda kalır |

Üçünde de paketler özeldir. Ücretsiz GitHub hesabında özel paketler için 500 MB depolama vardır.

## Karar gelene kadar

- Kod içinde `@tofygo/...` adı kullanılır. Paketler depo içinde birbirini `workspace:` ile bulur, yayın gerekmez.
- Her `package.json` dosyasında `"private": true` durur. Bu satır yanlışlıkla yayını engeller.
- Yayın yalnızca DUR 3 onayından sonra yapılır.

## Denetim

- `pnpm verify`, `private: true` satırı olmayan paketi görürse durur.
- DUR 3'ten önce paketler boş bir projeye dosyadan kurulup denenir; hiçbir şey yüklenmez.

## Kaynak

[GitHub: npm paket kaydı](https://docs.github.com/en/packages/working-with-a-github-packages-registry/working-with-the-npm-registry), [GitHub: planlara dahil kullanım](https://docs.github.com/en/billing/reference/product-usage-included)
