// Figma'daki bütün belge sayfalarının metnini kaynakla karşılaştıran denetim yükünü üretir: node scripts/figma/ozet.ts
// Metin geri okunmaz: Figma bölüm başına özet hesaplar, `calistir/ozet.js` yalnızca tutmayanın adını döndürür.
import { readdirSync, readFileSync } from 'node:fs';
import { digest, outDir, writePayload } from './yuk.ts';

interface Doc { page: string; sections: { tree: { n: string }; hash: string }[]; notes?: { set: string; summary: string; annotations: { labelMarkdown: string }[]; variants: Record<string, string> } }
const parts = new Map<string, string[]>();
for (const file of readdirSync(outDir)) {
  const hit = /^(belge-[a-z0-9-]+)\.(\d+)\.svg$/.exec(file);
  if (!hit) continue;
  const list = parts.get(hit[1]!) ?? [];
  list[Number(hit[2]) - 1] = /yuk\.[^"]*\.([A-Za-z0-9+/=]+)"/.exec(readFileSync(new URL(file, outDir), 'utf8'))![1]!;
  parts.set(hit[1]!, list);
}
const pages = [...parts].map(([name, list]) => {
  const { data } = JSON.parse(Buffer.from(list.join(''), 'base64').toString('utf8')) as { data: Doc };
  const plain = (text: string) => digest(text.replace(/[\s\\]+/g, ''));
  const notes = data.notes && { set: data.notes.set, hash: plain(data.notes.annotations.map((each) => each.labelMarkdown).join('')), variants: Object.entries(data.notes.variants).map(([key, text]) => [key, plain(text)]) };
  return { name, page: data.page, sections: data.sections.map(({ tree, hash }) => [tree.n, hash]), notes };
});
const { bytes } = writePayload('denetim-ozet', ['ozet'], { pages });
console.log(`${pages.length} sayfa, ${pages.reduce((sum, each) => sum + each.sections.length, 0)} bölüm, ${pages.filter((each) => each.notes).length} not, ${Math.round(bytes / 1024)} KB`);
