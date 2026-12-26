export const meta = {
  name: 'oneriler-sayfasi',
  description: 'Jürinin önerilerini çalışan önce ve sonra hâli olarak kurar, iki taze göz denetler',
  phases: [
    { title: 'Kur', detail: 'öbek öbek, şeritlerde' },
    { title: 'Denetle', detail: 'iki bağımsız bakış ve güncel puanlar' },
  ],
}
const S = '/tmp/claude-0/s/845220281294/scratchpad'
const text = { type: 'string' }
const ONERI = {
  type: 'object',
  properties: {
    oneriler: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          id: text, karar: { enum: ['kalsın', 'çıksın'] }, kararNedeni: text,
          ad: text, ozet: text, sorun: text, oneri: text, neden: text, bedel: text, klon: text,
          yer: { enum: ['marka paketi', 'çekirdek', 'ikisi'] }, etki: { enum: ['yüksek', 'orta', 'düşük'] },
          kitle: { enum: ['child', 'adult'] }, boy: { enum: ['telefon', 'tablet', 'masaustu'] }, oynar: { type: 'boolean' },
          goruntu: { type: 'string', description: 'public/goruntu içindeki dosya adı' },
          kanit: { type: 'array', items: text, description: 'baktığın görüntülerin tam yolları' },
          olculen: text, denenemeyen: text,
        },
        required: ['id', 'karar', 'kararNedeni', 'ad', 'ozet', 'sorun', 'oneri', 'neden', 'bedel', 'klon', 'yer', 'etki', 'kitle', 'boy', 'oynar', 'goruntu', 'kanit', 'olculen'],
      },
    },
    vazgecilen: { type: 'array', items: text, description: 'denenip bırakılan yollar, birer cümle' },
    sistemKusuru: { type: 'array', items: text, description: 'ana sistemde görülen, öneri olmayan kusurlar: yer, ölçü, nasıl görülür' },
  },
  required: ['oneriler', 'vazgecilen', 'sistemKusuru'],
}
const kur = (grup) => () => agent(
  `Önce iş tanımını baştan sona oku ve uygula: ${S}/brief/oneri.md\nSenin öbeğin: ${S}/oneriler/gruplar/${grup}.md (kapın ve karalama klasörün orada yazar).\nÖbeğindeki her öneriyi kur, gözle bak, düzelt, sonra sonucu şemaya göre ver. Bitince açtığın sunucuyu kapattığını doğrula.`,
  { label: `kur:${grup}`, phase: 'Kur', schema: ONERI },
)
const serit = (...gruplar) => async () => {
  const sonuc = []
  for (const grup of gruplar) sonuc.push({ grup, ...(await kur(grup)().catch((hata) => ({ hata: hata.message }))) })
  return sonuc
}
// args.seritler: [['karsilama'], ['soru']] · args.onceki: önceki koşunun `kurulan` dizisi · args.denetle: false ise yalnızca kurar
phase('Kur')
const kurulan = [...(args.onceki ?? []), ...(await parallel(args.seritler.map((gruplar) => serit(...gruplar)))).filter(Boolean).flat()]
if (args.denetle === false) return { kurulan }
const oneriler = kurulan.flatMap(({ oneriler = [] }) => oneriler).filter(({ karar }) => karar === 'kalsın')
log(`${oneriler.length} öneri denetime gidiyor`)
const DENETIM = {
  type: 'object',
  properties: {
    oneriler: { type: 'array', items: { type: 'object', properties: { id: text, karar: { enum: ['kalsın', 'düzelt', 'çıksın'] }, neden: text, kusurlar: { type: 'array', items: text }, metin: { type: 'string', description: 'yanlış cümle ve doğrusu' }, goruntu: text }, required: ['id', 'karar', 'neden', 'kusurlar'] } },
    alanlar: { type: 'array', items: { type: 'object', properties: { id: text, puan: { type: 'number' }, hal: text, neDegisti: text, goruntu: text }, required: ['id', 'puan', 'hal', 'goruntu'] } },
    olculer: { type: 'array', items: { type: 'object', properties: { ad: text, puan: { type: 'number' }, neden: text }, required: ['ad', 'puan', 'neden'] } },
    sistemKusuru: { type: 'array', items: text },
  },
  required: ['oneriler', 'alanlar', 'olculer', 'sistemKusuru'],
}
phase('Denetle')
const denetim = await parallel([
  { ad: 'cocuk', kapi: 6061, gruplar: ['Görsel dil', 'Çocuk ekranları', 'Anlar ve hareket', 'Durumlar'], olcu: 'Red Dot ölçüsü: arayüz deneyimi için fikir, biçim ve etki; ses tasarımı için fikir, biçim ve etki (sesleri dinleyemezsin, dalga ve vuruşlarına bakarsın, bunu yaz).', bak: ({ kitle, boy, id }) => kitle !== 'adult' && !args.belge.includes(id) },
  { ad: 'yetiskin-belge', kapi: 6062, gruplar: ['Yetişkin ekranları', 'Belge sitesi'], olcu: 'Awwwards ölçüsü, yalnız belge sitesi (kitap ve Storybook birlikte): tasarım (yüzde 40), kullanılabilirlik (yüzde 30), yaratıcılık (yüzde 20), içerik (yüzde 10).', bak: ({ kitle, id }) => kitle === 'adult' || args.belge.includes(id) },
].map(({ ad, kapi, gruplar, olcu, bak }) => () => agent(
  `Önce iş tanımını baştan sona oku ve uygula: ${S}/brief/oneri-denetci.md\nAdın: ${ad}. Kapın: ${kapi}. Bugünkü canlı kopya: ${args.canli}\nAlanların: ${S}/oneriler/uygulama/src/sayfa/alanlar.ts içindeki şu gruplar: ${gruplar.join(', ')}.\nÖdül ölçün: ${olcu}\nÖnerilerin (metinleriyle):\n${JSON.stringify(oneriler.filter(bak).map(({ kanit, kararNedeni, olculen, denenemeyen, ...soz }) => soz), null, 1)}`,
  { label: `denetle:${ad}`, phase: 'Denetle', schema: DENETIM },
)))
return { kurulan, denetim }
