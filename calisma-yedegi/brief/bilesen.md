# Yeni bileşen yazmak (bütün aileler)

Önce `brief/ortak.md`, sonra `docs/bilesen-yazimi.md` (tamamı; oradaki "Bitti saymadan önce" listesi geçerli), sonra ailenin dosyası. Örnek alacağın bitmiş bileşenler ailenin dosyasında yazar; onların **altı dosyasını da** (web, css, native, token, hikâye, belge) aç ve biçimini aynen sürdür.

**Hazır olan (yazma, kullan):** sözleşme `packages/core/src/components/<Ad>.ts`, mantık `packages/core/src/logic/*`, metinler `packages/core/src/messages/{texts,en,tr}.ts` (`useMessages(<Ad>Texts)`), matris satırı `docs/bilesen-matrisi.json`, ikonlar (`CopyIcon`, `CheckIcon`, `QrCodeIcon`, `VibrationIcon` … `packages/icons/generated/index.d.ts`). Bunlarda eksik ya da yanlış bulursan değiştirme: raporun `istekler` alanına dosya + tam öneri yaz. Yalnız işini durduran bir şeyse çalışabilecek en küçük yolu seç ve yaz.

**Eskiyen satır:** kılavuzdaki `sound: 'select'`, `sound="select"`, `useEffects()` ve ses-titreşim tablosu eskidir. Bileşen bir **an** ister: web `usePress({ moment: 'select' })`, native `<PressBox moment="select">`, başka yerde `const moment = useMoment(); moment('stamp')`. An adları `packages/brand/src/names.ts` `momentNames`. Testte `render(…)` bir `play` döndürür: `expect(play.mock.calls).toEqual([['select']])`.

**Yeni ortak parçalar:**
- Biçim: `usePill(shape)` (web sınıf, `internal/pill.ts`), `usePill(shape, height, radius)` (native `{pill, radius, room}`). `ControlGroupContext {shape, size?}`, `useShape(own)`, `useGroupSize(own)` (`@ds/core`).
- Bitişik köşe (native): `internal/press.tsx` `JointContext` `{first,last,vertical,inner}`.
- Perdeli pencere: `internal/overlay.tsx` `ModalLayer` (`form`, `alert`, `firstFocus`, `actions`, `description`). Butona bağlı panel: `AnchoredLayer`.
- Form: `FormContext`, `useForm`, `useFormError`, `useFormProblem` (`@ds/core`), alan tarafı `internal/form-props.ts` `useFormProps`.
- Pano: `AppProvider clipboard` → `ClipboardContext`; `useCopy({ value, fallback, onCopied, clock })`.
- `useAdultOnly(ad, kullanıldı)`, `useDanger(kullanıldı, icon)` (`internal/adult-only.ts`).

**Yazma alanın:** ailendeki bileşenlerin klasörleri (`packages/react/src/<Ad>/`, `packages/react-native/src/<Ad>/`, `apps/docs/src/components/<Ad>/`), `packages/tokens/tokens/component/<ad>.json`. İki veya daha çok bileşeninin paylaştığı yeni bir parça için `internal/` altında **yeni** dosya açabilirsin. `packages/tokens/tokens/contrast.json` satırı, `apps/docs/src/doc/{sizes,states}.ts` satırı, `packages/brand/build/read.ts` danger yer listesi, `packages/react/vitest.config.ts` `behaviors` satırı gerekiyorsa tek küçük betikle ekle (ortak dosya) ve rapora yaz.

**Derleme:** token dosyası değişince `node packages/brand/build/cli.ts`; dizinler `node scripts/index.ts` (iki `index.ts`, `styles.css`; yalnızca bitmiş klasörü ekler). Başkaları da aynı ağaçta çalışıyor: bir komut başkasının yarım dosyasında düşerse 30 sn sonra yeniden dene, onların dosyasını düzeltme.

**Sunucular:** web Storybook 6006, native 6007 açık (ailen için açıldı). `node scripts/check.ts X` bunları kullanır. Yenisini başlatma, durdurma.

**Sıra:** her bileşeni tek tek BİTİR (iki platform + test + belge + göz), sonra ötekine geç. Yarım bileşen bırakma: vakit biterse bitmeyeni hiç başlama ve raporla.

**Seviye:** her bileşen var olan 120 bileşenle aynı seviyede biter:
1. Bütün boy, biçim (`rounded`, `pill`), durum ve birleşimleri `Overview` hikâyesinde; her durumun kendi hikâyesi (matristeki `states`).
2. Aynı boydaki kontrol aynı yükseklikte (32, 40, 48, 56, 64), dokunma en az 48 px, hedefler arası 8 px.
3. Uzun metin (Türkçe, tek uzun kelime), tek harf, boş içerik, %200 yazı, 320 px kap: taşma ve ortadan bölünen kelime yok.
4. Dört mod (açık, koyu, yüksek karşıtlık açık, koyu) ve iki kitle; koyu tema içinde açık bölüm.
5. `ref`, `testID`, kontrollü/kontrolsüz, sunucuda çizim (web), azaltılmış hareket.
6. Belge: ne işe yaradığı, ne zaman (değil), parçalar, davranış ("Dar kap", "Uzun metin", "Boş hâl", "Hata hâli" zorunlu), hareket anları ve token'ları, metin kuralları, ekran okuyucunun söylediği, en az üç doğru-yanlış çifti (gerçek bileşenle çizilir, küçük ve gözle ayrılır), kopyalanınca çalışan örnek.
7. Göz: web ve native, açık ve koyu, 390 ve 1280 px görüntüsünü Read ile aç. Beğenmediğini düzelt. Ölçü: "bir ödül jürisi bu ekranı görse neyi işaret ederdi?"

**Bitti ölçütü (her bileşen):** `node scripts/check.ts <Ad>` temiz; `npx eslint` ve `npx stylelint` kendi dosyalarında temiz; görüntülere bakıldı.

**Rapor:** her bileşen için bir satır (bitti / bitmedi: neden), koştuğun komutlar ve sonucu, denemediklerin, istekler.
