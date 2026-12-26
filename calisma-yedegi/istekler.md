# Ajanların istekleri (yapılınca başına ✓)
## butonlar (a403a078, bitti 07:23)
- [x] Chip seçiliyken basılı ton görünmüyor (chip.fill.selected-pressed kullanılmıyor), web+native. Örnek ToggleButton.css
- [x] packages/react/build/css.ts lightningcss targets safari 18 (-webkit-user-select). 206 bayt
- [ ] apps/docs/src/doc/measure-read.ts 200/204: köşe borderStartEndRadius'tan; '?? tokens[0]' yerine yalnız eşit/999+/iki kat (belge ajanı bitince)
- [x] core/logic/copy.ts: onCopied try dışına; copy başlarken phase idle → iki bileşendeki trying kalkar
- [x] native internal/press.tsx: bitişik grupta grup yönünde hitSlop 0; cornersOf dışa (ToggleButton'daki kopya kalkar)
- [x] scripts/lib/joined.ts: ButtonGroup joined satırı (hikâyede audit ignore gap yerine)
- [ ] 6006 yeniden başlat
- [ ] fit.ts yaması isteğe bağlı: $S/yeni-butonlar/fit-yama/fit.patch
- [ ] audit.ts parameters.audit.ignore konsolu da kapsasın (CopyButton/pressed.tsx)
- [ ] ilerleme.md, build-log.md: üç bileşen + üç ders (tek markanın sayısını bekleyen köşe testi; eski Safari'yi bozan lookbehind; cümle gelince ikon hizası)
- bilinen sınır: CopyButton ikonlu hâl satır sonunda/ortalıysa hata cümlesi gelince ikon sola kayar
## hareket (a857600a, bitti 07:27)
- [x] 1 token derlemesi: azaltılmış harekette delay.* sıfırlansın (14 bileşen 150 ms'yi aşıyor)
- [x] 2 Welcome.tsx:69 jump → stamp
- [x] 3 docs-native preview.tsx: REA-EXITING süzgeci (metin konuşmada; aşağıda)
- [~] 4 every.ts native: Tooltip/ContextMenu uzun basış, Combobox rolüyle, Toast; kopya $S/hareket/arac/every-n.ts → Tooltip/ContextMenu/Combobox yapıldı, Toast yolu yok, deneme koşulmadı
- [ ] 5 motion-code.ts: katman büyür/küçülür örneği --ds-overlay-scale + transform-origin var(--trigger-anchor-point, center); Skeleton örneği <Skeleton>
- [ ] 6 token-table.ts:19 6006 (eski veri; yeniden başlatınca bak)
- [ ] 7 FieldMessage iletisi internal/field.tsx hareketini kullansın (B1'e söyle)
- [x] 8 core JSDoc: ActionBar children boşsa çubuk yok, dolunca alttan gelir; Alert live geliş ve gidiş hareketini de açar
- [ ] 9 anlamsal scale: açılan katman ölçeği token'ı (overlay.scale scale.page ödünç)
- [ ] 10 CharacterStage peek-in başlarken duran poz parlıyor; peek-in yerleri: boş kelime defteri, boş pasaport, hikâye kartı kenarı
- [ ] 11 kitap.ts, ai.ts, görsel referanslar
- [ ] 12 ilerleme/build-log
- pick-list.tsx:202 eslint bilinmeyen kural adı (secim ajanı)
- token testi 45'te 3 hata: kerte/pirpir yakın yüzey renkleri (hangi test? bak)
- kitap testleri: ses/an.svg yok, 10 .doc.ts yok
- Native: uygulamanın kaldırdığı Alert/Skeleton/EmptyState/OfflineState çıkış hareketsiz (bilinçli)
```ts
for (const type of ['animationend', 'animationcancel'] as const)
  window.addEventListener(type, (event) => {
    const { style } = event.target as HTMLElement;
    if (style.animationName.startsWith('REA-EXITING')) return;
    event.stopPropagation();
    if (type === 'animationend' && style.animationName === event.animationName && event.animationName.startsWith('REA-LAYOUT')) style.animationName = '';
  }, true);
```
## pencereler (aec74fda, bitti 07:40)
- [x] ŞART native internal/interrupt.tsx: InterruptArea içinde {children} yerine <FloatArea>{children}</FloatArea> (import ./float.tsx)
- [ ] doc/stage.tsx + doc/motion.tsx: hold, balon açılınca da: views.current.addEventListener('toggle', hold, true); MotionLab'da da
- [x] CoachMark karakter payı: web CoachMark.css 58-59; native CoachMark.tsx 299, 304, 333
- [x] iki bare-brand.test.tsx places tablosuna CoachMark
- [x] Dialog belgesi: silme örneği, whenNot, related → AlertDialog
- [x] adult-only.ts iki pakette AlertDialog ve Footer anahtarı; yerel warnOnce → useAdultOnly (CopyButton da)
- [x] core/logic/confirm.ts useConfirm({open}): pencere kapanınca failed sıfırlansın
- [x] overlay.css + overlay.tsx lift: koyu temada fill.disabled de bir basamak açılsın (yeni kontrast çifti)
- [x] core Footer.ts children: "Hak satırının yanında duran parça: LanguageSwitch, ThemeSwitch."
- [ ] acil değil: balonun yer hesabı core'da tek işlev; %200'de iki satıra inen Button'da ikon solda uzak
- marka testinde player.test.ts:77 düşüyordu (oynatıcı ajanı)
- CoachMark kerte/pirpir ekran görüntüsüne bakılmadı
## benim bulduklarım
- [x] seçili/durumlu ögede basılı ton görünmüyor: ds-state z-index -2 (press.css) + native tone StateLayer üstünde (AnswerOption, ListItem, Card, WordCard, letter, Chip…)
- [x] FeedbackBar Overview'da ilk karakterin başı kesik (hikâyenin üst payı)
## oynatıcı (a5b0f75a, bitti 07:31)
- [x] web AnswerOption.tsx:69-70 liste biçiminde <Mark> `enter` almalı (test/moments .fails kalkar)
- [x] semantic/motion.json delay.pair 80 → {ref.duration.40} (sesin aralığı 36 ms) (.fails)
- [x] SpellRow web 62-66, native 79: not-yet sesi timing.answerColor beklemeli (.fails/.failing)
- [x] core logic/speech.ts close(): `recorded` süresi; processing hemen, sonuç o süre bitince; iptal edilebilir (.fails)
- [ ] ilk inişte 30 ms erken (hedef 25): lottie-player / stamp gecikmesi bak
- [x] AGENTS.md:440 tablosuna packages/player, hareket satırından "and sounds" çıksın
- [ ] doc/stage.tsx:16 listesine 'sound', scope.tsx DocGlobals sound?: string (belge ajanı bitince)
- [ ] acceptance.ts toolbar() içine sound:on denetimi (belge ajanı bitince)
- [ ] stüdyo: çalmadan önce await player.load(ad); mürekkep grubunun metni kaydı da ansın
- [x] kerte/pirpir surfaces.test.ts: yüzey tonları birbirine çok yakın → marka renklerini düzelt
- [ ] bulgular.md:31 (14. satır) kapat; ilerleme.md, build-log.md
- [ ] müziğin kaynağı/lisansı marka ekibine sorulacak (son rapor)
- [ ] ağaçta sahnede duran 3 taşınmış dosya (git mv) benim yeniden adlandırmam: celebration-timeline, playing (2) → commit'te gider

## 08:10-08:15 teslimleri (ses bileşenleri, formlar, seçim ajanları; 10:26'da SÜRDÜRÜLECEK: ab5e63cfd942def16 SoundWelcome+AppOpening, a3fa47c24266baa83 ErrorSummary+Form, a8abdd8cb437836ce FilterBar)
- [x] native choice.tsx maxWidth yazıda; preview süre döndürür; an onChange'ten sonra; SoundSettingsStore.missing; SoundWelcome size md|full
- [x] FormProblem.label + register/useFormError label; adult-only ErrorSummary, Form; HintText matris p
- [ ] SpeakerIcon, VibrationIcon, MusicIcon basınca oynasın (ikon hareketi)
- [ ] app-open vuruşları için beat.* token'ları (AppOpening başlayınca ajan değerleri yazar)
- [ ] ErrorSummary kenarı: karar 0014'e uyulur (fill.danger.subtle + border.danger), istisna yok; danger yer listesi = iki internal/danger.test.tsx
- [ ] FieldMessage web/native boşluk farkı (web 8 px sabit, native Stack boşluğu) bak
- [ ] acil değil: şeridin uç hesabı ve gün reddi core'da ortak; Calendar dar kap sınırı 304 ölçekte yok; Select yazarak arama = pick-list useTypeToRow; native Combobox useRoom = pick-list
- [ ] MultiSelect native every.ts + marka testleri; DateRangePicker native Overview/Pill, 1280 Overview görüntüsü
- [ ] Label/HintText/FieldMessage/MultiSelect/DateRangePicker belge sayfalarına ve kerte/pirpir görünüşüne bakılmadı
70 | ana | Yuvarlaklık markanın seçimi olsun: `radius.bar` (ilerleme, kaydırıcı izi, sekme çizgisi, iskelet satırı, sarma çubuğu, taşıyıcı noktası) ve `radius.tag` (rozet, çip, "Not yet" etiketi). Kerte 0, TofyGo ve Pırpır tam yuvarlak. Radyo, avatar, nokta gibi daireler sabit kalır. KARNE BİTİNCE.
71 | ana | Menülerin varsayılan boyu iki `internal/navigation.tsx`te elle yazılı (`audience === 'child' ? 'lg' : 'md'`). Button gibi `ds.default-size` takımıyla gelsin ya da `default-size.navigation` token'ından üretilsin. `uygula.py` 8. adım Button, Skeleton, ListItem'ı bağlar (kuru deneme geçti); ses düzeyi token'ları da orada kalkar (7. adım). karne bitince

## 26 Aralık 02:20 — `cizim` bitince
- `doc.css`: koyu temada `--ds-surface-sunken` = sayfa rengi (#241640). `.doc-code` (985), `.doc :where(pre, code, kbd)` (767), 637, 680, 764, 1723, 1735, 1926; `lineage.css:39`, `studio.css:76,125`, `moments.css:48`, `pages/tokens.css:66`, `pages/brands.css:9`. Satır içi kod için `--ds-fill-neutral-default` (açıkta aynı renk, koyuda #4a3175).
- `measure.tsx` 216/219 key; `audit-docs` kitap bağlantısı; `Button.doc.ts:15` "Yuvarlak biçimde…".
