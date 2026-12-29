# Bileşen yazım kılavuzu

Yeni bir bileşen yazan kişi ya da yapay zekâ ajanı için. Bir bileşen iki platformda, testi ve belgesiyle birlikte biter. Yarım bileşen dışa aktarılmaz.

## Sıra

1. Bileşenin satırını oku: `docs/bilesen-matrisi.json`. Görev dosyasındaki yeri: `docs/BRIEF.md` 9. bölüm.
2. Prop tipini oku: `packages/core/src/components/X.ts`. Davranış hazırsa kancası `packages/core/src/logic/` içindedir. Metinleri `packages/core/src/messages/en.ts` ve `tr.ts` içindedir.
3. `docs/benchmark-duolingo.md` içinde "Bileşen yazarları için yapılacaklar" bölümündeki satırına bak: eğlenceli olacak ya da sakin kalacak yer orada yazar.
4. Web'i yaz, native'i yaz, testleri yaz, hikâyeyi ve belgeyi yaz.
5. `node scripts/check.ts X` temiz olana kadar düzelt.
6. Görüntüsüne bak: iki platform, açık ve koyu, 390 ve 1280 px. Testten geçmek yetmez.

Örnek alınacak bitmiş bileşenler: `Button` (basılan), `TextField` ve `NumberInput` (alan), `ListItem` (satır), `Card` (kap), `AnswerOption` ve `FeedbackBar` (soru), `Stamp` ve `SkillProgress` (pati ve damga), `CharacterStage` (Tofy). Zor olanlar: `Tabs`, `Dialog`, `Sheet`, `DropdownMenu`, `Slider`, `Toast`. Belgesi tam olan örnek `apps/docs/src/components/Tabs/`.

## Dosyalar

| Dosya | İçinde |
|---|---|
| `packages/react/src/X/X.tsx`, `X.css`, `X.test.tsx` | Web |
| `packages/react-native/src/X/X.tsx`, `X.test.tsx` | Native |
| `packages/tokens/tokens/component/x.json` | Bileşenin kendi token'ları |
| `apps/docs/src/components/X/X.stories.tsx` | İki platformda da çizilen hikâyeler |
| `apps/docs/src/components/X/X.doc.ts` | Belgenin verisi. Biçimi `apps/docs/src/doc.ts` |
| `apps/docs/src/components/X/X.rules.tsx` | Doğru ve yanlış örneklerin çizimi |
| `apps/docs/src/components/X/X.example.tsx` | Kopyalanacak örnek: varsayılan dışa aktarım `Example` |

Yalnızca bir platformda bulunan bileşende hikâye, kural ve örnek dosyası `.web.` ya da `.native.` ekiyle yazılır: `SkipLink.web.stories.tsx`. Yalnızca native bileşenin hikâyesi ana Storybook'ta yoktur; sayfası `X.mdx` ile açılır ve `PhonePage` çizer. Örneği: `PullToRefresh.mdx`.

**Dokunulmayan dosyalar.** Bunlar tek elden değişir; gereken değişikliği işin sonunda "istek" olarak yaz:

- `packages/core/**`, `packages/icons/**`, `packages/art/**`, `packages/motion/**`
- `packages/tokens/tokens/ref/**` ve `semantic/**`
- `internal/` içindeki var olan dosyalar. Ailen için yeni bir ortak parça gerekiyorsa yeni dosya aç: `internal/overlay.tsx`
- `index.ts` ve `styles.css`: `scripts/index.ts` klasörlerden üretir, `check` komutu kendisi çalıştırır
- Başka bileşenin klasörü

## Komutlar

```bash
node scripts/check.ts X Y            # dosya, ham değer, belge, tip, iki test, iki denetim
node scripts/check.ts X --only web   # yalnızca bir adım: types, raw, docs, web, native, audit, audit-native
node packages/tokens/build/build.ts  # token dosyası değişince
node scripts/shot.ts x--overview --out KLASÖR            # web: açık ve koyu, 390 ve 1280 px
node scripts/shot.ts x--overview --out KLASÖR --native --widths 390
node scripts/shot.ts x--default --out KLASÖR --press 'button' --one     # basılı an; --hover, --focus da var
```

- Denetim betikleri önizlemeyi kendileri derler ve iş bitince kapatır. Açık bir Storybook varsa onu kullanır: web 6006, native 6007.
- Bir komutun çıktısı uzunsa dosyaya yaz ve yalnızca `✗`, `FAIL`, `error` satırlarına bak.
- `check` ağır adımları sıraya koyar. Elle ağır komut koşacaksan başına `scripts/slot.sh` yaz.
- Görüntüler scratchpad'e yazılır, depoya değil.
- "Başka dosyalarda hata var" notu seni ilgilendirmez: aynı anda başkaları da çalışıyor. Hikâye başka bir dosya yüzünden açılmıyorsa yarım dakika bekle.
- Commit atma. Commit'i toplayan kişi atar.

## Kod dili

- Kod ve prop adı İngilizce, yorum ve JSDoc Türkçe. Yorum yalnızca kodun anlatamadığı nedeni yazar.
- Her prop'un tek cümlelik açıklaması vardır. Varsayılanı imzada görünmüyorsa (kitle ya da içteki parça belirliyorsa) etiketle yazılır: `@default child 'lg', adult 'md'`.
- Tekrarı kaldır, ama iki kullanımlık soyutlama açma. Kısa ve düz kod.
- `any`, `@ts-ignore`, sessiz `catch` yok. `eslint-disable` yanında nedeni yazar.
- Uzun çizgi (—) hiçbir metinde kullanılmaz.

## Web

```tsx
import type { ChipProps as CoreChipProps } from '@ds/core';
import { cx } from '../internal/cx.ts';
import { usePress } from '../internal/press.ts';
import type { WebProps } from '../internal/web-props.ts';

export interface ChipProps extends CoreChipProps, WebProps<HTMLButtonElement> {}

export function Chip({ children, selected, onPress, size = 'md', disabled, testID, className, id, ref }: ChipProps) {
  const { props } = usePress({ onPress, inactive: disabled, moment: 'select', ref, id });
  return (
    <button {...props} type="button" className={cx('ds-chip ds-press', className)} data-size={size} data-disabled={disabled || undefined} data-testid={testID} aria-pressed={selected} aria-disabled={disabled || undefined}>
      …
    </button>
  );
}
```

- **HTML anlamlıdır:** `button`, `a`, `ul`, `table`, `fieldset`, `nav`. `div` üstüne `onClick` konmaz.
- **`ref` bir prop'tur,** `forwardRef` yok. `testID` → `data-testid`.
- **Kapalı kontrol** `aria-disabled` alır ve odaklanır; yalnızca gerçek `<input>`, `<select>` ve `<textarea>` yerel `disabled` alır.
- **`aria-invalid` yalnızca `adult`:** ekran okuyucu onu "geçersiz" diye söyler, çocuğa öyle denmez. `useField` bunu kendisi yapar.
- **Etkisi olan mantık** (`useEffect`) son çaredir: değer çizimde hesaplanıyorsa orada hesapla.

### Stil

- Kök sınıf kebab ad: `ds-answer-option`. Parça `ds-answer-option__label`. Durum `data-*`.
- Varyant tek sınıfın içinde: `.ds-chip:where([data-size='sm']) { --_height: … }`. Özgüllük hep tek sınıf kalır; `!important`, iç içe seçici ve `@layer` yok.
- Özel değişken `--_ad`. Varyant yalnızca değişken değiştirir, kural tekrarlanmaz.
- Renk, ölçü, süre, eğri, köşe, katman sırası yalnızca `var(--ds-…)`. `0`, `100%`, `1fr`, `50%` serbest. Zorunlu bir istisna varsa üst satıra `/* token-dışı: nedeni */`.
- Yön mantıksaldır: `inline-size`, `padding-inline`, `inset-inline-start`.
- Gölge, gradyan, `filter`, `backdrop-filter` yok. Yükseklik zemin rengiyle anlatılır: `surface.canvas` → `default` → `raised` → `overlay`.
- Üzerine gelme `@media (hover: hover)` içinde; basılı tonun yarısıdır. Yalnızca üzerine gelince görünen bilgi yok.
- `@media (forced-colors: active)`: renkle anlatılan her durumun bir kenarı olur.
- Kırılım ekrana değil kaba bakar: `@container (min-width: token(breakpoint.md))`. Kap olan bileşen `container: ds-box / inline-size` alır. Kabın ve karelerin adı `ds-` ile başlar: paketlenirken marka adını önekten tanır, öneksiz ad kuralı sessizce düşürür.
- Sabit boyda taşma olmasın: `inline-size: var(--_size); max-inline-size: 100%`. Esneyen parçada `min-inline-size: 0`.
- Başka bileşenin kök sınıfını ezme. Onu bir kaba koy, kabı düzenle. İçindeki rengi değiştirmek için anlamsal değişkeni ez; bileşen token'ları ancak aynı öğede `data-theme` varsa yeniden hesaplanır.
- **Işıklı parça:** sarı, yeşil, mercan ya da kâğıt zeminli kart ve sonuçlanan şık koyu temada da açık temanın rengini taşır. Web'de zemini çizen öğeye `data-lit` ver; yazı rengini de o öğede yaz, yoksa dıştaki temanınkini alır. Native'de `useLitTokens(on)` kartın kendi rengini, `<Lit on>` içindekilerinkini verir; `PressBox` sağlayıcının dışında kalır, halkası çevrenin rengindedir. Tam ekran zemin ışıklı olmaz (0007).
- Bileşen CSS dosyası TypeScript'ten alınmaz.
- Basılan parça (`ds-press`) kenarını, tonunu ve seçim çizgisini kendisinde yazar: `--_line`, `--_pressed`, `--_within`, `--_state-…`. Bileşenin dış parçasında yazılan değer ona ulaşmaz; ortak kural onu keser ki içinde durduğu kartınkini almasın. Bunu denetçinin `lost` kuralı bulur.
- Kap olan bileşen (`container: ds-box / inline-size`) `contain-intrinsic-inline-size` satırından sonra `min-inline-size: 0` alır. Yoksa ızgaranın içinde daralmaz.
- Tam ekran boyu `min-block-size: var(--ds-screen-height, 100dvh)`. Çerçeve ve bölme içinde bu değişken yeniden verilir.
- `useAtLeast('lg')` web'de pencereye bakar ve sunucuda `false` döner. Yalnızca düzen seçerken kullanılır, bileşen kendi kabına bakar.
- `useAtLeast('md', 'height')` iki platformda da ekranın boyunu sorar. Yatay telefonda büyük çizim küçülür ya da yana geçer, ana buton görünür kalır.
- Alta yapışan çubuğun içi `var(--ds-bar-width, var(--ds-size-content-default))` genişliğinde durur. Bu değişkeni `SafeAreaScreen` verir: `width="wide"` ekranda çubuğun içi, içerikle aynı iki kenarda başlar ve biter.
- Alta yapışan her web bileşeni `usePinned` kullanır: çubuk kendi boyunu ölçer ve sayfaya bildirir, klavyeyle gelinen yer altında kalmaz.

### Hazır parçalar

| Parça | Ne yapar |
|---|---|
| `usePress` + `ds-press` | Basış, ses, titreşim, 48 px dokunma alanı, tetikleyici bağı. `--_pressed`, `--_radius`, `--_line` ister |
| `<span className="ds-state" data-visible>` | Durum rengi katmanı: `--_state-fill`, `--_state-border`, `--_state-line` |
| `data-lit`, native'de `Lit` ve `useLitTokens` | Koyu temada ışıklı kalan parça |
| `Mark` | Onay işareti: eğik gelir, düz oturur. `turn`: bir tur dönen ok |
| `EmblemGlyph` | Dört parmak ve yastık |
| `useField`, `FieldShell`, `FieldBox`, `ds-field__control` | Form alanının iskeleti |
| `useRoving` | Ok tuşuyla gezilen grup, tek Tab durağı. `at` verilirse durak hep seçilen öğedir (Tabs) |
| `useInterrupt` | Dokunuş süren hareketi son hâline getirir |
| `useReducedMotion` | Yalnızca JavaScript'in bilmesi gereken yerde. CSS bunu token'dan zaten alır |
| `SvgArt`, `playLottie` | Marka çizimi, Lottie |
| `TriggerProvider` | Açılan katman kendi butonuna bağlanır |
| `AnchoredLayer`, `ModalLayer` | Butona bağlı panel ve perdeli pencere: yer, odak, hareket, dar pencerede alttan panel |
| `Choice`, `ChoiceBox`, `ds-choices` | Kutu ya da daire, etiketi ve açıklamasıyla bir seçim satırı |
| `FieldAction` | Alanın içindeki küçük buton: temizle, göster, artır |
| `Notice` | Alert, Banner ve Toast'ın ortak kutusu |
| `MenuLayer`, `ds-options`, `ds-option` | Açılan seçenek listesi ve satırı. Menü, Select ve Combobox aynı satırı kullanır |
| `ListContext` | Liste kendi `ul`'unu çizdiyse içindeki satır `li` olduğunu bilir |
| `useLayer()` | `react-aria-components` katmanını sağlayıcının diline, moduna ve köküne bağlar: `{ ref, locale, root }` |
| `OverlayPreview` (`@ds/ui`) | Açık katmanı hikâyede sayfanın içinde çizer. Buton ile katmanı döndüren örnek `<Stack gap="xs">` ile sarılır |
| `useSection`, `SectionArrow`, `ds-section__panel` | Açılıp kapanan bölüm. Kapalı içerik sayfada aranınca bulunur |
| `useEdges(ref, yön)` | Kayan kutunun hangi yana devam ettiğini söyler |
| `useDragAway` | Kutuyu iterek kapatma: Sheet ve Toast |
| `moving(seçici, { opens, wraps })` | Sonradan gelen, giden ve yeri değişen öğenin hareketi. `opens`: kabın boyu da kayarak değişir, altındaki buton zıplamaz. `wraps`: satır değiştiren etiket öbürlerinin üstünden geçmez |
| `toStart`, `showInMiddle` | Parçayı yalnızca kendi kayan kutusunda görünür yapar. `scrollIntoView` kullanma: çerçevenin durduğu sayfayı da kaydırır |
| `SliderBox` | Slider ve RangeSlider'ın şeridi |
| `Scrubber`, `PlayButton`, `JumpButton` | Ses ve video oynatıcısının ortak parçaları |
| `WordFace`, `FaceBadge`, `Flip`, `LetterBox` | Oyunların kart yüzü, durum damgası, dönen kart, harf kutusu |
| `usePlaying(key, süre)` | Bir kez oynayan uzun hareket. Aynı `key` bir daha oynamaz |
| `Announce` | Ekran okuyucuya tek cümle |
| `Slide` | Seçilenin altında kayan zemin |
| `useDisabled(disabled)` | Kapalı bir `Fieldset` içindeki kontrol de kapanır |
| `useScope()` | Gövdeye çizilen katmana tetikleyicinin modlarını taşır |
| `useMoment()` | Anı isteyen işlev: sesi ve titreşimi oynatıcı verir |
| `ds-hidden` | Yalnızca ekran okuyucunun okuduğu yazı |
| `ds-fade`, `ds-rise`, `ds-settle`, `ds-slide-up`, `ds-turn` | Ortak anahtar kareler |

Native'de aynı adlı karşılıkları vardır. Ayrıca: `announce(text)`, `useAnnounceChange(text)` (butonun değiştirdiği değer okunur), `moveFocus`, `EmblemPrint`, `rise`, `settleFrom`, `slideUp`, `fade`. Gelen, giden ve kayan öğe `useMoves` ve `MovingGroup`, boyu kayarak değişen kap `Opening`, sırası değişen liste `useShuffle` alır. Kayan ekrandan bir yeri göstermesi `RevealContext` ile istenir: `reveal(parça)`, `reveal(parça, 'start')`, `reveal(parça, 'middle')`.

Davranışı zor olanlar `react-aria-components` alt yolundan gelir: `import { Select } from 'react-aria-components/Select'`. Hangileri olduğu ve kendi eklememiz gerekenler: `docs/decisions/0004-web-davranis-katmani.md`. Denenmiş örnekler `docs/olcumler/davranis-katmani/src/` içinde. RAC'ın `className` ve `data-*` durumlarını bizim sınıf adlarımızla kullan. RAC kendi olay adını kullansa da bizim prop adımız `onPress` kalır. Yeni bir alt yol alırsan `packages/react/vitest.config.ts` içindeki `behaviors` listesinde olduğuna bak; yoksa test sırasında "Vite unexpectedly reloaded" hatası çıkar.

`useControllableState` art arda gelen iki değeri de doğru sayar. Denetimli ve denetimsiz kullanım için başka bir şey yazma.

## Native

```tsx
import { Text } from 'react-native';
import { useFitItem } from '../internal/container.tsx';
import { PressBox, pressedState } from '../internal/press.tsx';
import { useTokens } from '../AppProvider/context.ts';
import type { NativeProps } from '../internal/native-props.ts';

export interface ChipProps extends CoreChipProps, NativeProps {}

export function Chip({ children, selected, onPress, size = 'md', disabled, testID, style, ref }: ChipProps) {
  const t = useTokens();
  const fitItem = useFitItem();
  return (
    <PressBox ref={ref} testID={testID} onPress={onPress} inactive={disabled} moment="select" pressedFill={t.chip.pressed} radius={t.chip.radius} touch={{ height: t.chip.height[size] }} {...pressedState(selected)} style={[fitItem, { minHeight: t.chip.height[size], backgroundColor: t.chip.fill }, style]}>
      …
    </PressBox>
  );
}
```

- Token `useTokens()` ile okunur: `t.space.md`, `t.type.body`, `t.motion.open`. Adlar deve yazımıdır: `answer-option` → `answerOption`, `not-yet` → `notYet`, `2xl` olduğu gibi. Sabit stil `StyleSheet.create`, token'lı stil satır içi ya da `createStyles`.
- **Yazı rengi miras alınmaz:** kap `InkContext` verir, yazı `useInk()` okur.
- **Başlık fontuyla yazılan yazı** stilini `useDisplayType(t.type.card.narrow)` ile alır, yoksa iPhone üstünü keser. React Native'in `enableIOSCompressedTextFrameAdjustment` ayarı aynı işi yapar ve kapalı gelir; bir sürümde açılırsa bu pay kaldırılır.
- **Dizinin içinde** kök öğe `useRowItem()` alır: yan yana dizide daralır, hizalı dizide kabını aşmaz. Yazısı kadar duran parça (çip, etiket, bağlantı) `useFitItem()`, yazılan kutu ve kaydırıcı `useWideItem()` alır. `fit-content` telefonda çalışmaz.
- **Kendi sınırı olan parça** `useUpTo(sınır)` alır. `width: '100%'` ile sayı olan `maxWidth` birlikte yazılmaz: iç içe dizide parça ekrandan taşar.
- **Satırda kalan yeri alan yazı** `restOfRow` alır, `flex: 1` almaz: hizalı kapta harfler alt alta iner. Sarılan satırda büyüyen yazıya `flexShrink: 0, maxWidth: '100%'` yazılır, yoksa satır bölünmez.
- **Kap kırılımı** `useAtLeast('md')`. Kendi kabını ölçen bileşen `useContainer()` ve `ContainerScope` kullanır. Web'de aynı ad pencereye bakar: ekranın düzenini iki platformda aynı yerde seçmek için karar, menünün ve geçişin dışında verilir.
- **Roller:** `role`, `aria-label`, `aria-selected`, `aria-checked`, `aria-expanded`, `aria-disabled`, `aria-busy`, `accessibilityHint`. Duyuru `announce(text)`, imleç taşıma `moveFocus(ref.current)`.
- **Dokunma alanı** `hitSlop`: `PressBox touch={{ width, height }}` kendisi hesaplar.
- **Hareket** Reanimated'in CSS motorunda, web'dekiyle aynı token'larla: durum değişince `transition(t.motion.state, 'opacity')`, ekrana girince `animate([rise(t.offset.enter), t.motion.open], [fade, t.motion.fade])`. Anahtar kareyi `fromTokens` içinde ya da modül düzeyinde kur; her çizimde yeni nesne hareketi baştan başlatır. `useSharedValue` yalnızca parmağı izleyen harekette. `setState` ile kare kare hareket yok.
- **Parmakla sürükleme** `react-native-gesture-handler` ile. Her sürüklemenin buton karşılığı bulunur.
- Kapsamda renk değişecekse `overrideColors(t, { 'text.soft': … })` ve `TokensContext`.
- **Yalnızca native'de olan parçalar:** `useSlide` ve `Slide` (kayan zemin), `SectionBody` (açılan bölüm), `useScreenReader()` (okuyucu açık mı), `Notice hug` (içeriği kadar geniş), `RowContext` (`true` yan yana, `'aligned'` hizalı, `'cell'` eşit pay, `'fill'` satırı doldurur), `FieldShell hug` (alan yazısı kadar durur).
- `GestureHandlerRootView` `ref` almaz: dışına `View` konur.
- Uygulamanın kökünde `SafeAreaProvider` bulunur ve fontlar yüklenmeden hiçbir şey çizilmez. Yazı ölçen bileşenler yanlış ölçer.
- Alt parçalar (`NavigationBar`, `ActionBar`, `FeedbackBar`) güvenli alan payını kendileri bırakır. Kendi kayan kutusu olan ekran `useScroller()` kullanır.
- **Kaydırma komutu** (`scrollTo`, `scrollToOffset`) boy ölçülünce verilir: `onLayout` ya da `onContentSizeChange`. Android, çizimle aynı anda verilen komutu içerik gelmeden çalıştırır ve komut boşa gider. Kaydırma çubuğu `useEdges` içindeki `scrolls` ile açılır.
- Ses ve video bağdaştırıcısı prop ile değil `AppProvider` ile gelir: `createAudio`, `createVideo`.
- Pencere açan bileşen `Modal` kullanır. `Modal` ayrı bir köktür: içine `InterruptArea` koy, bağlamlar kendiliğinden geçer. Güvenli pay `useWindowInsets()` ile okunur; ekranın içindeki `SafeAreaInsetsContext` payı sıfır gösterir.
- React Native Web görünümü bir önizlemedir. Native'de olmayan bir şeyi (örneğin `onMouseEnter`, CSS sınıfı) kullanma.
- **Telefonda dene:** `pnpm --filter @ds/mobile android` ya da `ios` hikâyeleri kendi emülatöründe açar (Android Studio ya da Xcode ister). `Native kanıt` iş akışı hepsini Android emülatöründe ve iPhone simülatöründe çizer; görüntüler `native-goruntuler` dalındadır, özeti `sonuc.json`.

## Token dosyası

`packages/tokens/tokens/component/x.json`. Biçimi `button.json` ve `answer-option.json` gibidir.

- Bileşenin ölçüsü, köşesi, boşluğu, zemini, kenarı ve yazısı burada adlanır. Böylece tek satır değişince iki platform birlikte değişir.
- **Renk** yalnızca anlamsal ada bağlanır: `{fill.primary.default}`. Ham renk yazılmaz, her modda aynı ad kullanılır.
- **Ölçü** anlamsal ada bağlanır: `{space.sm}`, `{size.control.md}`, `{radius.card}`. Karşılığı yoksa ham ölçeğe: `{ref.size.280}`. Sayı elle yazılmaz. Basamaklar: 2, 3, 4, 8, 12, 16, 20, 24, 28, 32, 40, 48, 56, 64, 72, 80, 96, 120, 128, 160, 192, 200, 240, 280, 320, 360, 400, 480, 560, 600, 640, 680, 720, 840, 960, 1280.
- Süre, eğri, geçiş ve yazı stili yalnızca takma addır. Çoğu bileşen `motion.*` adını doğrudan kullanır, kendi token'ını açmaz.
- Aynı ad iki dosyada geçemez, kullanılmayan token açılmaz.
- Metin ve zemin çiftleri `packages/tokens/tokens/contrast.json` içinde ölçülür. Yeni bir çift açtıysan istek olarak yaz.
- Derleme kural çiğnenince durur ve dosyanı söyler.

## Hareket

Ağır kalkar, hızlı basar, iz bırakır.

| Ne | Token |
|---|---|
| Basış | `motion.press-in`, `press-out`, `trace` (hazır, `ds-press` ile gelir) |
| Durum rengi | `motion.state` |
| Belirme | `motion.fade` |
| İşaret | `motion.check` |
| Topuz | `motion.toggle` |
| Yerine oturma | `motion.place` |
| Panel, liste | `motion.open`, `close` |
| Kayan seçim zemini | `motion.slide` |
| Alttan panel | `motion.sheet` |
| Ekran | `motion.screen` |
| Çubuk | `motion.progress` |
| Kart dönüşü | `motion.flip`, `flip-small` |
| Parmak | `motion.emblem-lift`, `emblem-press`, `emblem-settle` |
| Damga | `motion.stamp-lift`, `stamp-press`, `stamp-ring` |
| Sırayla gelme | `delay.segment`, `pair`, `bar`, `letter`, `step` |

- Yalnızca `transform` ve `opacity` canlanır. Yükseklik, genişlik, renk ve `clip-path` canlanmaz. İki yazılı istisna vardır, nedeni satırın üstüne yazılır: boyu içeriğiyle değişen kap (`opens`, `Opening`) ve yerinde duran parçanın boyası ([0011](decisions/0011-hareket-ve-tofy.md)).
- Sonradan gelen parçanın altında başka bir şey duruyorsa yeri birden açılmaz: alttaki buton parmağın altından kaçar.
- `settle` eğrisi yalnızca konum, dönme ve boyutta; `opacity` ile kullanılmaz.
- Giren parça iki animasyonu birlikte alır: `animation: ds-rise var(--ds-motion-open), ds-fade var(--ds-motion-fade)`. Azaltılmış harekette ilki 0 ms olur, 150 ms'lik belirme kalır. `both` yazma: hareket bitmiş sayılmaz, testler ve denetim beklemede kalır. Gecikmeli hareket `backwards`, zincirin sonraki halkaları `forwards` alır.
- Anahtar karenin içindeki eğri `token(ease.press)` diye yazılır. Chromium orada `var()` okumaz.
- Çıkışı da düşün: `usePresence(isOpen, exitDuration)` parçayı kapanışı bitene kadar sayfada tutar.
- Hareket dokunmayı bekletmez. Uzun süren hareket `useInterrupt` ile son hâline geçer.
- Titreme, zıplayarak dikkat çekme, sonsuz döngü (Tofy'nin nefesi ve yükleme dışında), kırmızı parlama ve her doğruda konfeti yok.
- Yetişkin ekranında işaretler eğik gelmez, bunu `tilt.mark` yapar; bileşen kitleyi sormaz. Damga her yerde eğiktir: eğim onun kendi biçimidir.

## Ses ve titreşim

Bileşen ses ya da titreşim adı vermez, bir **an** ister. Görüntü, ses ve titreşim aynı anda oradan başlar. Hangi anın hangi dosyayı çaldığını marka söyler; karşılığı olmayan an sessiz geçer ([0016](decisions/0016-an-ve-oynatici.md)).

| İş | An |
|---|---|
| Ana buton | `press` |
| Öbür butonlar, bağlantı, satır | `tap` |
| Şık, seçilebilir kart, sekme, kutu | `select` |
| Geri | `back` |
| Anahtar | `switch-on`, `switch-off` |
| Kaydırıcının adımı, sürüklenen kart | `step` |
| Basılı tutunca açılan menü | `hold` |
| Kelimeyi çalan buton | `listen` |
| Geri alınamayan işin onayı, yetişkinde | `danger` |
| Kart çevirme, eşleşme, harf, nesne | `card-flip`, `match`, `letter`, `object-found` |
| Damga, dolan parça, mürekkep | `stamp`, `skill-reading`…, `ink` |
| Doğru, henüz değil, ipucu | `correct`, `not-yet`, `hint`. `FeedbackBar` ister, şık istemez |

- Basılan parça anı prop ile alır: `usePress({ moment: 'select' })`, `<PressBox moment="select">`.
- Basıştan sonra gelen an `useMoment()` ile istenir ve hareketin vurduğu kareyi bekler. Süreler `packages/core/src/logic/timing.ts` içindedir, token'dan üretilir.
- Kendiliğinden olan ve kaydırılan hiçbir şey titremez.
- Sesin söylediği her şey ekranda da görünür.

## Görünüş

TofyGo bir yolculuktur: büyük tek renkli yüzeyler, köşeden taşan dev pati izi, kalın ve sıcak başlık, sade beyaz kart. Bileşen küçük kutucuklarla dolu bir panel gibi görünmez.

- **Boşluk cömerttir.** Kart içi 24, kart içindeki satırlar 16, kartlar arası 32, bölümler arası 48. Adları sırayla `space.md`, `sm`, `lg`, `xl`. Bir seçimin basılan kartları tek gruptur, 16 px arayla durur.
- **Biçimi marka seçer.** Tek satırlık buton ve alan `shape` alır; web'de `usePill(shape)` sınıfı, native'de `usePill(shape, boy, köşe)` köşeyi ve yan payı verir. Köşeyi elle yazma, hikâyeye `Pill` örneği ekle.
- **Tek vurgu.** Ekranda en fazla bir Street Light alanı ve tek ana buton.
- **Biçim pati izinden gelir:** yastık gibi yumuşak zemin, parmak gibi damla, damga gibi hafif eğim. Yeni bir süs uydurma.
- **Durum hep üç şeyle anlatılır:** ikon ya da biçim, kelime ve renk. Gri tonda da ayırt edilir.
- **Yazı** Atkinson. Baloo yalnızca ekran başlığında ve kart adında (`type.display`, `title`, `card`). Öğretilen kelime, soru, buton ve sayı Atkinson.
- **Beyaz yazı** yalnızca Passport ve Night Train üstünde. Sarı ve yeşil üstünde Night Train.
- **Yok:** emoji, ince çizgi ikon, gölge, gradyan, çocuk ekranında kırmızı, kabarık buton, dönen halka, parlayan iskelet, kilit simgesi, yüzde (çocukta), can ve seri sayacı.
- **Tofy** `CharacterStage` ile gelir ve soru cevaplanmadan önce, raporda, hata ve silme uyarısında görünmez. Çocuk konuşurken onu `SpeakButton` getirir: dinler, yüzü cevabı göstermez.
- **Yetişkin ekranı** aynı dildedir ama sakindir: daha sık yerleşim, eğim yok, karakter yok.

## Metin

- Sabit metin bileşene yazılmaz: `useMessages(XTexts)`. Eksik metin varsa istek olarak yaz.
- Çocuk ekranı İngilizcedir. Cümle en çok 8 kelime, ekranda en fazla bir ünlem. "wrong", "lost", "fail", "hurry", "perfect" ve benzeri yok.
- Örnek veri açıkça örnektir ve gerçek kişi, okul ya da şirket adı taşımaz: "Deniz", "Class 4B", "name@example.com". Hikâyede sahte istatistik, yorum ve başarı oranı yok.

## Hikâye

```tsx
import { chipSizes } from '@ds/core';
import { Chip, Stack } from '@ds/ui';
import type { Meta, StoryObj } from '../../story.ts';

const meta = {
  id: 'chip',
  title: 'Bileşenler/Eylem/Chip',
  component: Chip,
  args: { children: 'Animals' },
} satisfies Meta<typeof Chip>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
/** Bütün görünümler, boylar ve durumlar. */
export const Overview: Story = { render: () => <Stack gap="lg">…</Stack> };
```

- Aynı dosya iki platformda da çizilir. `div`, `className`, `style` ve HTML öğesi yok; düzen `Stack`, `Card`, `Surface`, `Text` ile kurulur.
- `id` kebab ad, `title` `Bileşenler/<matristeki grup>/<Ad>`.
- İlk hikâye en sade hâlidir. Her anlamlı durum kendi hikâyesi olur. `Overview` bütün görünüm, boy ve durumları tek ekranda gösterir.
- Yalnızca yetişkin bileşeninde `parameters: { audience: 'adult' }`. Kenardan kenara duran bileşende `parameters: { bleed: true }`. Kabını doldurmayan küçük bileşende `parameters: { center: true }`: belge sahnesinde ve kural çizimlerinde ortada durur. Öbürleri sahneyi doldurur.
- Açık katman (Dialog, menü) hikâyesinde açık hâli de gösterilir.
- Denetçinin bir kuralı bu hikâyede geçersizse nedeni yazılır: `parameters: { audit: { ignore: ['target'], why: '…' } }`. Kolay yol diye kullanılmaz. `previewOnly: true` kuralı yalnızca native önizlemede kapatır.

## Belge

`X.doc.ts` yalnızca veridir ve Türkçedir. Aynı veri Storybook sayfasını, kitabı ve yapay zekâ araçlarını besler. Biçimi `apps/docs/src/doc.ts` içinde, tam örneği `Button.doc.ts`.

`node scripts/check.ts X --only docs` şunları arar:

- **Davranış** bölümünde dört konu şarttır: "Dar kap", "Uzun metin", "Boş hâl", "Hata hâli". Bileşende yoksa nedeni yazılır: "Yoktur: …".
- **Boy tablosu** token'lardan kurulur. Boyu token'a bağlı yeni bileşen `apps/docs/src/doc/sizes.ts` içindeki sütunlarla eşleşir.
- **Hâl sırası** (duran, üzerinde, basılı, odaklı, kapalı, bekleyen) bileşenin kendi stilinden çizilir. Basılan ya da yazılan yeni bileşen `apps/docs/src/doc/states.ts` listesine eklenir.
- **Hareket anının** her token'ı vardır; belgedeki kod o token'lardan kurulur.

Sayfanın çizimleri gerçek bileşenden ve koddan üretilir. Elle çizim, ekran görüntüsü ve elle tutulan liste yoktur; yeni bileşen bunları kendiliğinden alır:

| Sayfadaki parça | Nereden gelir | Yazarken |
|---|---|---|
| İlk ekran | `when`, `whenNot` ve ilk hikâye | Satır kısa olsun. Örnek ile "ne zaman" 390×844 ve 1280×800 ekranda kaydırmadan görünür |
| Parçaları (`anatomy.tsx`) | `anatomy.parts` | `selector` o parçayı çizen öğeyi gösterir. Aynı seçiciler ölçü çiziminde ve token izinde de kullanılır. Sığmayan çizim küçülmez: önce bütün satırı alır, sonra yana kayar |
| Ölçüler (`measure.tsx`) | Çizilmiş bileşen tarayıcıda ölçülür, token adı o özelliği yazan kuraldan okunur | Ölçülecek kutusu olmayan bileşen nedenini `measure-read.ts` içindeki `unmeasurable` listesine yazar |
| Tek bakışta (`glance.tsx`) | Prop tipleri, `sizes.ts`, `states.ts` | `variant`, `tone`, `status`, `kind`, `state` satır olur. Cümlesi olmadan çizilmeyen değer `looks.ts` içine eklenir |
| Token izi (`token-trace.tsx`) | Bileşenin stilindeki `var(--ds-…)` ve `meta.json` | Değer token'dan okunuyorsa zinciri de görünür. `--_ad` ara değişkenleri izlenir |
| Ekran sayfasında Parçaları göster (`screen-parts.tsx`) | Canlı ekrandaki `.ds-<ad>` öğeleri tarayıcıda ölçülür | Ayrıca yazılmaz. Öğe başka bir sınıf taşıyorsa ya da sınıfını iki bileşen paylaşıyorsa yolu `screen-ways.ts` içine eklenir |
| Ses ve titreşim (`moments.tsx`) | Koddaki `moment('…')`, `usePress({ moment })` ve `moment="…"`; süreler ses listesinden | Ayrıca yazılmaz. Anı bir `use…` kancası istiyorsa örnek (`X.example.tsx`) o kancayı kullanır |
| Harita, Bağlar (`graph.ts`, `lineage.tsx`) | İçe aktarmalar ve stiller | Paylaşılan iç parça `internal/ad.tsx` ya da `internal/ad.css` dosyasıdır; araç işlevleri haritaya girmez |
| Kod (`code.tsx`) | `X.example.tsx` | Geniş yerde iki platform yan yana, darda sekmedir. Öbüründe bulunmayan satır işaretlenir |
| Kitabın duvarındaki ve aramasındaki resim (`kesimler.ts`) | İlk hikâyenin kitaptaki kapağı | Görünecek yerin satırını `node scripts/kitap.ts --check` ölçer, tabloya elle eklenir. Satır yokken yerinde bölümün damgası durur |

Sayfaya kendi bölümünü ekliyorsan:

- `<Section id title short>`: `id` kalıcı bağlantıdır (`#kod`), değişmez. `short` yapışkan gezintide yazan addır, en çok iki kelime.
- İkincil ayrıntı `<More title>` içine girer. Kapalıyken de sayfada aranınca bulunur. Telefonda uzayan liste `<Folded>`, uzun sahne `<Peek>` ile kısalır.
- Token adı `<TokenLink id>`, sayfa adı `<DocLink to>` ile yazılır. Denetim, bağlantının gittiği yerin var olduğuna da bakar.
- Prop açıklaması adını tekrar etmez. `align` için "Yazının hizası." yazmak boş satırdır; hangi değerin ne zaman seçileceği ya da verilmeyince ne olduğu yazılır.

Metinde:

- Hiç kod bilmeyen bir ürün yöneticisi de anlasın: kısa cümle (en çok 22 kelime), düz kelime. Önce ne olduğu, sonra nedeni.
- "Ne zaman kullanılmaz" satırı yerine ne kullanılacağını söyler.
- **Doğru ve yanlış** en az üç çift. Gerçek hata olur, karikatür olmaz: bu sistemi kullanan birinin gerçekten yapacağı yanlış. `why` nedenini anlatır, kuralı tekrar etmez.
- `says` ekran okuyucunun söylediği cümledir: "Continue, button".
- Kuralın farkı yalnızca geniş kapta görünüyorsa (tablo sütunları, sayfa yolu) `rules` satırına `wide: true` yazılır. İki çizim alt alta, geniş durur.
- Doğru ile yanlış çizim gözle ayrılmalıdır. Fark yalnızca erişilebilir addaysa altına duyulan cümle yazılır: `Heard: Report day, December 2026`.
- Kural bir yetişkin ekranını anlatıyorsa `rules` satırına `audience: 'adult'` yazılır. Çizim o kitlenin boyları ve renkleriyle gösterilir; çocuk görünümünde yetişkin içeriği kalmaz.
- `X.rules.tsx` her kuralı gerçek bileşenlerle çizer. Çizim küçüktür (en çok 320 px genişlik), yalnızca o farkı gösterir.
- `X.example.tsx` gerçek bir kullanımdır: durum yönetimiyle birlikte, kopyalanınca çalışır. `@ds/ui` içe aktarması belgede web ve native paket adına çevrilir. HTML öğesi içermez.

## Testler

**Web** (`vitest`, gerçek tarayıcı). Kalıp `Button.test.tsx`. **Native** (`jest`, `@testing-library/react-native`). Kalıp `react-native/src/Button/Button.test.tsx`.

Her bileşende, varsa:

- Fare ve dokunma, klavye (Tab, Enter, Boşluk, ok tuşları, Esc), odağın nereye gittiği
- Rol, ad ve durum: ekran okuyucunun söylediği
- Kapalıyken ve yüklenirken iş yapmadığı
- Denetimli ve denetimsiz kullanım
- Yarıda kesme: hareket sürerken dokunuş
- Ses ve titreşim adı
- Boy: `getBoundingClientRect().height` ölçekle aynı, dokunma alanı en az 48 px
- Bütün durumlarda `expectNoAxeProblems` (web)

Test bir kuralı anlatır ve adı Türkçe bir cümledir: "ilk yanlışta doğru şık açılmaz". Uygulamanın iç ayrıntısını sınama. Hareketi sınarken süre bekleme; sonucu bekle. Geçmeyen testi silme ya da gevşetme: ya kod ya test yanlıştır, hangisi olduğunu bul.

## Bitti saymadan önce

- [ ] `node scripts/check.ts X` temiz, konsol uyarısı yok
- [ ] Web ve native görüntüsü yan yana aynı: açık ve koyu
- [ ] 390 px'te rahat, 1280 px'te gereksiz uzamıyor
- [ ] Basınca, seçince, açılınca ne olduğu hissediliyor
- [ ] Gri tonda durumlar ayırt ediliyor
- [ ] Uzun Türkçe etiket ve tek harf bozmuyor
- [ ] Belge kendi başına anlaşılıyor
- [ ] İki platformda prop adları ve davranış aynı; ayrılan yer belgede yazıyor

## Ekran kurarken

Örnekler `apps/docs/src/screens/` içindedir. Hepsi tek dosyadır ve iki platformda çalışır.

- Dış kap `SafeAreaScreen`. Yetişkinin geniş ekranında `width="wide"`.
- Alttaki ana iş `footer` ile verilir: `ActionBar`, `FeedbackBar` ya da `NavigationBar`.
- Telefon ve geniş ekran düzeni aynı öğe ağacıyla kurulur, yalnızca dizilişi değişir. İki ayrı ağaç yazılırsa telefon çevrilince ekran yeniden kurulur: odak, açık bölüm ve yarım kalan yazı gider.
- Şıklar ekranın ortasında duruyorsa ya da kalan yeri dolduruyorsa (`size="fill"`) `FeedbackBar`'a `keepSpace` verilir. Çubuk kapalıyken de yerini tutar, gelince şıklar kıpırdamaz.
- Sorudan soruya geçerken `useAnswerFlow({ questionId })` verilir, `key` gerekmez.
- Lila ve renkli yüzeyde ikinci iş `quiet` butondur. Ana buton yine tektir.
- Tofy'nin karesinde saydam pay vardır. `sm` Tofy'nin yanında `Stack gap="none"` kullanılır.
- Dil seçeneğinde `lang` verilir. Ekran okuyucu her adı kendi diliyle okur.
- Sürükle bırak her zaman butonla da yapılır.

## Daha önce yapılmış hatalar

- Esnek kutudaki yazıya `min-inline-size: 0` verildi, iki kat yazıda kelime harf ortasından bölündü. Doğrusu: kaba `flex-wrap: wrap`, yazıya `flex: 1 1 0%; min-inline-size: auto; max-inline-size: 100%`. Yazının kabı ızgaraysa `minmax(0, 1fr)` en uzun kelimeyi gizler, `flex-direction: column` kullanılır. Alta inecek yer yoksa `internal/whole.tsx` yazıyı küçültür. `node scripts/audit.ts --rules word` ölçer.
- Native'de sarılan satırın hücrelerine taban 0 verildi (`flex: 1`), ikinci satır kabın dışına düştü. Hücreler sığmıyorsa her birine kendi en az eni `width` ile verilir (`NavigationBar`).
- Native'de ölçüden gelen genişlik `flexBasis` ile verildi, ilk düzenden sonra okunmadı. `width` ile verilir (`internal/container.tsx`, `equalPart`).
- Yan yana dizinin ortak kuralı değişti, birim testleri geçti, dört bileşenin görünüşü bozuldu: avatar bir noktaya indi, kapalı taşın kenarı kayboldu. Ortak bir kural değişince bütün hikâyelerin önceki ve sonraki görüntüsü karşılaştırılır (`scripts/visual.ts`), birim testi yetmez.
- Sayı ile birimi iki satıra düştü ("10 / MB"). Araya bölünmez boşluk (`\u00a0`) konur.
- Sekmenin kimliği gösterilen addan üretildi. Addaki boşluk `aria-controls`'u bozdu: kimlik sıra numarasıyla kurulur.
- Küçük boyun dokunma alanı kayan bir kutuda kesildi. Pay kutunun kendi dolgusuna konur.
- `useLocale()` metin vermez, dil verir. Metin `useMessages(XTexts)` ile gelir.
- Aynı token adı iki türde kullanıldı (yazı ve renk), derleme durdu.
- `toHaveTextContent('…')` metnin tamamını ister. Bir parça aranıyorsa `element().textContent` okunur.
- Kapsamda anlamsal değişken ezildi ama bileşen token'ı değişmedi: aynı öğede `data-theme` yoktu.
- Native'de `flexBasis: 0` alt alta dizide parçayı sıfır yüksekliğe indirdi, kartlar üst üste bindi.
- Native'de her çizimde yeni anahtar kare nesnesi kuruldu, hareket her çizimde baştan başladı.
- `settle` eğrisi `opacity` ile kullanıldı; değer 1'i aşınca göz kırptı.
- Yükleme yazısı butona sığmadı: yeri baştan ayrılmamıştı.
- Odak halkası dokunuşta da göründü: `:focus` yerine `:focus-visible`.
- Test yalnızca bileşenin çizildiğini sınadı ve bozuk klavye davranışı geçti.
- Native `animate()` gidip gelen hareketi bilmez: `alternate` yerine `'0%'`, `'50%'`, `'100%'` kareleri yazılır.
- Native'de ham bir `paddingHorizontal: 2` denetimden döndü: ölçü her zaman token'dan gelir.
- axe, belirme bitmeden koştu ve yarı saydam yazıda kontrast hatası verdi. Test önce hareketin bitmesini bekler.
- Gizli yazı komşusuyla birleşip okundu ("lettersdone"). Gizli parçanın başına ve sonuna noktalama konur.
- `react-aria/private/live-announcer/LiveAnnouncer` özel bir yoldur. React Aria yükseltilince önce bu satır denenir.
- jest'te `getByRole` yalnızca `accessible` öğeyi bulur; grup için `getByLabelText`, açık katmanın içi için `includeHiddenElements: true` gerekir.
