import { readFileSync } from 'node:fs';
import { readBrand } from '/home/user/tofygo-design-system/packages/brand/build/read.ts';
import { readFont } from '/home/user/tofygo-design-system/packages/brand/build/sfnt.ts';
const words = ['Flashcards', 'Continue', 'umbrella', 'swimming', 'woman', 'December', 'Wednesday', 'Istanbul', 'İstanbul', 'Çarşamba', 'Kahramanmaraş', 'illustration', 'WORLD', 'QOQ', 'bdpq', '2026', '100,000', 'child’s'];
const every = `abcdefghijklmnopqrstuvwxyzçğıöşüABCDEFGHIJKLMNOPQRSTUVWXYZÇĞİÖŞÜ0123456789.,!’'`;
const plans: Record<string, Record<string, string>> = {
  bugun: { narrow: 'ijlı.,!’\'', slim: 'frtIİ1', wide: 'mwMW' },
  bolunmus: { narrow: 'ijlı.,!’\'', slim: 'frtIİ1', wide: 'mw', widest: 'MW' },
};
const groupOf = (plan: Record<string, string>, l: string) => Object.keys(plan).find((n) => plan[n]!.includes(l)) ?? (l < ':' ? 'digit' : l === l.toLowerCase() ? 'small' : 'capital');
for (const id of ['tofygo', 'kerte', 'pirpir']) {
  const b = readBrand(id);
  const type = JSON.parse(readFileSync(b.path('tokens/type.json'), 'utf8')).ref;
  const face = (kind: string) => { const f = type['font-family'][kind].$value[0]; const w = type['font-weight'].bold?.$value ?? 700; const it = b.fonts.faces.filter((x: any) => x.family === f).sort((a: any, c: any) => Math.abs(a.weight - w) - Math.abs(c.weight - w))[0]!; return readFont(readFileSync(b.path(`fonts/${it.file}.ttf`))); };
  const fonts = { text: face('text'), title: face('title') };
  for (const [name, plan] of Object.entries(plans)) {
    const widest = (font: any) => { const w: Record<string, number> = {}; for (const l of every) { const g = groupOf(plan, l); w[g] = Math.max(w[g] ?? 0, font.advance(l.codePointAt(0)!) ?? 0); } return w; };
    const [t, h] = [widest(fonts.text), widest(fonts.title)];
    const up = (v: number) => Math.ceil(Math.round(v * 1e4) / 100) / 100;
    const ratio = (g: string) => (g === 'small' ? 1 : up(Math.max(t[g]! / t.small!, h[g]! / h.small!)));
    const est = (word: string, small: number) => [...word].reduce((s, l) => s + ratio(groupOf(plan, l)), 0) * up(small * 1.01);
    const own = (word: string, w: Record<string, number>) => [...word].reduce((s, l) => s + (groupOf(plan, l) === 'small' ? 1 : up(w[groupOf(plan, l)]! / w.small!)), 0) * up(w.small! * 1.01);
    const real = (word: string, font: any) => [...word].reduce((s, l) => s + (font.advance(l.codePointAt(0)!) ?? 0), 0);
    const list = words.flatMap((w) => [[`${w}/yazı`, est(w, t.small!) / real(w, fonts.text)], [`${w}/başlık`, est(w, h.small!) / real(w, fonts.title)]] as [string, number][]).sort((a, c) => c[1] - a[1]);
    const ayri = words.flatMap((w) => [[`${w}/yazı`, own(w, t) / real(w, fonts.text)], [`${w}/başlık`, own(w, h) / real(w, fonts.title)]] as [string, number][]).sort((a, c) => c[1] - a[1]);
    console.log(id, name, 'YÜZ BAŞINA', ayri.slice(0, 3).map(([w, r]) => `${w} ${r.toFixed(2)}`).join(', '), 'en az', ayri.at(-1)![1].toFixed(3), 'ort', (ayri.reduce((s, [, r]) => s + r, 0) / ayri.length).toFixed(3));
    console.log(id, name, 'en çok', list.slice(0, 4).map(([w, r]) => `${w} ${r.toFixed(2)}`).join(', '), '| en az', list.at(-1)![1].toFixed(3), '| ort', (list.reduce((s, [, r]) => s + r, 0) / list.length).toFixed(3));
  }
}
