// Belge verisini denetler: 11 bölüm dolu mu, dil kurallarına uyuyor mu, adı geçen token ve bileşen var mı?
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { brandSpelling, childWords, countWords, longDash, sentences, wordLimits } from '@tofygo/lint/words';
import type { ComponentDoc, ScreenDoc } from '../../apps/docs/src/doc.ts';
import { components, root, type Component } from './components.ts';

/** Yetişkinin okuduğu metin: cümle boyu, uzun çizgi, marka adı. */
function language(prose: string[]): string[] {
  return prose.flatMap((text) => [
    ...sentences(text).filter((sentence) => countWords(sentence) > wordLimits.adult).map((sentence) => `cümle ${countWords(sentence)} kelime, en çok ${wordLimits.adult}: "${sentence.slice(0, 80)}…"`),
    ...(longDash.test(text) ? [`uzun çizgi kullanma: "${text.slice(0, 60)}…"`] : []),
    ...(brandSpelling.test(text) ? [`marka adı yanlış: "${text.slice(0, 60)}…"`] : []),
  ]);
}

/** Kopyalanacak kod iki platformda da çalışır: HTML öğesi ve kitaplık dışı içe aktarma yoktur. */
function portable(text: string): string[] {
  const allowed = /^(?:@tofygo\/(?:ui|icons|art)(?:\/|$)|react$|\.)/;
  return [
    ...[...text.matchAll(/(?<![\w)\]])<([a-z]\w*)[\s/>]/g)].map(([, tag]) => `HTML öğesi: <${tag}>`),
    ...[...text.matchAll(/^import .* from '([^']+)';/gm)].filter(([, from]) => !allowed.test(from!)).map(([, from]) => `içe aktarma: ${from}`),
  ];
}

/** Altı örnek ekran: belgesinin dili ve kodunun iki platforma da uygunluğu. */
export async function checkScreens(): Promise<string[]> {
  const folder = `${root}apps/docs/src/screens`;
  const problems = await Promise.all(
    readdirSync(folder, { withFileTypes: true }).filter((entry) => entry.isDirectory()).map(async ({ name }) => {
      const { default: doc } = (await import(`${folder}/${name}/${name}.doc.ts`)) as { default: ScreenDoc };
      const stories = readFileSync(`${folder}/${name}/${name}.stories.tsx`, 'utf8');
      return [
        ...language([doc.summary, ...doc.tryIt, ...doc.why.map(({ text }) => text)]),
        ...(doc.tryIt.length < 3 ? ['tryIt en az üç adım ister'] : []),
        ...(doc.why.length < 3 ? ['why en az üç gerekçe ister'] : []),
        ...(doc.views ?? []).filter(({ story }) => !stories.includes(`export const ${story}:`)).map(({ story }) => `"${story}" diye bir hikâye yok`),
        ...portable(readFileSync(`${folder}/${name}/${name}.tsx`, 'utf8')),
      ].map((problem) => `ekran ${name}: ${problem}`);
    }),
  );
  return problems.flat();
}

export async function checkDocs(targets: Component[]): Promise<string[]> {
  const meta = JSON.parse(readFileSync(`${root}packages/tokens/dist/meta.json`, 'utf8')) as { id: string }[];
  const tokens = new Set(meta.map((token) => token.id));
  const names = new Set(components.map((c) => c.name).concat('TofyProvider'));
  const problems: string[] = [];
  for (const c of targets) {
    const base = `${root}apps/docs/src/components/${c.name}/${c.name}`;
    const say = (text: string) => problems.push(`${c.name}.doc.ts: ${text}`);
    if (!existsSync(`${base}.doc.ts`)) {
      say('dosya yok');
      continue;
    }
    const doc = ((await import(`${base}.doc.ts`)) as { default: ComponentDoc }).default;
    const suffix = c.web && c.native ? '' : c.web ? '.web' : '.native';

    if (sentences(doc.summary).length !== 1) say('summary tek cümle olmalı');
    if (doc.when.length < 2) say('when en az iki madde ister');
    if (doc.whenNot.length < 2) say('whenNot en az iki madde ister');
    if (doc.anatomy.parts.length < 1) say('anatomy boş');
    if (doc.rules.length < 3) say('rules en az üç doğru-yanlış çifti ister');
    if (doc.behavior.length < 2) say('behavior en az iki konu ister: dar kap, uzun metin…');
    if (doc.writing.rules.length < 1 && doc.writing.examples.length < 1) say('writing boş');
    if (doc.accessibility.says.length < 1) say('accessibility.says boş: ekran okuyucunun söylediği cümle');
    if (doc.related.length < 1) say('related boş');
    for (const audience of c.audience) if (doc.writing.rules.length && !doc.writing.examples.some((example) => example.audience === audience)) say(`writing.examples içinde "${audience}" örneği yok`);

    const prose = [doc.summary, ...doc.when, ...doc.whenNot.map((x) => x.text), ...doc.anatomy.parts.map((x) => x.text), ...doc.rules.flatMap((x) => [x.do, x.dont, x.why]), ...doc.behavior.map((x) => x.text), ...doc.motion.moments.flatMap((x) => [x.when, x.what]), ...doc.writing.rules, ...doc.accessibility.keyboard.map((x) => x.does), ...(doc.accessibility.notes ?? [])];
    language(prose).forEach(say);
    const example = `${base}${suffix}.example.tsx`;
    if (existsSync(example)) portable(readFileSync(example, 'utf8')).forEach((problem) => say(`örnekte ${problem}`));
    for (const { audience, good } of doc.writing.examples) {
      if (audience === 'child' && childWords.test(good)) say(`çocuğa denmeyen kelime: "${good}"`);
      if (audience === 'child') for (const sentence of sentences(good)) if (countWords(sentence) > wordLimits.child) say(`çocuk cümlesi en çok ${wordLimits.child} kelime: "${good}"`);
    }
    for (const name of [...doc.related, ...doc.whenNot.flatMap((x) => (x.use ? [x.use] : []))]) if (!names.has(name)) say(`"${name}" diye bir bileşen yok`);
    if (doc.related.includes(c.name)) say('related kendisini göstermez');
    for (const token of doc.motion.moments.flatMap((x) => x.tokens)) if (!tokens.has(token)) say(`"${token}" diye bir token yok`);

    const rulesFile = `${base}${suffix}.rules.tsx`;
    if (existsSync(rulesFile)) {
      const text = readFileSync(rulesFile, 'utf8');
      const drawn = [...text.matchAll(/^ {2}'?([\w-]+)'?: \{\n? *(?:\n|\s)*do:/gm)].map(([, id]) => id!);
      for (const { id } of doc.rules) if (!drawn.includes(id)) say(`"${id}" kuralının çizimi ${c.name}${suffix}.rules.tsx içinde yok`);
      for (const id of drawn) if (!doc.rules.some((rule) => rule.id === id)) say(`"${id}" çizilmiş ama belgede kuralı yok`);
    }
    const stories = `${base}${suffix}.stories.tsx`;
    if (existsSync(stories)) {
      const text = readFileSync(stories, 'utf8');
      const exported = [...text.matchAll(/^export const (\w+)/gm)].map(([, name]) => name!);
      if (!exported.includes('Overview')) say('Overview hikâyesi yok');
      if (!text.includes(`id: '${c.id}'`)) say(`hikâyenin kimliği id: '${c.id}' olmalı`);
      if (!text.includes(`title: 'Bileşenler/${c.group}/${c.name}'`)) say(`hikâyenin yeri title: 'Bileşenler/${c.group}/${c.name}' olmalı`);
      for (const story of [doc.anatomy.story, doc.motion.story]) if (story && !exported.includes(story)) say(`"${story}" diye bir hikâye yok`);
      if (!doc.anatomy.story && exported[0] === 'Overview') say('anatomy.story ver: ilk hikâye Overview olamaz');
    }
    if (c.motion !== 'Yok' && !c.motion.startsWith('Yok') && doc.motion.moments.length === 0) say(`matriste hareketi var ama belgede boş: ${c.motion}`);
  }
  return problems;
}
