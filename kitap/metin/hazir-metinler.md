---
description: "Bileşenlerin içinde duran bütün sözler, İngilizce ve Türkçe."
icon: language
tone: brand
keywords:
  - "çeviri"
  - "messages"
  - "locale"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# Hazır metinler

Bileşenler 411 sözü hazır taşır. Sayı ve şehir adı geçen satırlarda örnek değer vardır. Birini değiştirmek için `AppProvider` bileşenine `messages` verin.

## Kendi butonunuzda

Ortak sözler uygulamanın kendi parçalarında da kullanılır. Sağlayıcının dili değişince söz de değişir.

{% tabs %}

{% tab title="React" %}

{% code title="CloseButton.tsx" %}
```tsx
import { CloseIcon } from '@tofygo/icons';
import { commonTexts, IconButton, useMessages } from '@tofygo/react';

export function CloseButton({ onClose }: { onClose: () => void }) {
  const { close } = useMessages(commonTexts);
  return <IconButton icon={CloseIcon} label={close} onPress={onClose} />;
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="CloseButton.tsx" %}
```tsx
import { CloseIcon } from '@tofygo/icons';
import { commonTexts, IconButton, useMessages } from '@tofygo/react-native';

export function CloseButton({ onClose }: { onClose: () => void }) {
  const { close } = useMessages(commonTexts);
  return <IconButton icon={CloseIcon} label={close} onPress={onClose} />;
}
```
{% endcode %}

{% endtab %}

{% endtabs %}

## Ortak sözler

| Anahtar | English | Türkçe |
| --- | --- | --- |
| `close` | Close | Kapat |
| `back` | Back | Geri |
| `next` | Next | Sonraki |
| `previous` | Previous | Önceki |
| `continue` | Continue | Devam et |
| `cancel` | Cancel | Vazgeç |
| `clear` | Clear | Temizle |
| `done` | Done | Tamam |
| `retry` | Try again | Yeniden dene |
| `loading` | Loading | Yükleniyor |
| `optional` | optional | isteğe bağlı |
| `readOnly` | Read-only. | Salt okunur. |
| `selected` | selected | seçili |
| `today` | Today | Bugün |
| `position` | 3 of 10 | 10 içinden 3. |

## AvatarGroup

| Anahtar | English | Türkçe |
| --- | --- | --- |
| `more` | 3 more people | 3 kişi daha |

## Logo

| Anahtar | English | Türkçe |
| --- | --- | --- |
| `alt` | TofyGo | TofyGo |

## SplitView

| Anahtar | English | Türkçe |
| --- | --- | --- |
| `back` | Back to 3 | Geri: 3 |

## Chip

| Anahtar | English | Türkçe |
| --- | --- | --- |
| `remove` | Remove 3 | Kaldır: 3 |

## Link

| Anahtar | English | Türkçe |
| --- | --- | --- |
| `external` | opens outside TofyGo | TofyGo dışında açılır |
| `newTab` | opens in a new tab | yeni sekmede açılır |

## PullToRefresh

| Anahtar | English | Türkçe |
| --- | --- | --- |
| `refresh` | Refresh | Yenile |
| `pull` | Pull to refresh | Yenilemek için çek |
| `release` | Let go to refresh | Yenilemek için bırak |
| `loading` | Refreshing | Yenileniyor |
| `done` | Up to date | Güncel |

## Toolbar

| Anahtar | English | Türkçe |
| --- | --- | --- |
| `more` | More actions | Diğer işlemler |

## TextField

| Anahtar | English | Türkçe |
| --- | --- | --- |
| `clear` | Clear | Temizle |
| `charactersLeft` | 3 characters left | 3 karakter kaldı |

## SearchField

| Anahtar | English | Türkçe |
| --- | --- | --- |
| `submit` | Search | Ara |
| `clear` | Clear search | Aramayı temizle |
| `loading` | Searching… | Aranıyor… |
| `results` | 3 results | 3 sonuç |
| `empty` | No match. Try a shorter word. | Sonuç yok. Daha kısa bir kelime dene. |

## NumberInput

| Anahtar | English | Türkçe |
| --- | --- | --- |
| `decrease` | Decrease: 3 | Azalt: 3 |
| `increase` | Increase: 3 | Artır: 3 |
| `between` | Between 3 and 10 | 3 ile 10 arası |
| `atLeast` | At least 3 | En az 3 |
| `atMost` | At most 3 | En çok 3 |

## RangeSlider

| Anahtar | English | Türkçe |
| --- | --- | --- |
| `start` | From | En az |
| `end` | To | En çok |
| `value` | 3 to 10 | 3 ile 10 arası |

## Select

| Anahtar | English | Türkçe |
| --- | --- | --- |
| `placeholder` | Pick one | Birini seç |

## Combobox

| Anahtar | English | Türkçe |
| --- | --- | --- |
| `open` | Open the list | Listeyi aç |
| `clear` | Clear | Temizle |
| `loading` | Loading the list | Liste yükleniyor |
| `results` | 3 results | 3 sonuç |
| `empty` | No match. Try fewer letters. | Sonuç yok. Daha az harf yaz. |
| `more` | Keep typing to see more. | Devamı için yazmayı sürdür. |

## Calendar

| Anahtar | English | Türkçe |
| --- | --- | --- |
| `previousMonth` | Previous month | Önceki ay |
| `nextMonth` | Next month | Sonraki ay |
| `day` | Day | Gün |
| `month` | Month | Ay |
| `year` | Year | Yıl |
| `unavailable` | This day is not available. | Bu gün seçilemez. |

## DatePicker

| Anahtar | English | Türkçe |
| --- | --- | --- |
| `open` | Open the calendar | Takvimi aç |
| `clear` | Clear the date | Tarihi temizle |
| `format` | MM/DD/YYYY | GG.AA.YYYY |
| `invalid` | Enter the date as MM/DD/YYYY. | Tarihi GG.AA.YYYY olarak yaz. |
| `tooEarly` | Choose 3 or later. | En erken 3 seçilebilir. |
| `tooLate` | Choose 3 or earlier. | En geç 3 seçilebilir. |

## TimePicker

| Anahtar | English | Türkçe |
| --- | --- | --- |
| `open` | Open the list of times | Saat listesini aç |
| `clear` | Clear the time | Saati temizle |
| `format` | HH:MM | SS:DD |
| `invalid` | Enter the time as 18:30. | Saati 18:30 gibi yaz. |
| `tooEarly` | Choose 3 or later. | En erken 3 seçilebilir. |
| `tooLate` | Choose 3 or earlier. | En geç 3 seçilebilir. |

## FileUpload

| Anahtar | English | Türkçe |
| --- | --- | --- |
| `choose` | Choose a file | Dosya seç |
| `chooseMany` | Choose files | Dosyaları seç |
| `drop` | or drop it here | ya da buraya bırak |
| `dropMany` | or drop them here | ya da buraya bırak |
| `dropActive` | Drop to add | Eklemek için bırak |
| `types` | PDF or CSV | PDF ya da CSV |
| `maxSize` | Up to 3 | En çok 3 |
| `list` | Files | Dosyalar |
| `refusedType` | London is another file type. Choose PDF or CSV. | London başka türde bir dosya. Kabul edilen: PDF ya da CSV. |
| `refusedSize` | 3 is over 10. Choose a smaller file. | 3 çok büyük, sınır 10. Daha küçük bir dosya seç. |
| `refusedEmpty` | 3 is empty. Choose another file. | 3 boş. Başka bir dosya seç. |
| `refusedCount` | You can add up to 3 files. | En çok 3 dosya ekleyebilirsin. |
| `loading` | Uploading 3, 10 | 3 yükleniyor, 10 |
| `done` | 3 is uploaded. | 3 yüklendi. |
| `stopped` | Stopped halfway. Try again. | Yarıda kaldı. Yeniden dene. |
| `stoppedFile` | 3 stopped halfway. Try again. | 3 yarıda kaldı. Yeniden dene. |
| `retry` | Try again: 3 | Yeniden dene: 3 |
| `remove` | Remove 3 | Kaldır: 3 |

## PasswordField

| Anahtar | English | Türkçe |
| --- | --- | --- |
| `show` | Show password | Şifreyi göster |
| `hide` | Hide password | Şifreyi gizle |
| `shown` | The password is visible. | Şifre görünüyor. |
| `hidden` | The password is hidden. | Şifre gizli. |
| `ruleMet` | done | tamam |
| `ruleNotMet` | not yet | henüz değil |

## PinInput

| Anahtar | English | Türkçe |
| --- | --- | --- |
| `digits` | 3 digits | 3 rakam |
| `letters` | 3 letters or digits | 3 harf ya da rakam |
| `filled` | 3 of 10 | 10 içinden 3 |

## TagInput

| Anahtar | English | Türkçe |
| --- | --- | --- |
| `hint` | Press Enter after each one. | Her birinden sonra Enter’a bas. |
| `added` | Added: PDF, CSV | Eklendi: PDF, CSV |
| `removed` | Removed: PDF, CSV | Kaldırıldı: PDF, CSV |
| `duplicate` | Already on the list: PDF, CSV | Zaten listede: PDF, CSV |
| `full` | You can add up to 3. | En çok 3 tane ekleyebilirsin. |
| `remove` | Remove 3 | Kaldır: 3 |
| `removeKey` | Press Delete to remove it. | Kaldırmak için Delete’e bas. |

## LanguageSwitch

| Anahtar | English | Türkçe |
| --- | --- | --- |
| `label` | Language | Dil |

## ThemeSwitch

| Anahtar | English | Türkçe |
| --- | --- | --- |
| `label` | Theme | Tema |
| `light` | Light | Açık |
| `dark` | Dark | Koyu |
| `auto` | Automatic | Otomatik |

## NumberPad

| Anahtar | English | Türkçe |
| --- | --- | --- |
| `delete` | Delete | Sil |
| `submit` | Check | Kontrol et |
| `empty` | Empty | Boş |

## NavigationBar

| Anahtar | English | Türkçe |
| --- | --- | --- |
| `label` | Main | Ana menü |

## SideNavigation

| Anahtar | English | Türkçe |
| --- | --- | --- |
| `collapse` | Make the menu narrow | Menüyü daralt |
| `expand` | Make the menu wide | Menüyü genişlet |

## Breadcrumbs

| Anahtar | English | Türkçe |
| --- | --- | --- |
| `label` | Where you are | Bulunduğun yer |
| `backTo` | Back to 3 | Geri: 3 |
| `more` | Show the pages in between | Aradaki sayfaları göster |

## Pagination

| Anahtar | English | Türkçe |
| --- | --- | --- |
| `label` | 3: pages | 3: sayfalar |
| `previous` | Previous page | Önceki sayfa |
| `next` | Next page | Sonraki sayfa |
| `page` | Page 3 | 3. sayfa |
| `current` | Page 3 of 10 | 3. sayfa, toplam 10 |
| `short` | 3 / 10 | 3 / 10 |

## Stepper

| Anahtar | English | Türkçe |
| --- | --- | --- |
| `position` | Step 3 of 10 | 3. adım, toplam 10 |
| `done` | Done | Tamam |
| `current` | You are here | Buradasın |
| `ahead` | Later | Sonra |

## SkipLink

| Anahtar | English | Türkçe |
| --- | --- | --- |
| `content` | Skip to content | İçeriğe geç |

## Toast

| Anahtar | English | Türkçe |
| --- | --- | --- |
| `region` | Messages | Bildirimler |

## Alert

| Anahtar | English | Türkçe |
| --- | --- | --- |
| `info` | Note | Bilgi |
| `correct` | Done | Tamam |
| `not-yet` | Not yet | Henüz değil |
| `danger` | Important | Önemli |

## Tooltip

| Anahtar | English | Türkçe |
| --- | --- | --- |
| `label` | More info | Daha fazla bilgi |

## Carousel

| Anahtar | English | Türkçe |
| --- | --- | --- |
| `role` | carousel | kaydırmalı dizi |
| `slide` | slide | parça |
| `position` | 3 of 10 | 10 içinden 3 |
| `short` | 3 / 10 | 3 / 10 |
| `go` | Go to 3 | Git: 3 |

## ProgressBar

| Anahtar | English | Türkçe |
| --- | --- | --- |
| `value` | 3 of 10 | 10 içinden 3 |
| `short` | 3 / 10 | 3 / 10 |
| `unknown` | In progress | Sürüyor |

## DescriptionList

| Anahtar | English | Türkçe |
| --- | --- | --- |
| `empty` | Not added yet | Henüz eklenmedi |

## Table

| Anahtar | English | Türkçe |
| --- | --- | --- |
| `selectAll` | Select all rows | Bütün satırları seç |
| `select` | Select 3 | Seç: 3 |
| `selected` | 3 rows selected | 3 satır seçili |
| `sort` | Sort by | Sıralama |
| `sortBy` | Sort by 3 | Sırala: 3 |
| `ascending` | 3, ascending order | 3, artan sırada |
| `descending` | 3, descending order | 3, azalan sırada |
| `loading` | Loading the table | Tablo yükleniyor |
| `empty` | No rows yet. | Henüz satır yok. |

## AudioPlayer

| Anahtar | English | Türkçe |
| --- | --- | --- |
| `play` | Play | Oynat |
| `pause` | Pause | Duraklat |
| `again` | Listen again | Bir daha dinle |
| `loading` | The sound is coming… | Ses geliyor… |
| `error` | No sound right now. Try again. | Şu an ses yok. Yeniden dene. |
| `position` | Position | Konum |
| `time` | 3 of 10 | 3, toplam 10 |
| `backward` | Back 3 seconds | 3 saniye geri |
| `forward` | Forward 3 seconds | 3 saniye ileri |
| `speed` | Speed | Hız |
| `rate` | 3× | 3× |
| `showText` | Show the words | Yazıyı göster |
| `hideText` | Hide the words | Yazıyı gizle |

## VideoPlayer

| Anahtar | English | Türkçe |
| --- | --- | --- |
| `play` | Play | Oynat |
| `pause` | Pause | Duraklat |
| `again` | Watch again | Bir daha izle |
| `loading` | The video is coming… | Video geliyor… |
| `error` | No video right now. Try again. | Şu an video yok. Yeniden dene. |
| `position` | Position | Konum |
| `time` | 3 of 10 | 3, toplam 10 |
| `backward` | Back 3 seconds | 3 saniye geri |
| `forward` | Forward 3 seconds | 3 saniye ileri |
| `soundOff` | Turn the sound off | Sesi kapat |
| `soundOn` | Turn the sound on | Sesi aç |
| `captions` | Captions | Altyazı |
| `captionsOff` | Off | Kapalı |
| `fullScreen` | Full screen | Tam ekran |
| `exitFullScreen` | Leave full screen | Tam ekrandan çık |

## QuestionHeader

| Anahtar | English | Türkçe |
| --- | --- | --- |
| `listen` | Listen to the question | Soruyu dinle |
| `position` | Question 3 of 10 | 3. soru, toplam 10 |

## ProcessFrames

| Anahtar | English | Türkçe |
| --- | --- | --- |
| `step` | Step 3 | 3. adım |
| `place` | Place 3 of 10 | 3. sıra, toplam 10 |
| `moved` | Place 3 of 5: London | 3. sıra, toplam 5: London |
| `earlier` | Move earlier: 3 | Öne al: 3 |
| `later` | Move later: 3 | Arkaya al: 3 |
| `result` | 3 of 10 in place. Not yet. | 10 kareden 3 tanesi yerinde. Henüz değil. |
| `correct` | In place | Yerinde |
| `not-yet` | Not yet | Henüz değil |

## AnswerGroup

| Anahtar | English | Türkçe |
| --- | --- | --- |
| `keyboard` | Use arrow keys to move, Space to answer. | Ok tuşlarıyla gez, Boşluk tuşuyla yanıtla. |

## AnswerOption

| Anahtar | English | Türkçe |
| --- | --- | --- |
| `selected` | Checking… | Bakıyoruz… |
| `correct` | Yes | Evet |
| `not-yet` | Not yet | Henüz değil |
| `revealed` | This one | İşte bu |
| `disabled` | Tried | Denendi |

## FeedbackBar

| Anahtar | English | Türkçe |
| --- | --- | --- |
| `correct` | Yes! That’s the one. | Evet! İşte bu. |
| `not-yet` | Not yet. Listen once more. | Henüz değil. Bir daha dinle. |
| `not-yet-silent` | Not yet. Look once more. | Henüz değil. Bir daha bak. |
| `hint` | Let’s look at it together. | Gel, birlikte bakalım. |
| `revealed` | This is the one. | Cevap bu. |
| `correct-action` | Next | Sonraki |
| `not-yet-action` | Listen | Dinle |
| `hint-action` | Show a hint | İpucu göster |
| `revealed-action` | Next | Sonraki |
| `again-action` | Try again | Yeniden dene |

## HintButton

| Anahtar | English | Türkçe |
| --- | --- | --- |
| `show` | Show a hint | İpucu göster |
| `hide` | Hide the hint | İpucunu gizle |

## LessonProgress

| Anahtar | English | Türkçe |
| --- | --- | --- |
| `label` | Questions | Sorular |
| `value` | 3 of 10 | 10 içinden 3 |
| `short` | 3 / 10 | 3 / 10 |

## AudioButton

| Anahtar | English | Türkçe |
| --- | --- | --- |
| `play` | Listen | Dinle |
| `playText` | Listen: 3 | Dinle: 3 |
| `slowText` | Listen slowly: 3 | Yavaş dinle: 3 |
| `loading` | The sound is coming… | Ses geliyor… |
| `error` | No sound right now. Try again. | Şu an ses yok. Yeniden dene. |

## SpeakButton

| Anahtar | English | Türkçe |
| --- | --- | --- |
| `idle` | Tap and speak | Dokun ve konuş |
| `asking` | One moment… | Bir saniye… |
| `listening` | Your turn. I’m listening. | Sıra sende. Seni dinliyorum. |
| `processing` | One moment… | Bir saniye… |
| `heard` | I heard you. | Seni duydum. |
| `not-heard` | Let’s say it once more. | Bir kez daha söyleyelim. |
| `denied` | The microphone is off. Let’s listen instead. | Mikrofon kapalı. Onun yerine dinleyelim. |
| `unavailable` | Speaking is not ready here. Let’s listen. | Burada konuşma açık değil. Haydi dinleyelim. |
| `noisy` | It’s loud here. Let’s find a quiet place. | Burası gürültülü. Sessiz bir yer bulalım. |
| `offline` | No internet now. Let’s listen instead. | Şu an internet yok. Onun yerine dinleyelim. |
| `slow` | Let’s say it slowly. | Yavaş yavaş söyleyelim. |
| `other-way` | That’s okay. Let’s try another way. | Sorun değil. Başka bir yol deneyelim. |
| `start` | Tap and say: 3 | Dokun ve söyle: 3 |
| `stop` | Tap when you finish | Bitince dokun |
| `skip` | Listen instead | Onun yerine dinle |
| `help` | A grown-up can turn it on. | Bir büyüğün açabilir. |

## WordCard

| Anahtar | English | Türkçe |
| --- | --- | --- |
| `selected` | Picked | Seçildi |
| `correct` | Yes | Evet |
| `not-yet` | Not yet | Henüz değil |

## FlashCard

| Anahtar | English | Türkçe |
| --- | --- | --- |
| `flip` | Turn the card | Kartı çevir |
| `front` | Front side | Ön yüz |
| `back` | Back side | Arka yüz |

## MemoryTile

| Anahtar | English | Türkçe |
| --- | --- | --- |
| `position` | Card 3 of 10 | 3. kart, toplam 10 |
| `hidden` | 3, closed | 3, kapalı |
| `flipped` | 3, 10 | 3, 10 |
| `matched` | 3, pair found | 3, eşi bulundu |
| `not-yet` | Not a pair yet. | Henüz eş değil. |
| `done` | You found all the pairs. | Bütün eşleri buldun. |

## MatchPair

| Anahtar | English | Türkçe |
| --- | --- | --- |
| `left` | Left side | Sol taraf |
| `right` | Right side | Sağ taraf |
| `keyboard` | Use arrow keys to move, Space to pick. | Ok tuşlarıyla gez, Boşluk tuşuyla seç. |
| `selected` | Picked: 3. Now pick its pair. | Seçildi: 3. Şimdi eşini seç. |
| `matched` | 3: pair found. | 3: eşi bulundu. |
| `not-yet` | Not a pair yet. | Henüz eş değil. |
| `done` | You found all the pairs. | Bütün eşleri buldun. |

## LetterTile

| Anahtar | English | Türkçe |
| --- | --- | --- |
| `letter` | Letter 3 | 3 harfi |
| `position` | Letter 3 of 10 | 3. harf, toplam 10 |
| `placed` | in the word | kelimede |
| `correct` | in place | yerinde |
| `not-yet` | not yet | henüz değil |

## SpellRow

| Anahtar | English | Türkçe |
| --- | --- | --- |
| `word` | Your word | Kelimen |
| `tray` | Letters | Harfler |
| `empty` | empty | boş |
| `takeBackLetter` | Take back 3 | Geri al: 3 |
| `time` | Time: 3 | Süre: 3 |
| `correct` | Yes! That’s the word. | Evet! Kelime bu. |
| `not-yet` | Not yet. The right letters stay. | Henüz değil. Doğru harfler yerinde kalıyor. |

## HiddenObject

| Anahtar | English | Türkçe |
| --- | --- | --- |
| `find` | Find the 3. | Şunu bul: 3. |
| `found` | You found the 3. | Buldun: 3. |
| `hint` | Look here for the 3. | Buraya bak: 3. |
| `list` | Things to find | Bulunacaklar |
| `remaining` | 3 to find | Bulunacak: 3 |
| `done` | You found them all. | Hepsini buldun. |

## GameCard

| Anahtar | English | Türkçe |
| --- | --- | --- |
| `done` | Done | Tamam |

## SkillProgress

| Anahtar | English | Türkçe |
| --- | --- | --- |
| `reading` | Reading | Okuma |
| `listening` | Listening | Dinleme |
| `speaking` | Speaking | Konuşma |
| `writing` | Writing | Yazma |
| `summary` | PDF and CSV done, reading, listening, speaking and writing next. |  |

## TaskStars

| Anahtar | English | Türkçe |
| --- | --- | --- |
| `stars` | 3 stars | 3 yıldız |

## Stamp

| Anahtar | English | Türkçe |
| --- | --- | --- |
| `stamped` | 3 stamp | 3 damgası |
| `empty` | A space for the 3 stamp | 3 damgasının yeri |
| `pressed` | 3 is in your passport. | 3 artık pasaportunda. |

## PassportPage

| Anahtar | English | Türkçe |
| --- | --- | --- |
| `count` | 3 stamps | 3 damga |
| `empty` | No stamps yet. Where first? | Henüz damga yok. Önce nereye? |

## StampPress

| Anahtar | English | Türkçe |
| --- | --- | --- |
| `title` | Press your stamp | Damganı bas |
| `help` | Touch the page. Hold. Let go. | Sayfaya dokun. Tut. Bırak. |
| `press` | Stamp it | Damgayı bas |
| `stamp` | Press the 3 stamp | 3 damgasını bas |
| `keys` | Arrow keys move it. Hold Space. Let go. | Oklar taşır. Boşluk tuşunu tut. Bırak. |
| `done` | 3 is in! | 3 tamam! |
| `kept` | It stays in your passport. | Hep pasaportunda duracak. |

## JourneyMap

| Anahtar | English | Türkçe |
| --- | --- | --- |
| `done` | 3, visited | 3, gezildi |
| `current` | 3, you are here | 3, buradasın |
| `next` | 3, next stop | 3, sıradaki durak |
| `ahead` | 3, later on the road | 3, yolun devamında |
| `arrived` | You are in 3. | Şimdi buradasın: 3. |

## VisitedDays

| Anahtar | English | Türkçe |
| --- | --- | --- |
| `total` | 3 days on the road | Yolda 3 gün |
| `week` | This week | Bu hafta |
| `visited` | 3, paw print | 3, pati izi |
| `today` | 3, today | 3, bugün |
| `todayVisited` | 3, today, paw print | 3, bugün, pati izi |

## InkCounter

| Anahtar | English | Türkçe |
| --- | --- | --- |
| `value` | 3 ink drops | 3 mürekkep damlası |
| `gained` | 3 more ink drops. 10 in all. | 3 damla daha. Toplam 10. |

## CharacterStage

| Anahtar | English | Türkçe |
| --- | --- | --- |
| `hello` | Tofy smiles and waves. | Tofy gülümseyerek el sallıyor. |
| `peek-in` | Tofy peeks over the edge. | Tofy kenardan merakla bakıyor. |
| `breathe` | Tofy stands and smiles. | Tofy ayakta duruyor, gülümsüyor. |
| `listen` | Tofy holds a paw to one ear. | Tofy patisini kulağına koymuş, dinliyor. |
| `speak` | Tofy is talking, paws open. | Tofy patilerini açmış, konuşuyor. |
| `point` | Tofy points to one side. | Tofy patisiyle yanı gösteriyor. |
| `correct` | Tofy smiles with joy. | Tofy sevinçle gülümsüyor. |
| `not-yet` | Tofy holds out a paw, smiling. | Tofy gülümsüyor ve patisini uzatıyor. |
| `think` | Tofy thinks, paw on the chin. | Tofy patisi çenesinde, düşünüyor. |
| `found` | Tofy looks surprised and happy. | Tofy şaşırmış ve sevinmiş. |
| `stamp` | Tofy presses a yellow paw print. | Tofy sarı bir pati izi basıyor. |
| `high-five` | Tofy holds up a paw to high-five. | Tofy pati çakmak için patisini kaldırmış. |
| `jump` | Tofy jumps with both paws up. | Tofy iki patisi havada zıplıyor. |
| `walk` | Tofy is walking. | Tofy yürüyor. |
| `pass-by` | Tofy walks past, leaving paw prints. | Tofy iz bırakarak yürüyüp geçiyor. |
| `rest` | Tofy sits and rests, eyes closed. | Tofy oturmuş, gözleri kapalı dinleniyor. |
| `welcome` | Tofy holds out a purple passport. | Tofy mor bir pasaport uzatıyor. |
| `loading` | Tofy packs a purple suitcase. | Tofy mor bir valiz hazırlıyor. |
| `empty` | Tofy sits and looks up. | Tofy oturmuş, yukarı bakıyor. |
| `offline` | Tofy looks at a map. | Tofy haritaya bakıyor. |
| `greet` | Say hi to Tofy | Tofy’ye selam ver |
| `reading` | Tofy reads a purple book. | Tofy mor bir kitap okuyor. |
| `writing` | Tofy writes with a yellow pencil. | Tofy sarı bir kalemle yazıyor. |
| `sign` | Tofy holds a blank sign. | Tofy boş bir levha tutuyor. |
| `istanbul` | Tofy holds up a simit. | Tofy bir simit kaldırıyor. |
| `london` | Tofy holds a purple umbrella. | Tofy mor bir şemsiye tutuyor. |
| `new-york` | Tofy holds a basketball. | Tofy bir basketbol topu tutuyor. |
| `tokyo` | Tofy holds a wrapped lunch. | Tofy bohçaya sarılı öğle yemeği tutuyor. |

## SpeechBubble

| Anahtar | English | Türkçe |
| --- | --- | --- |
| `says` | Tofy says: | Tofy diyor ki: |

## Celebration

| Anahtar | English | Türkçe |
| --- | --- | --- |
| `action` | Continue | Devam et |
| `ink` | 3 more ink drops | 3 mürekkep damlası daha |

## LoadingState

| Anahtar | English | Türkçe |
| --- | --- | --- |
| `title` | Packing… | Valiz hazırlanıyor… |
| `long` | Still packing. You can wait or go back. | Hâlâ hazırlanıyor. Bekleyebilir ya da geri dönebilirsin. |

## OfflineState

| Anahtar | English | Türkçe |
| --- | --- | --- |
| `title` | No internet right now. | Şu an internet yok. |
| `notLoaded` | This page did not open. | Bu sayfa açılmadı. |
| `safe` | Your stamps are safe. | Damgaların duruyor. |
| `retry` | Try again | Yeniden dene |
| `retrying` | Looking… | Aranıyor… |

## DayDone

| Anahtar | English | Türkçe |
| --- | --- | --- |
| `day` | That’s all for today! | Bugünlük bu kadar! |
| `break` | Time for a break. | Mola zamanı. |
| `action` | Bye, Tofy | Hoşça kal, Tofy |

## ParentGate

| Anahtar | English | Türkçe |
| --- | --- | --- |
| `title` | Ask a grown-up | Bir büyüğünü çağır |
| `description` | This part is for grown-ups. | Bu bölüm yetişkinler için. |
| `question` | What is 3 × 10? | 3 × 10 kaç eder? |
| `answer` | Answer | Cevap |
| `not-yet` | Not yet. Here is a new question. | Henüz değil. Yeni bir soru geldi. |

## ReportCard

| Anahtar | English | Türkçe |
| --- | --- | --- |
| `nextStep` | Next step | Sıradaki adım |
| `loading` | Loading the report | Rapor yükleniyor |
| `empty` | The report starts after the first lesson. | Rapor ilk dersten sonra başlar. |

## ReportBars

| Anahtar | English | Türkçe |
| --- | --- | --- |
| `loading` | Loading the numbers | Sayılar yükleniyor |
| `empty` | The bars start after the first lesson. | Çubuklar ilk dersten sonra dolar. |

## CopyButton

| Anahtar | English | Türkçe |
| --- | --- | --- |
| `copied` | Copied | Kopyalandı |
| `failed` | It did not copy. Select the text and copy it. | Kopyalanamadı. Yazıyı seçip kopyala. |

## Form

| Anahtar | English | Türkçe |
| --- | --- | --- |
| `saving` | Saving… | Kaydediliyor… |
| `saved` | Saved. | Kaydedildi. |
| `required` | Fill this in. | Burayı doldur. |
| `failed` | Not saved. What you wrote is still here. Try again. | Kaydedilemedi. Yazdıkların duruyor. Yeniden dene. |

## ErrorSummary

| Anahtar | English | Türkçe |
| --- | --- | --- |
| `title` | 3 things to fix | Düzeltilecek 3 şey var |
| `fixed` | Fixed | Düzeldi |
| `allFixed` | All fixed | Hepsi düzeldi |

## MultiSelect

| Anahtar | English | Türkçe |
| --- | --- | --- |
| `placeholder` | Pick one or more | Bir ya da daha çok seç |
| `more` | 3, 10 more | 3, 10 seçim daha |
| `selected` | 3 picked | 3 seçili |
| `search` | Search the list | Listede ara |
| `empty` | No match. Try fewer letters. | Sonuç yok. Daha az harf yaz. |
| `full` | You can pick up to 3. | En çok 3 seçim yapabilirsin. |

## FilterBar

| Anahtar | English | Türkçe |
| --- | --- | --- |
| `open` | Filters: 3 | Süzgeçler: 3 |
| `chosen` | 3: 10 | 3: 10 |
| `more` | 3, 10 more | 3, 10 seçim daha |
| `clear` | Clear all | Hepsini temizle |
| `cleared` | All filters are clear. | Bütün süzgeçler temiz. |

## DateRangePicker

| Anahtar | English | Türkçe |
| --- | --- | --- |
| `open` | Open the calendar | Takvimi aç |
| `clear` | Clear the dates | Tarihleri temizle |
| `start` | First day | İlk gün |
| `end` | Last day | Son gün |
| `value` | 3 to 10 | 3 ile 10 arası |
| `pickStart` | Pick the first day. | İlk günü seç. |
| `pickEnd` | Now pick the last day. | Şimdi son günü seç. |
| `incomplete` | Pick both days. | İki günü de seç. |
| `reversed` | The last day comes before the first. Change one of them. | Son gün ilk günden önce. Birini değiştir. |
| `presets` | Quick picks | Hazır aralıklar |
| `days` | 3 days | 3 gün |

## AlertDialog

| Anahtar | English | Türkçe |
| --- | --- | --- |
| `failed` | It did not work. Try again. | Olmadı. Yeniden dene. |

## CoachMark

| Anahtar | English | Türkçe |
| --- | --- | --- |
| `position` | 3 of 10 | 10 içinden 3. |
| `next` | Next | Sonraki |
| `done` | Got it | Anladım |

## Timestamp

| Anahtar | English | Türkçe |
| --- | --- | --- |
| `now` | Just now | Az önce |
| `minutes` | 3 minutes ago | 3 dakika önce |
| `today` | Today | Bugün |
| `yesterday` | Yesterday | Dün |
| `tomorrow` | Tomorrow | Yarın |
| `at` | 3, 10 | 3, 10 |

## Timeline

| Anahtar | English | Türkçe |
| --- | --- | --- |
| `empty` | The first event will show here. | İlk olay burada görünecek. |

## QRCode

| Anahtar | English | Türkçe |
| --- | --- | --- |
| `tooLong` | This link is too long for a code. Use a shorter one. | Bu bağlantı koda sığmıyor. Daha kısasını kullan. |

## SoundSettings

| Anahtar | English | Türkçe |
| --- | --- | --- |
| `effects` | Sound effects | Ses efektleri |
| `effectsHint` | Short sounds for taps and answers. | Dokunuş ve cevapların kısa sesleri. |
| `haptics` | Vibration | Titreşim |
| `hapticsHint` | Small taps you can feel. | Elinde duyduğun küçük vuruşlar. |
| `music` | Music | Müzik |
| `musicHint` | Quiet music between lessons. | Dersler arasında sakin müzik. |
| `try` | Try | Dene |
| `tryChannel` | Try: 3 | Dene: 3 |
| `unavailable` | Not on this device. | Bu cihazda yok. |
| `words` | Words always play when you tap Listen. | Dinle butonuna basınca kelime her zaman çalar. |

## SoundWelcome

| Anahtar | English | Türkçe |
| --- | --- | --- |
| `title` | Do you want sounds? | Sesler açılsın mı? |
| `body` | Tap to hear one first. | Önce birini dinle. |
| `try` | Hear a sound | Bir ses dinle |
| `on` | Turn sounds on | Sesleri aç |
| `off` | Not now | Şimdi değil |
| `later` | You can change this later. | Bunu sonra değiştirebilirsin. |

## FoldCard

| Anahtar | English | Türkçe |
| --- | --- | --- |
| `change` | Change | Değiştir |
| `changeLabel` | Change 3 | Değiştir: 3 |

## SceneCard

| Anahtar | English | Türkçe |
| --- | --- | --- |
| `listen` | Listen to the talk | Konuşmayı dinle |
