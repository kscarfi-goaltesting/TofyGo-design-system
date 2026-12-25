# 0017. Hap biçim: tek değerle bütün kontroller

**Durum:** Geçerli (25 Aralık 2026). Gerekçesi [son tur dosyasının](../SON-TUR.md) 4. bölümüdür: "bir klon tek değerle baştan sona hap olabilir."

## Sorun

Kontrollerin köşesi bileşenlerin içine dağılmıştı. Yuvarlak köşe isteyen bir marka on beş bileşenin token'ını ayrı ayrı değiştirmek zorundaydı. `IconButton` içindeki `round` prop'u da aynı işi başka bir adla yapıyordu.

## Karar

Kontrolün iki biçimi vardır: `shape="rounded"` ve `shape="pill"`. Hangisinin geçerli olduğu sırayla şuradan bulunur:

1. İçinde durduğu grup (`ButtonGroup`): bir grupta iki biçim karışmaz.
2. Kendi `shape` prop'u.
3. Markanın seçtiği: `brands/<ad>/brand.json` içindeki `"shape"`.

TofyGo'nun değeri `rounded`: ekranları bugünkü köşesinde kalır.

| Kural | Neden |
|---|---|
| Köşe 9999 değil, tek satırlık boyun yarısıdır | Yazı ikinci satıra inince kutu yumurtaya dönmez, köşesi aynı kalır |
| İki yana boyun sekizde biri kadar pay eklenir (`pill.room`) | Yuvarlak uç yazıya yaklaşmaz |
| Uçtaki buton ve ok yarım dairenin merkezindedir | İçteki köşe dıştakiyle eş merkezli olur, alt alta alanlarda aynı çizgide durur |
| Biçim boyu değiştirmez | Aynı satırdaki kontroller aynı yükseklikte kalır |
| Hap sekmelerde alt çizgi yerine dolu bir zemin kayar | Alt çizgi yuvarlak uçta havada kalıyordu. Zemin, alt menününkiyle aynı tondadır |

**Biçimi alanlar:** Button, IconButton (hapı dairedir), SegmentedControl, Tabs, Pagination, TextField, SearchField, PasswordField, NumberInput, PinInput, Select, Combobox, DatePicker, TimePicker ve Skeleton'ın buton hâli.

**Prop almadan markayı izleyenler:** NumberPad, AudioButton ve SkipLink. Bunların tek bir ekranda iki ayrı biçimi olmaz.

**Hap olmayanlar:** AnswerOption, Textarea, TagInput ve çok satırlı her alan. İki satırlık yazı yuvarlak ucun içine girer. Takvim günü, liste satırı ve bağlantı da kendi köşesinde kalır.

## Ad değişikliği

- `IconButton` içindeki `round` kalktı. Yerine `shape="pill"` yazılır.
- `Skeleton` içindeki `shape` artık `kind` adını taşır (`text`, `button`, `image` ve öbürleri). `shape` bütün kontrollerdeki anlamıyla kaldı.

İlk sürümden önce olduğumuz için eski adlar yaşatılmadı.

## Denetim

- Şekli alan her bileşenin genel bakış hikâyesi bir kez de hap çizilir (`--pill`). Kontrast, dokunma alanı, taşma ve görsel karşılaştırma onu da denetler.
- `packages/react/src/internal/pill.test.tsx` ve native eşi köşeyi, payı, iki satırı, eş merkezliliği ve grubu ölçer.
- Deneme markası Pırpır baştan sona haptır; bütün testler onunla da koşar.
