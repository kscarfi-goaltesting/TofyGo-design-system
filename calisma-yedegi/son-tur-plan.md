# Son tur planı (kendim için)

## Mimari kararı (0015)
- packages/ tarafsız: kapsam `@ds/…`, önek `ds-`/`--ds-`, PostCSS `token(...)`. Markanın kapsamı/öneki brands/<id>/brand.json'dan; `scripts/pack.ts --brand x` dist metninde çevirir. Storybook DOM'u tarafsız, gösterilen kod/ad `branded()` ile markalı.
- brands/tofygo, brands/kerte (keskin, maskotsuz, imzasız, tek font), brands/pirpir (hap, canlı, amblem = dört kanatlı fırıldak, maskot "Fırıl").
- Amblem kelimesi: pati → `emblem` (parts = parmaklar, base = yastık). Karakter: Tofy → `character`.
- @ds/brand yeni paket: brand, emblem|null, character|null, logo, messages. @ds/art, @ds/motion üretilir (dist), varsayılan marka tofygo; başka marka brands/<id>/dist/<pkg>.
- Adlar: TofyProvider→AppProvider, useTofy→useApp, TofyStage→CharacterStage, LoadingPaws→LoadingState, PawProgress→SkillProgress, EmptyState.tofy→character, Surface.paw→emblem.
- Tonlar: morning→page lilac→calm dusk→welcome paper→record sun→notice mint→success coral→play passport→brand night→finale street-light→accent (`.paw`→`.emblem`)
- Avatar ink→color 1..5 (passport1 dusk2 city-park3 street-light4 night-train5); token person.1.fill
- logo.tofy/go→logo.first/second; border.empty-stamp→border.placeholder; icon.ink→icon.reward; surface.paper→surface.record
- ref: passport→brand dusk→soft night-train→ink street-light→accent paper→record morning→page city-park→green reef→play tofy→character; yeni red
- critical→danger

## Sıra
A1 ad çevirisi (codemod) → testler → `once-yerel` ile görsel karşılaştırma (fark 0)
A2 marka klasörü + üretici + deneme markaları iskeleti
A3 danger renkleri, form hatası
A4 hap biçim
A5 an çekirdeği (ses/titreşim)
B paralel: eksik bileşenler, karne, hareket kararları, stüdyo, belgeler
C README, verify, native, canlı, sürüm
D öneriler dalı
