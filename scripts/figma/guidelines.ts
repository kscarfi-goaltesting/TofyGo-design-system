// Figma'nın "Guidelines" alanına yüklenecek Markdown dosyalarını üretir: node scripts/figma/guidelines.ts [--check]
// Cümleler DESIGN.md, AGENTS.md ve *.doc.ts içinden olduğu gibi alınır; burada yalnızca hangi bölümün nereye gideceği yazılıdır.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import type { ComponentDoc } from '../../apps/docs/src/doc.ts';

const root = new URL('../../', import.meta.url);
const read = (path: string) => readFileSync(new URL(path, root), 'utf8');
/** Bir dosyanın başlıklarına göre bölümleri; alt başlıklar bölümün içinde kalır. */
const sectionsOf = (path: string) => {
  const parts = read(path).split(/^(?=## )/m);
  return new Map(parts.slice(1).map((part) => [/^## (.+)$/m.exec(part)![1]!, part.trim()]));
};
const design = sectionsOf('DESIGN.md');
const agents = sectionsOf('AGENTS.md');
const pick = (from: Map<string, string>, ...names: string[]) =>
  names.map((name) => {
    const text = from.get(name);
    if (!text) throw new Error(`kaynakta bölüm yok: ${name}`);
    return text;
  });
const { components } = JSON.parse(read('docs/bilesen-matrisi.json')) as { components: { name: string; group: string }[] };
const docs = await Promise.all(components.map(async ({ name, group }) => ({ name, group, doc: ((await import(new URL(`apps/docs/src/components/${name}/${name}.doc.ts`, root).href)) as { default: ComponentDoc }).default })));
const groups = [...new Set(docs.map((x) => x.group))];
const byGroup = (write: (one: (typeof docs)[number]) => string[]) => groups.flatMap((group) => [`## ${group}`, ...docs.filter((x) => x.group === group).flatMap((x) => { const lines = write(x); return lines.length ? [[`### ${x.name}`, ...lines].join('\n')] : []; })]);
/** Figma toplam 200 KB kabul eder, 100 KB altını önerir. Bileşen başına ilk maddeler girer; tamamı belge sayfalarındadır. */
const most = { when: 1, whenNot: 2, rules: 2, notes: 1 };
const files: Record<string, string[]> = {
  '00-baslangic.md': ['# TofyGo', ...pick(design, 'Feel', 'Child safety', 'Do and do not'), ...pick(agents, 'Never')],
  '10-token-ve-modlar.md': ['# Token ve modlar', ...pick(design, 'Color', 'Type', 'Spacing and size', 'Layout and breakpoints', 'Surfaces and the paw print', 'Icons')],
  '20-bilesen-secimi.md': ['# Bileşen seçimi', ...byGroup(({ doc }) => [doc.summary, ...doc.when.slice(0, most.when).map((x) => `- Kullan: ${x}`), ...doc.whenNot.slice(0, most.whenNot).map(({ text, use }) => `- Kullanma: ${text}${use ? ` → ${use}` : ''}`)])],
  '30-bilesen-kurallari.md': ['# Bileşen kuralları', ...byGroup(({ doc }) => (doc.rules ?? []).slice(0, most.rules).map((x) => `- Doğru: ${x.do} Yanlış: ${x.dont}`))],
  '40-hareket.md': ['# Hareket', ...pick(design, 'Motion', 'Tofy', 'Sound')],
  '50-metin.md': ['# Metin', ...pick(design, 'Writing')],
  '60-erisilebilirlik.md': ['# Erişilebilirlik', ...pick(design, 'Accessibility'), ...byGroup(({ doc }) => (doc.accessibility.notes ?? []).slice(0, most.notes).map((x) => `- ${x}`))],
};
const folder = new URL('docs/figma/guidelines/', root);
mkdirSync(folder, { recursive: true });
const limit = 200_000;
let total = 0;
let stale = 0;
for (const [name, parts] of Object.entries(files)) {
  const text = `${parts.join('\n\n')}\n`;
  const size = Buffer.byteLength(text);
  total += size;
  const file = new URL(name, folder);
  if (process.argv.includes('--check')) {
    if (!existsSync(file) || readFileSync(file, 'utf8') !== text) {
      stale++;
      console.error(`✗ ${name} eski: node scripts/figma/guidelines.ts`);
    }
  } else writeFileSync(file, text);
  console.log(`${name} ${(size / 1000).toFixed(1)} KB`);
}
console.log(`toplam ${(total / 1000).toFixed(1)} KB`);
if (total > limit) throw new Error(`Figma sınırı ${limit / 1000} KB aşıldı`);
if (stale) process.exitCode = 1;
