# 0002. İki kütüphane, ortak çekirdek

**Durum:** Onaylandı. Kullanıcı kararları bana bıraktı (23 Aralık 2026)

## Sorun

Aynı bileşen web'de ve telefonda aynı ad ve prop'larla çalışmalı. Tek kodla iki platforma çıkmak kolay görünür, ama bizi React Native Web'e bağlar.

## Karar

`packages/react` ve `packages/react-native` ayrı kod yazar. Ortak olan her şey `packages/core` içinde bir kez durur:

- prop tipleri
- durum makineleri (örneğin "yeniden dinle, ipucu, cevap" sırası)
- metin kuralları ve hazır metinler
- hareket, ses ve titreşim adları

React Native Web yalnızca `apps/docs-native` içinde, native bileşeni tarayıcıda göstermek için kullanılır. Ürüne girmez.

## Neden

- Web'de `<button>`, `<input type="radio">`, `<table>` gibi anlamsal öğeler kalır. Ekran okuyucu ve klavye desteği hazır gelir.
- Web paketi React Native kodu taşımaz.
- Davranış `core` içinde olduğu için iki platform aynı testten geçer.

## Bedeli

- Her bileşen iki kez çizilir ve iki kez test edilir.
- `core` değişikliği iki kütüphaneyi birden etkiler. Bu yüzden tek elden yürür.

## Denetim

- Tip testi: iki kütüphanenin prop'ları `core` tipine atanabilir olmalı.
- Durum makinesi testleri `core` içinde bir kez yazılır, iki platformda da çalışır.
- Kapsam denetimi, [bileşen matrisindeki](../bilesen-matrisi.md) adların iki kütüphanede de dışa aktarıldığını doğrular.
