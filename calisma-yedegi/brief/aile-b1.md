# Aile B1: Label, HintText, FieldMessage, Form, ErrorSummary

Örnek bileşenler: `TextField` + `internal/field.*` (alan kabuğu), `Fieldset`, `Alert` (haber satırı), `Link`/`ListItem` (basılan satır), `Button` (`submit`).
Sözleşmeler ve mantık hazır: `packages/core/src/components/{Label,HintText,FieldMessage,Form,ErrorSummary}.ts`, `packages/core/src/logic/form.ts` (`useForm`, `FormContext`, `useFormError`, `useFormProblem`), iki `internal/form-props.ts` (15 alan forma bağlı, testleri `internal/form-props.test.tsx`).

**Bu ailede `internal/` izni:** `packages/{react,react-native}/src/internal/field.*` yalnızca Label, HintText ve FieldMessage'ın gövdesini oradan almak için değişir. Üç parça ile hazır alan AYNI kodu kullanır; iki kez yazılmaz. Var olan alanların görünüşü ve testleri değişmez. Hareket işi bu dosyada hata satırının açılıp kapanmasını kurdu: onu koru, FieldMessage de aynısını yapsın.

## Label, HintText, FieldMessage
- Kendi alanını kuran geliştirici içindir (renk seçici, imza kutusu). Hikâye ve belge bunu gerçek bir örnekle gösterir: `Label` + kendi kontrolü + `HintText` + `FieldMessage`, `aria-labelledby`/`aria-describedby` bağlı. `Overview` tek parçayı değil bu bütünü gösterir.
- Web: `Label` = `<label htmlFor>` (yoksa `span`), `HintText` = `<p>`, `FieldMessage` = sürekli duran `role="status"` kabı; metin gelince açılır, gidince kapanır. Native: `Text`; `FieldMessage` gelince `announce`.
- `optional` sözü `messages`'tan. `FieldMessage` yetişkinde `danger`, çocukta `not-yet` (`useWrongStatus`/native karşılığı hazır).
- Bu üçünün boyu yoktur. Uzun metin, iki satır, %200 yazı.

## Form (yalnız yetişkin)
- Web: `<form noValidate aria-label={label} onSubmit>`; `event.preventDefault()`. Native: `View` + klavyedeki "bitti" göndermez; `submit` butonu `FormContext` üzerinden gönderir (hazır).
- `useForm({ validate, check, onSubmit, phase })`: `{ phase, problems, listed, missed, scope, submit }`. `check` (web): formdaki alanlardan `validity.valueMissing` olanlar için bizim cümlemiz (`messages`'a gerekiyorsa `Form.required: 'Fill this in.'` / TR karşılığı istek olarak yaz, ben eklerim; o zamana kadar `check` verme). Tarayıcının kendi balonu hiç görünmez.
- Yerleşim: alanlar `Stack gap="lg"`, sonra sonuç satırı, sonra `actions` (geniş kapta sağda değil SOLDA başlar, dar kapta tam en; ana buton önce). `actions` içinde bir `submit` butonu yoksa geliştirme uyarısı.
- `listed` doğruysa en üstte `ErrorSummary` kendisi çizilir. `missed` değişince odak: iki ve daha çok hatada listenin başlığına, tek hatada doğrudan alana (`scope.focus(name)`), ikisi de ekrana kaydırılır. Native: `RevealContext` + `moveFocus`.
- Sonuç satırı sürekli duran canlı bölge: `saving` "Saving…" (Spinner yok, buton zaten bekliyor), `saved` ikon + "Saved.", `failed` danger ikonu + cümle + yeniden basılabilir buton. "Saved." 1500 ms sonra KAYBOLMAZ, sonraki değişiklikte gider.
- Kaydederken alanlar kilitlenmez (yazılan kaybolmaz), buton bekler, ikinci gönderim olmaz (hazır; testle göster).
- Düzelen alanın hatası hemen kaybolur; yazarken yeni hata çıkmaz (hazır; testle göster).
- An: kaydedildi/başarısız için ses yok (yetişkin). 
- Hikâyeler: `Overview` (sınıf formu: ad, sınıf düzeyi, başlangıç günü, not), `Errors` (iki hata, üstte liste), `Saving`, `Saved`, `Failed`, `ServerError` (sunucu kodu geri çevirir).

## ErrorSummary (yalnız yetişkin)
- Danger çerçeveli değil danger ikonlu, sakin bir kutu: `fill.danger.subtle` zemin, ikon + başlık ("2 things to fix"), altında satırlar. Her satır bir butondur (48 px, aralık 8): alanın adı kalın, cümlesi yanında. Basınca alana gider.
- `role="group"` + `aria-labelledby`; odak başlığa gelir (`tabindex=-1`). Hata düzeldikçe satır listeden çıkar (hareket: `internal/moving.ts`/`layout` geçişi hazırsa onu kullan), son hata düzelince kutu kapanır, sayfa zıplamaz (yükseklik geçişi yok: solarken yerini bırakır).
- Çocukta çizilmez: `useAdultOnly('ErrorSummary', true)`.

## Test (en az)
Web: boş gönderim iki hatada listeyi gösterir ve odak listeye gelir; satıra basınca odak alana gider; alan düzelince yalnız o satır gider; tek hatada liste yoktur, odak alandadır; sunucu hatası alanına yerleşir; beklerken ikinci gönderim olmaz; reddedilen kayıtta yazılanlar durur; Enter gönderir; axe temiz; tr. Native: aynı akış, `announce`/`moveFocus` casuslarıyla.
