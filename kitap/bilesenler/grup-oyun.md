---
description: "Kelime oyunlarının parçaları."
icon: gamepad
tone: mint
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# Oyun

Bu grupta 8 bileşen var. Birini seçin, örneğini ve kurallarını görün.

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>WordCard</strong></td><td>Bir kelimenin her oyunda aynı duran kartı: çizim üstte ve büyük, kelime altında.</td><td><a href="word-card.md">word-card.md</a></td><td><a href="../.gitbook/assets/kapak/word-card--default-dar.webp">kapak/word-card--default-dar.webp</a></td></tr><tr><td><strong>FlashCard</strong></td><td>Dokununca dönen büyük kelime kartı: önünde çizim ve kelime, arkasında anlamı ya da örnek cümlesi.</td><td><a href="flash-card.md">flash-card.md</a></td><td><a href="../.gitbook/assets/kapak/flash-card--default-dar.webp">kapak/flash-card--default-dar.webp</a></td></tr><tr><td><strong>MemoryTile</strong></td><td>Hafıza oyununun taşı: kapalı durur, dokununca döner, eşini bulunca yeşil kalır.</td><td><a href="memory-tile.md">memory-tile.md</a></td><td><a href="../.gitbook/assets/kapak/memory-tile--default-dar.webp">kapak/memory-tile--default-dar.webp</a></td></tr><tr><td><strong>MatchPair</strong></td><td>Eşleme oyunu: çocuk soldaki çizime, sonra sağdaki kelimeye dokunur.</td><td><a href="match-pair.md">match-pair.md</a></td><td><a href="../.gitbook/assets/kapak/match-pair--default-dar.webp">kapak/match-pair--default-dar.webp</a></td></tr><tr><td><strong>LetterTile</strong></td><td>Tek harflik taş: dokununca kelimedeki yerine gider, geride yuvası kalır.</td><td><a href="letter-tile.md">letter-tile.md</a></td><td><a href="../.gitbook/assets/kapak/letter-tile--default-dar.webp">kapak/letter-tile--default-dar.webp</a></td></tr><tr><td><strong>SpellRow</strong></td><td>Harf dizme oyunu: çocuk kelimeyi dinler ve tepsideki harflerden kurar.</td><td><a href="spell-row.md">spell-row.md</a></td><td><a href="../.gitbook/assets/kapak/spell-row--default-dar.webp">kapak/spell-row--default-dar.webp</a></td></tr><tr><td><strong>HiddenObject</strong></td><td>Gizli nesne oyunu: çocuk adını okuduğu nesneyi şehrin sahnesinde bulur.</td><td><a href="hidden-object.md">hidden-object.md</a></td><td><a href="../.gitbook/assets/kapak/hidden-object--default-dar.webp">kapak/hidden-object--default-dar.webp</a></td></tr><tr><td><strong>GameCard</strong></td><td>Oyun seçme kartı: tek renkli büyük yüzey, köşeden taşan pati izi ve oyunun adı.</td><td><a href="game-card.md">game-card.md</a></td><td><a href="../.gitbook/assets/kapak/game-card--default-dar.webp">kapak/game-card--default-dar.webp</a></td></tr></tbody></table>

## Hangisini seçmeli

Aklınızdaki bileşen soldaysa ve durum buna uyuyorsa sağdakini alın.

| Şunun yerine | Durum buysa | Bunu alın |
| --- | --- | --- |
| [WordCard](word-card.md) | Kart dönüp arkasında anlamını gösterecekse | [FlashCard](flash-card.md) |
| [WordCard](word-card.md) | Bir sorunun şıklarıysa | [AnswerGroup](answer-group.md) |
| [WordCard](word-card.md) | Oyunda kapalı duracaksa | [MemoryTile](memory-tile.md) |
| [FlashCard](flash-card.md) | Kart dönmeyecekse | [WordCard](word-card.md) |
| [FlashCard](flash-card.md) | Kapalı kartlar arasından eş aranacaksa | [MemoryTile](memory-tile.md) |
| [FlashCard](flash-card.md) | Uzun bir açıklama okunacaksa | [Card](card.md) |
| [MemoryTile](memory-tile.md) | Bütün parçalar baştan görünüyorsa | [MatchPair](match-pair.md) |
| [MemoryTile](memory-tile.md) | Tek kart dönüp anlamını gösterecekse | [FlashCard](flash-card.md) |
| [MemoryTile](memory-tile.md) | Kelime yalnızca tanıtılıyorsa | [WordCard](word-card.md) |
| [MatchPair](match-pair.md) | Parçalar kapalı duracaksa | [MemoryTile](memory-tile.md) |
| [MatchPair](match-pair.md) | Tek bir soru sorulacaksa | [AnswerGroup](answer-group.md) |
| [MatchPair](match-pair.md) | Kelime harf harf kurulacaksa | [SpellRow](spell-row.md) |
| [LetterTile](letter-tile.md) | Kelimenin tamamı kurulacaksa | [SpellRow](spell-row.md) |
| [LetterTile](letter-tile.md) | Kelime parçaları seçilecekse | [Chip](chip.md) |
| [LetterTile](letter-tile.md) | Çocuk yazıyla cevap verecekse | [TextField](text-field.md) |
| [SpellRow](spell-row.md) | Kelime çizimiyle eşleştirilecekse | [MatchPair](match-pair.md) |
| [SpellRow](spell-row.md) | Bütün bir cümle yazılacaksa | [Textarea](textarea.md) |
| [SpellRow](spell-row.md) | Yalnızca kelimenin anlamı sorulacaksa | [AnswerGroup](answer-group.md) |
| [HiddenObject](hidden-object.md) | Tek bir görsel hakkında soru sorulacaksa | [AnswerGroup](answer-group.md) |
| [HiddenObject](hidden-object.md) | Kelime çizimiyle eşleştirilecekse | [MatchPair](match-pair.md) |
| [HiddenObject](hidden-object.md) | Sahne yalnızca gösterilecekse | [Image](image.md) |
| [GameCard](game-card.md) | Tek bir ana iş varsa | [Button](button.md) |
| [GameCard](game-card.md) | Uzun bir ders listesi gösterilecekse | [ListItem](list-item.md) |
| [GameCard](game-card.md) | Kart bir kelimeyi gösterecekse | [WordCard](word-card.md) |

## Kim için, nerede

| Bileşen | Platform | Kitle | Boylar |
| --- | --- | --- | --- |
| [WordCard](word-card.md) | React ve React Native | Çocuk | `md` `lg` |
| [FlashCard](flash-card.md) | React ve React Native | Çocuk | `lg` |
| [MemoryTile](memory-tile.md) | React ve React Native | Çocuk | `md` `lg` |
| [MatchPair](match-pair.md) | React ve React Native | Çocuk | `lg` |
| [LetterTile](letter-tile.md) | React ve React Native | Çocuk | `lg` `xl` |
| [SpellRow](spell-row.md) | React ve React Native | Çocuk | `lg` |
| [HiddenObject](hidden-object.md) | React ve React Native | Çocuk | `full` |
| [GameCard](game-card.md) | React ve React Native | Çocuk | `md` `lg` |
