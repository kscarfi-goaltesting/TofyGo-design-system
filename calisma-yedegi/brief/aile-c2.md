# Aile C2: AppOpening, SoundSettings, SoundWelcome

Örnek bileşenler: `Logo` (parçaları), `EmblemPrint`/`SkillProgress` (amblem parçaları), `ScreenTransition`, `Switch`/`ListItem` (ayar satırı), `Dialog`/`Sheet`, `CharacterStage`, `Button`.
Sözleşmeler hazır: `packages/core/src/components/{AppOpening,SoundSettings,SoundWelcome}.ts`. Mantık: `useSoundSettings`, `useMoment`, `PlayerContext` (`packages/core/src/logic/effects.ts`), oynatıcı `packages/player`. Metinler `messages/{en,tr}.ts`.

## AppOpening
- 1200 ms (`motion`/`beat` token'ları; `app-open` sesinin vuruşları 56, 200, 400, 508, 624, 712-756, 864 ms). Marka filmine bak (`$S/acilis/sayfa.png`, `$S` = /tmp/claude-0/s/845220281294/scratchpad): zemin marka rengi; ~200 ms amblem basar (gövde, sonra dört parça sırayla), harfler 400-864 ms arasında tek tek yerine oturur, 1200'de son kare. Logo dosyadan gelir, yeniden çizilmez; parçalar `Logo`'nun yolları ve markanın amblem verisidir.
- Amblemi ya da harf parçası olmayan marka: logo bütün hâlde ağır kalkar, hızlı basar. Boşluk kalmaz.
- Dokununca (ve her tuşta) son kareye atlanır ve `onFinish` çalışır. `ready` değilse son karede bekler; bir saniyeden uzun beklerse altında `LoadingState`'in küçük hâli belirir.
- Azaltılmış hareket: son kare 150 ms'de belirir, `onFinish` hemen çalışır (`ready` ise). Ses `app-open` bir kez istenir (oynatıcı kapalıysa sessiz). Aynı oturumda ikinci açılışta kısa sürer mi: hayır, uygulama ikinci kez çizmez (belgede yazılır).
- Erişilebilirlik: `role="img"` + markanın adı; odak almaz, açılış bitince ekranın başlığına geçer (ScreenTransition'daki gibi).
- Yalnız `transform` ve `opacity`. Native'de Reanimated CSS animasyonları (var olan kalıp).

## SoundSettings (çocuk ve yetişkin; ayarlar ekranının bir bölümü)
- Üç satır: efektler, titreşim, müzik. Her satır: ikon (`SpeakerIcon`… bak: `VibrationIcon` yeni), ad, bir cümle, solda "Try" butonu, sağda Switch. "Try" o kanalı KAPALIYKEN de bir kez çalar (`store.preview(channel)`), açık/kapalı durumunu değiştirmez.
- Cihazda olmayan kanal (`store.channels`'ta yok; örneğin tarayıcıda titreşim) gizlenmez: satır durur, Switch yerine "This device can't vibrate." yazar.
- Altta bir cümle: kelime sesleri bu ayara bağlı değildir (`messages.words`).
- `store` verilmezse sağlayıcıdaki oynatıcıdan. Oynatıcı yoksa üçü kapalı ve geliştirme uyarısı.
- Dar kapta "Try" satırın altına iner; hedefler 48 px, aralık 8.

## SoundWelcome (çocuk; ilk açılış, bir kez)
- Önce duy, sonra seç: üstte karakter (`hello`; örnek çalarken `listen`), bir cümle, "Hear it" butonu (örneği çalar), altında iki cevap AYNI ağırlıkta: "Sound on" ve "Quiet" (ikisi de aynı boy ve çeşit; biri ana buton değildir). "Emin misin" yok, kapatma çarpısı yok; en altta küçük "You can change this later." sözü.
- Hiçbir ses kendiliğinden çalmaz; ilk ses çocuğun dokunuşuyladır.
- Karakteri olmayan markada: çalan ses dalgası/amblem. Boş yer kalmaz.
- Seçim `store.set` ile üç kanala yazılır (müzik kapalı kalır, sözleşmeye bak) ve `onDone(on)` çalışır.
- Ekranı dolduran bir hâl (`StateScreen` ailesi) ve kart olarak durur; tablet/masaüstünde iki yana açılır.

## Test (en az)
AppOpening: `onFinish` bir kez; dokununca atlar; `ready` gelmeden bitmez; azaltılmışta parça oynamaz; ses bir kez istenir. SoundSettings: switch depoyu değiştirir; "Try" durumu değiştirmez; olmayan kanal yazılır; depo dışarıdan değişince ekran değişir. SoundWelcome: iki cevap depoya yazar; örnek yalnız dokunuşla çalar; karaktersiz markada düzen.
