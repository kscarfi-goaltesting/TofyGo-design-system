# 0001. Depo ve çalışma düzeni

**Durum:** Öneri, DUR 1 onayı bekliyor · 23 Aralık 2026

## Karar

- Depo `kscarfi-goaltesting/tofygo-design-system`, **özel**, ana dal `main`.
- Faz 0 belgeleri doğrudan `main` dalına yazıldı. Depo yeniydi ve bunu sen istedin.
- Faz 1'den itibaren her faz kendi dalında yürür ve tek bir PR ile gelir. Birleştirmeyi sen onaylarsın.
- Her bileşen tek commit: iki platformun kodu, testi, hikâyesi ve belgesi birlikte.

## Görev dosyasından farkı

Görev dosyası depoyu `goal-testing-development` altında istiyordu. Bu oturumdan orada depo açılamadı, sen de kişisel hesabında açtın. Kod açısından fark yok. İki yerde fark eder:

1. **Paket yayını.** GitHub Packages'ta paket, adının başında yazan hesapta durur. Depo da aynı hesaptaysa otomatik yayın kolaylaşır; değilse ayrı bir erişim anahtarı gerekir. Ayrıntı: [0010](0010-yayin-ve-paket-adi.md).
2. **Erişim.** Kuruluştaki ekip bu depoyu kendiliğinden görmez; kişi kişi eklenir.

Depo ileride kuruluşa taşınabilir. GitHub eski bağlantıları yeni adrese yönlendirir. Taşımanın en kolay zamanı ilk paket yayınından öncesidir.

## Marka deposu

`tofygo-branding-website` yalnızca okunur. Font, logo, ikon ve Tofy dosyaları oradan kopyalanır, elle değiştirilmez. Hangi dosyanın hangi commit'ten geldiği `docs/kaynak-dosyalar.md` içinde tutulacak (Faz 1).
