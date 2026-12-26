# Aile A: ButtonGroup, ToggleButton, CopyButton, AlertDialog, CoachMark, Footer

Örnek bileşenler: `Button`, `IconButton` (basılan), `SegmentedControl` (sığma ve grup), `Dialog` (pencere), `Popover`/`Tooltip` (balon), `CharacterStage`, `NavigationBar`/`PageHeader` (yerleşim), `Link` (altlıktaki bağlantı).

## ButtonGroup
- `ControlGroupContext value={{ shape: useShape(shape), size }}` verir; içindeki Button, IconButton ve ToggleButton boy ve biçimi oradan alır (hazır).
- `joined`: tek kontrol gibi. Dıştaki köşeler biçimden (rounded ya da hap), içtekiler küçük (`radius` token'ı, Kerte gibi köşesi 0 olan markada 0 kalmalı: `min()`/anlamsal bağ), parçalar arası 2 px (token). Aradaki boşluk zemin değil boşluktur; çizgi, gölge yok.
- Web köşeleri CSS ile: kök `> button:first-of-type`, `:last-of-type` (araya `Button`'ın gizli `<span role="status">`'u girebilir, `:first-child` kullanma). Yön `data-orientation`/`data-fit`. Sığmazsa dikey: `internal/fit.ts` `useFit(ref, choiceForms)`; dikeyde üst ve alt köşeler büyür, genişlik eşitlenir. Native: `JointContext` her çocuğa (`Children.toArray`), ölçü `onLayout` (native SegmentedControl nasıl ölçüyorsa öyle).
- `spaced`: aralık 8 px (`space.xs` ya da hedef aralığı), dar yerde alt satıra iner. `fullWidth`: eşit pay.
- `role="group"` + `aria-label`. Ok tuşu yok, her buton kendi Tab durağıdır (toolbar değil; toolbar için `Toolbar` var, belgede farkı yaz).
- Kural çiftleri: aynı işin butonları / ilgisiz işler; tek ana buton; seçim için SegmentedControl; silme butonu gruba yapışmaz.

## ToggleButton
- Button'ın ölçüleri ve yapısı (kendi yüksekliğini, dolgusunu yeniden yazma: `button.*` token'larını kullan). Kapalı: `quiet` görünüş. Açık: `secondary` zemin + onay ikonu (`selectedIcon ?? CheckIcon`) + kalın yazı değil, renk + ikon değişimi. Kendi token dosyası yalnız açık hâlin renkleri.
- İkon değişirken yer kaymaz: iki ikon üst üste durur, biri solarken öteki `motion.check` ile oturur. Azaltılmışta yalnız solma.
- Web `aria-pressed`; native `pressedState(selected)`. An: `select`. `accessibilityLabel` prop'u `NamedProps`'tan. Ad açılınca değişmez.
- ButtonGroup içinde çalışır.

## CopyButton (yalnız yetişkin)
- `useCopy({ value, fallback, onCopied })`. Web `fallback`: `navigator.clipboard.writeText`; pano yoksa ya da reddedilirse `failed`. Uygulama `AppProvider clipboard` verdiyse o kullanılır. Native'de yalnız `AppProvider clipboard` (yoksa geliştirme uyarısı: ne kurulacağını söyler: expo-clipboard).
- Kopyalanınca ikon `CheckIcon`'a döner ve yazı "Copied" olur, `timing.copied` (1500 ms) sonra geri gelir. Genişlik iki yazının uzununa göre baştan ayrılır (Button'daki `loadingLabel` gibi, üst üste ızgara). Yazı `messages`'tan.
- `iconOnly`: IconButton ölçüsü; adı `label`.
- `failed`: butonun yanında değil altında tek satır (`FieldMessage` benzeri, ikon + cümle), metin seçilebilir; ekran okuyucu duyurur. Kırmızı değil: `not-yet` görünüşü (kimsenin hatası değil).
- Duyuru `role="status"` ("Copied"). An: `tap` basışta; kopyalandı için ayrı ses yok.
- `useAdultOnly('CopyButton', true)`: matriste kitle yalnız yetişkin.

## AlertDialog (yalnız yetişkin)
- `ModalLayer alert form="window"`, `useConfirm({ onConfirm, onClose })` (`packages/core/src/logic/confirm.ts`). İki buton: vazgeç (`secondary`) ve onay (`danger` ya da `primary`). Dar pencerede alt alta, onay altta DEĞİL üstte mi? → Dialog'un `actions` düzeni neyse o; vazgeç her zaman parmağa yakın olan.
- Web odağı: `tone="danger"`ta SAFE_ACTION zaten vazgeçe gider; `default` tonda `firstFocus` ile yine vazgeçe ver. Esc = vazgeç. Dışına dokunmak kapatmaz. Kapatma butonu yok. İş sürerken Esc ve vazgeç çalışmaz, onay butonu `loading`.
- Onay ikonu: `danger`ta verilmezse `TrashIcon`. An: onayda `danger`.
- `failed`: pencere açık kalır, butonların üstünde `Alert`/`FieldMessage` görünüşünde danger satırı (`failedMessage ?? messages.failed`), duyurulur, buton yeniden basılabilir.
- `children` ile silineceklerin listesi. Titreme yok, kırmızı parlama yok, kırmızı zemin yok: kırmızı yalnız butonda ve hata satırında.
- Test (web gerçek tarayıcı): açılınca `alertdialog` rolü ve odak vazgeçte; dış dokunuş kapatmaz; Esc kapatır ve odak açan butona döner; onay beklerken Esc kapatmaz; reddedilince açık kalır; ikinci basış ikinci kez silmez. Native: geri tuşu vazgeçer, okuyucu başlıkta başlar.
- Dialog belgesindeki silme örneği AlertDialog'a yönlendirsin: istek olarak yaz (Dialog klasörü senin değil).

## CoachMark (çocuk ve yetişkin)
- İlk kez gelene tek şeyi gösterir. Perde YOK: öğe kullanılabilir kalır; ona dokunmak kendi işini yapar ve balonu kapatır. Dışarı dokunmak kapatmaz? → kapatır ama arkadaki iş de olur (modal değil). Esc kapatır.
- Balon: `AnchoredLayer`'a uyuyorsa onu (`stay`), uymuyorsa Tooltip/Popover'ın yer hesabını kullan. İçerik: karakter (`CharacterStage` `point`, küçük; karakteri olmayan markada yalnız balon, boşluk kalmaz), tek cümle, sıradaki yeri (`2 of 3` küçük, yalnız `step` varsa), tek buton (`Next`/`Got it`).
- Karakterin elinin gösterdiği yön sabittir (çizim aynalanmaz, marka kuralı): karakteri, eli öğeye bakan yana koy. Hangi yana baktığını dosyadan bak (`brands/tofygo/character/`, hareketin durağan karesi) ve düzeni ona göre kur; öğe öbür yandaysa balonun kuyruğu gösterir.
- Balonun kuyruğu markanın yumuşak biçiminde (keskin üçgen değil), öğenin ortasına bakar. Gösterilen öğe hafifçe öne çıkar: çevresinde yumuşak, dolu bir hale (opak anlamsal zemin rengi, 4-8 px), nefes alma yok, sonsuz döngü yok.
- Odak: açılınca butona gitmez (çocuk ekranı kaybetmesin) ama ekran okuyucuya cümle duyurulur ve balon DOM'da öğeden hemen sonra gelir, Tab ile ulaşılır. Klavye kullanıcısı için Esc.
- Ekranda tek CoachMark: ikincisi açılırsa geliştirme uyarısı. Soru cevaplanmadan önce soru ve şıkların yanında kullanılmaz (belge + kural çifti).
- Hareket: balon öğenin yönünden büyür (`motion.open`), karakter `point` bir kez. Kapanınca geri döner.
- Native: `Modal` KULLANMA (öğe kullanılamaz kalır); Tooltip native'de nasıl yapıldıysa öyle.

## Footer (yalnız yetişkin; web sayfası ve uygulamada ayarların sonu)
- `<footer>`; her öbek `<nav aria-label={title}>` + başlık + `ul`. Bağlantılar `Link` (dokunma 48 px, aralık 8). Dış bağlantı ikonuyla. `logo` → `Logo`; `legal` küçük, soluk; `children` sağda ya da altta.
- Düzen kaba göre: geniş (logo solda, öbekler sağda sütun), orta (iki sütun), dar (alt alta). Web container query, native `useContainer`.
- Zemin: sayfadan bir ton ayrı düz yüzey; gölge ve çizgi yok. Markanın amblemi büyük ve köşeden taşan soluk bir iz olarak durabilir (var olan `EmblemPrint`/Surface `emblem`), ödüllük bir kapanış olsun ama metnin karşıtlığını bozmasın.
