# Oynatıcı paketi: ses, titreşim, müzik (SON-TUR §6)

Önce `brief/ortak.md`, sonra `docs/SON-TUR.md` 155-220. satırlar, sonra bu dosya. Sonra `packages/core/src/logic/{effects,sound-gate,speech,celebration-timeline}.ts` ve `packages/brand/src/names.ts`.

## Yapılmış olan (dokunma, üstüne kur)
Bileşenler ses ve titreşim değil **an** ister: `useMoment()` → `moment('correct')` süreyi (ms) döndürür, `moment(null)` süren anı keser. Çekirdekte `Player { play(moment): number; stop?(): void }`, `PlayerContext`, sağlayıcıda `<AppProvider player={player}>`. Kapı `soundGate` (`word`, `recording`) kelime ve kayıt sırasında bütün anları durdurur. An adları `momentNames` (42 ad), sesi olmayanlar `silentMoments`. Bütün bileşenler çevrildi, testleri geçiyor.

## Yapılacaklar

### 1. `packages/player` = `@ds/player`
Girişler: `.` (web), `./native` (React Native: expo-audio ve expo-haptics **eş bağımlılık**), `./music` ve `./native/music` (istendiğinde yüklenen müzik), `./recorder` (test). Bileşen paketleri bunu içe aktarmaz.

```ts
const player = createPlayer({ settings?: Partial<PlayerSettings>, onSettingsChange?: (s) => void });
player.play(moment): number      // duyulacak ses süresi (ms), hiçbir şey çalmadıysa 0
player.stop(): void              // süren sesi 60 ms'de söndürür, bekleyen titreşimi bırakır
player.settings                  // { get, set, subscribe, preview(kanal), channels }
```
- `PlayerSettings = { effects: boolean; haptics: boolean; music: boolean }`, **üçü de varsayılan kapalı**. `channels`: bu cihazda çalışan kanallar (Safari'de `haptics` yok). `preview('effects')` kanal kapalıyken de kısa bir örnek çalar. Arayüzün adı `SoundSettingsStore`, `packages/core/src/logic/effects.ts` içinde benim yazdığım tip; ona uy (aşağıda).
- **Tek zaman çizgisi:** ses ile titreşim aynı çağrıda başlar. Titreşimin vuruşları (`at`, ms) sesin içindeki vuruşlarla ≤25 ms aynı yerdedir. Ses Bluetooth'ta gecikirse titreşim beklemez.
- **Tek efekt, öncelik:** konuşma (`your-turn`, `recorded`) > sonuç (`correct`, `not-yet`, `hint`, `match`, `object-found`) > kutlama (`task-done`, `city-done`, `stamp`, `skill-*`, `ink`, `passport-open`, `app-open`, imzalar) > dokunuş ve kalan hepsi. Eşit ya da yüksek gelen öncekini ~40 ms sönmeyle keser; düşük gelen çalmaz ve 0 döner. Aynı an 60 ms içinde yinelenirse ikincisi yok sayılır (ilkinin süresini döndürür). Öncelik ve süreler token ya da tek yerde adlı sabit.
- **Kapı kapanınca** (`soundGate` kelime ya da kayıt) süren efekt söner, titreşim bekleyenleri bırakılır.
- **Önceden yükler, yeniden kullanır.** Web: tek `AudioContext`, ilk kullanıcı dokunuşunda `resume`, `AudioBuffer`lar bellekte, her çalışta yalnız `AudioBufferSourceNode`; `latencyHint: 'interactive'`. Ses dosyaları `effects` açılınca yüklenir, kapalıyken ağdan hiçbir şey inmez. Yüklenmemiş ses beklenmez: o an sessiz geçer, titreşim yine verilir. Native: her dosya için bir `createAudioPlayer`, yeniden kullanılır, `remove()` ile bırakılır.
- **Native bilgisi (ölçüldü):** iOS'ta `seekTo` zaman alır, bitmeden gelen `play` yutulur, yüklenmemiş seste `seekTo` çökertir. Android'de bitişte `playWhenReady` true kalır ve sarınca kendiliğinden çalar; önce `pause`, sonra `seekTo(0)`. `createAudioPlayer` kendiliğinden bırakılmaz. Var olan çözüm: `apps/mobile/src/adapters/audio.ts`.
- Çeşitli sesler (`correct` 4, `character-walk` 4) sırayla döner; art arda aynı dosya çalmaz.
- Cihazın sessiz modu: efekt ve müzik uyar (`playsInSilentMode: false`), **kelime uymaz**. Oysa `setAudioModeAsync` bütün uygulama içindir. Çözümü araştır (expo-audio 58.0.12'nin tipleri `node_modules` içinde; `interruptionMode`, oynatıcıya özel ayar var mı?). Olmuyorsa dürüstçe yaz ve en güvenli davranışı seç: kelime her zaman duyulur.
- Safari, sunucu, eski tarayıcı, `AudioContext` yok, `vibrate` yok: sessizce atlanır, hata atmaz.
- `prefers-reduced-motion` sesi kapatmaz.

### 2. Titreşim markanındır: `brands/<id>/haptics/haptics.json`
Şemalı; `pnpm marka` denetler (bilinmeyen an, sırasız vuruş, bilinmeyen stil derlemeyi durdurur). Dosya yoksa marka titremez. Yapı: his adları ve hangi anın hangi hissi istediği:

```json
{ "feels": { "press": { "web": [[0,14]], "ios": [[0,"rigid"]], "android": [[0,"virtual-key"]] } }, "moments": { "press": "press" } }
```
(`[at, süre]` web; `[at, stil]` iOS ve Android.) iOS stilleri expo-haptics'in belgelenmiş anlamıyla (`selection`, `light|medium|heavy|soft|rigid`); **`error|warning|success` bildirimleri çocuğa kullanılmaz**, hiçbir his onları kullanmasın. Android yalnızca `performAndroidHapticsAsync` sabitleri (hazır eylem sabitleri); `impactAsync` Android'de uğuldar, kullanma. Özel Core Haptics deseni expo-haptics'te yok: desen zamanlı vuruş dizisidir; bunu karara yaz.

TofyGo'nun hisleri (kurduğum dil; değerleri dene, gerekçesiyle ayarla):
| His | Anlar | Vuruşlar (ms) |
|---|---|---|
| tick | select, step, letter, card-flip, tap, back | 0 çok hafif |
| toggle-on / toggle-off | switch-on / switch-off | 0 çok hafif; Android'de kendi sabitleri |
| press | press | 0 net, kısa |
| hold | hold | 0 net ama press'ten ayrı (basılı tutma kabul edildi) |
| correct | correct, match, object-found | 0 hafif, ~110 güçlü (sesin iki notası; match ve object-found'un vuruşlarını ölç, uymuyorsa ayrı his ver) |
| not-yet | not-yet | 0 tek, yumuşak, yuvarlak (iOS `soft`); press'ten ve uyarıdan ayrı |
| segment | skill-* (dördü aynı), character-high-five | 200 yumuşak basış (high-five'ta 0) |
| stamp | stamp | 0 ağır, tok |
| task-done | task-done | 0 hafif, 160 hafif, 320 ağır |
| city-done | city-done | 760 ağır, 1080, 1232, 1380, 1536 hafif, 1700 güçlü |
| turn | your-turn, recorded | 0 birer tık |
| danger | danger | 0 tek net, ses yok |
Titremeyenler: screen-change, notice, hint, ink, passport-open, listen, öbür character-*, app-open, imzalar. "Kendiliğinden olan hiçbir şey titremez."

`packages/tokens/tokens/semantic/other.json` içindeki `haptic` grubu ve okuyanları kalkar (`packages/tokens/build/css.ts:26`, `scripts/ai.ts:9,162`, `scripts/lib/ai-catalog.ts:449`, `apps/kitap/src/sayfalar.ts:364`, `apps/docs/src/pages/Sound.tsx`). İki kaynak kalmaz.

### 3. Sesler `@ds/motion`'dan `@ds/player`'a taşınır
`packages/brand/build/motion.ts` ses kısmı → `packages/brand/build/sound.ts` → `packages/player/generated`. `packages/motion`'daki `loadSound`, `sounds`, `./sound/*`, `./native/sounds`, `manifest.json` `sounds` kalkar; eski ad yaşatılmaz. `sounds.json` satırlarına isteğe bağlı `beats: number[]` (ms, ses içindeki duyulan vuruşlar) gelir. Ölçtüklerim: task-done 4,160,320; city-done 760,1080,1232,1380,1536,1700 (200-470 hışırtı); stamp 0; correct 4,~108; not-yet 4; skill-* 200; passport-open hışırtı 12-468; app-open 56,200,400,508,624,712,864; signature-short 4,124,244,366,492; signature 4,244,480,724,964. Kalanı `python3 -I /tmp/claude-0/s/845220281294/scratchpad/nota.py <aile/dosya.wav>` ve `zarf.py` ile ölç (kaynak `/home/user/tofygo-branding-website/site/kit/ses/wav/<aile>/`).
Test: hissin her vuruşu o anın sesinin bir vuruşuna ≤25 ms; bileşenin çizgisi `beat.*` token'larıyla (`packages/tokens/tokens/semantic/motion.json`) aynı.
Hareket listesindeki `sound` alanı `moment` olur (`brands/tofygo/character/character.json`, `packages/brand/build/{read,motion}.ts`, `packages/motion/src/types.ts`, `packages/motion/test/files.test.ts`, `packages/mcp-server/src/{data,render}.ts`, `scripts/ai.ts`, iki kütüphanenin `CharacterStage`'i).

### 4. Müzik
10 dosya: `/home/user/tofygo-branding-website/site/kit/ses/{m4a,ogg,wav}/muzik/`. `brands/tofygo/music/` + `music.json` (ad, ne zaman, süre, LUFS). `.m4a` döngüde boşluk bırakabilir: ölç (`ffprobe` ve Chromium'da `decodeAudioData`), platforma göre kesintisiz döneni seç (web `.ogg`, Safari ve iOS için yedeği ne?). `createMusic(player)`: `start(name)`, `stop()`, yumuşak geçiş, kelime çalarken 12 dB kıs (80 ms'de iner, 400 ms'de döner; marka metni), arka planda sus (`visibilitychange`, `AppState`), istendiğinde yükle. `player.settings.music` kapalıysa hiçbir şey indirmez. Uygulama paketine ancak içe aktarılınca girer. Lisans/kaynak kaydı: `brands/tofygo/LICENSE-THIRD-PARTY.md`, `sources.json`.

### 5. Kanıt
- `createRecorder()`: gerçek oynatıcının kurallarıyla çalışan, saatini testten alan kayıtçı; `events: { at, moment, sound?, haptic?, cut? }[]`.
- Zaman çizgisi testleri (web `packages/react/test/moments/*.test.tsx`, native eşi): her akış gerçek bileşenle oynanır ve şunlar testi düşürür: üst üste binen efekt; kelimede ya da kayıtta ses/titreşim; `your-turn` bitmeden başlayan kayıt, kayıt kapanmadan gelen `recorded`; `city-done` + `character-jump`; görev kutlamasında damga anında titreşim olmaması; iki farklı anlamın aynı deseni (`press`≠`not-yet`, `correct`≠`city-done`); görüntü vuruşu ile ses vuruşu arasında >25 ms.
- `.m4a` ve müzik Chromium'da `decodeAudioData` ile açılır (test); Firefox ve WebKit için `.github/workflows/tarayicilar.yml` zaten `packages/react` testlerini koşuyor, oynatıcı testini de ekle.
- `docs/son-tur/ses-eslesmesi.md`: `TofyGo-ses-tablosu.csv`'deki 54 satırın her biri tek satır (dosya, kod adı, çalan bileşen, an, titreşim, web, native). **Betikle üretilir**, tazeliği `pnpm verify` `taze` adımında denetlenir. İki imza sesi reklam/video içindir; `app-open`'ı `AppOpening` bileşeni çalar (onu ben ekliyorum), öyle yaz.
- `docs/decisions/0005-…` ses satırları güncellenir; yeni karar `docs/decisions/0016-an-ve-oynatici.md` (an, oynatıcı, titreşim dili, sessiz mod, müzik biçimi, Core Haptics'in neden kullanılmadığı).
- İki telefonda on dakikalık deneme kartı: `docs/son-tur/titresim-deneme-karti.md` (iPhone ve Android ayrı sütun; ne yap, ne hissetmelisin, ne duymalısın, kutucuk).

### 6. Paketleme
`scripts/pack.ts`, `scripts/packages.ts`, `scripts/lib/site.ts` paket listesi, `scripts/install-test.ts` (web ve native örneğinde oynatıcı tek satır), `docs/boyutlar.json`/`pnpm size`'a oynatıcı satırı ve sınırı (küçük: hedef web çekirdeği ≤4 KB gzip, müzik ayrı), `packages/brand/test/layers.test.ts` `below` listesi. `apps/mobile` gerçek oynatıcıyı kullanır (`src/Sound.tsx`, `src/Stage.tsx`), `expo-haptics` sürümü `npm view` ile bakılıp sabitlenir. `apps/docs/.storybook/preview.tsx`: canlı örnekler oynatıcıyla açılır, araç çubuğunda ses anahtarı (varsayılan kapalı).

## Yazabileceğin yerler
`packages/player/**`, `packages/motion/**`, `packages/brand/{build,src,test}/**`, `brands/tofygo/{sounds,haptics,music,character,sources.json,LICENSE-THIRD-PARTY.md}`, `packages/tokens/{tokens/semantic/other.json,build/**,test/**}`, `packages/react/test/moments/**`, `packages/react-native/test/moments/**`, iki kütüphanenin `CharacterStage/` klasörü, `packages/mcp-server/src/**`, `scripts/{ai,pack,packages,install-test,index}.ts`, `scripts/lib/**`, `apps/mobile/**`, `apps/docs/.storybook/**`, `docs/decisions/{0005,0016}*`, `docs/son-tur/{ses-eslesmesi,titresim-deneme-karti}.md`, `.github/workflows/tarayicilar.yml`, `pnpm-workspace.yaml`, kök `package.json`, kilit dosyası. **Yazma:** `packages/core/**` (ihtiyacını raporla; acilse küçük ve yalıtılmış değişikliği yap, raporda açıkça söyle), öbür bileşen klasörleri, `apps/docs/src/**` (ses stüdyosu sayfasını ayrı bir ajan yazacak; yalnızca `Sound.tsx`'in derlenmesini bozma: içe aktarmaları yeni yere çevir).
