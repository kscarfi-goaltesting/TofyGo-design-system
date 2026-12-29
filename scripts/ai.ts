// Yapay zekâ araçlarının okuduğu dosyaları gerçek kaynaktan yazar:
//   node scripts/ai.ts           AGENTS.md ve DESIGN.md içindeki üretilen bloklar, llms.txt, llms-full.txt, MCP verisi
//   node scripts/ai.ts --check   yazmaz; bayat dosya varsa 1 ile çıkar
//   node scripts/ai.ts --data    yalnızca MCP verisi (pnpm install bunu koşar)
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { wordLimits } from '@ds/lint/words';
import { language } from '../packages/lint/src/brand.js';
import { characterMotionNames, momentNames, silentMoments } from '../packages/brand/src/names.ts';
import { neutralWith } from '../packages/brand/src/branded.ts';
import { iconMeta } from '../packages/icons/generated/meta.js';
import type { ComponentInfo, Data, GuideInfo, HookInfo, ScreenInfo, TokenInfo } from '../packages/mcp-server/src/data.ts';
import { componentLine, componentPage, iconLine, motionLine, recipePage, screenPage, table, tokenLine, valueText } from '../packages/mcp-server/src/render.ts';
import type { ComponentDoc, ScreenDoc } from '../apps/docs/src/doc.ts';
import { catalog, familyWords, groupNames, roleWords, rootCode, tokenUse, turkishWords } from './lib/ai-catalog.ts';
import { readApi, withoutRetired } from './lib/api.ts';
import { components as rows, root } from './lib/components.ts';
import { branded, defaultBrand, release, site as address, tarball, version, type PackageName } from './lib/site.ts';

const read = (path: string) => readFileSync(root + path, 'utf8');
const json = (path: string) => JSON.parse(read(path)) as unknown;
/** Kaynağı olmayan bir ad belgeye giremez. */
const must = <T>(value: T | undefined, what: string): T => {
  if (value === undefined) throw new Error(`${what} bulunamadı`);
  return value;
};
const site = `${address}/`;
const { name: brandName, character } = language;
/** Elle yazılan dosyalar yayımlanan adları taşır, sunucunun verisi depodaki adları. Paketleyici ikisini aynı ada getirir. */
const neutral = neutralWith(defaultBrand);

// ─── Veri ──────────────────────────────────────────────────────────

type MetaRow = Omit<TokenInfo, 'words' | 'text' | 'layer'> & { layer: 'ref' | TokenInfo['layer']; description?: string };
const tokens: TokenInfo[] = (json('packages/tokens/dist/meta.json') as MetaRow[]).flatMap(({ id, type, layer, css, js, value, description }) =>
  layer === 'ref' ? [] : [{ id, type, layer, ...(css ? { css } : {}), js, words: [familyWords[id.split('.')[0]!], ...id.split('.').map((part) => roleWords[part.replace(/^on-/, '')]), tokenUse[id]].filter(Boolean).join(' '), ...(description ? { text: description } : {}), value }],
);
const token = (id: string) => must(tokens.find((each) => each.id === id), `Token "${id}"`);

async function readComponents(): Promise<ComponentInfo[]> {
  const api = readApi();
  return Promise.all(
    rows.map(async ({ name, group, web, native, audience, sizes }) => {
      const base = `apps/docs/src/components/${name}/${name}`;
      const { default: doc } = (await import(`${root}${base}.doc.ts`)) as { default: ComponentDoc };
      const { parts, types, vars } = withoutRetired(must(api[name], `${name} prop'ları`), doc.retired);
      const [text, words] = must(catalog[name], `scripts/lib/ai-catalog.ts içinde ${name}`);
      const turkish = must(turkishWords[name], `scripts/lib/ai-catalog.ts içinde ${name} için Türkçe arama sözleri`);
      return {
        name,
        text,
        words: `${words} ${turkish}`,
        group: must(groupNames[group], `"${group}" grubunun İngilizce adı`),
        platforms: [...(web ? (['web'] as const) : []), ...(native ? (['native'] as const) : [])],
        audience,
        sizes,
        summary: doc.summary,
        when: doc.when,
        whenNot: doc.whenNot,
        rules: doc.rules.map(({ do: good, dont, why }) => ({ do: good, dont, why })),
        behavior: doc.behavior,
        motion: doc.motion.moments,
        writing: doc.writing,
        accessibility: doc.accessibility,
        related: doc.related,
        parts,
        types,
        tokens: vars.flatMap((css) => tokens.filter((each) => each.css === css).map(({ id }) => id)),
        example: read(`${base}${web && native ? '' : web ? '.web' : '.native'}.example.tsx`),
      };
    }),
  );
}

/** İki kütüphanenin de dışa açtığı kancalar. Açıklaması `core` içindeki yorumun ilk cümlesidir. */
function readHooks(): HookInfo[] {
  const source = [...readdirSync(`${root}packages/core/src/logic`).map((file) => `logic/${file}`), 'messages/provider.tsx'].map((file) => read(`packages/core/src/${file}`)).join('\n');
  const names = (path: string) => [...read(path).matchAll(/export \{([^}]*)\} from '@ds\/core'/g)].flatMap(([, list]) => list!.split(',').map((name) => name.trim()));
  const native = new Set(names('packages/react-native/src/index.ts'));
  return names('packages/react/src/index.ts')
    .filter((name) => native.has(name) && /^use[A-Z]/.test(name))
    .map((name) => {
      const [, comment, args] = must(new RegExp(`/\\*\\*((?:(?!\\*/)[\\s\\S])*)\\*/\\s*export function ${name}(?:<[^>]*>)?\\(([\\s\\S]*?)\\)(?::| \\{)`).exec(source) ?? undefined, `${name} açıklaması`);
      return { name, text: comment!.replace(/\s*\n?\s*\*?\s+/g, ' ').trim().split(/(?<=\.) /)[0]!, signature: `${name}(${args!.replace(/\s+/g, ' ').trim()})` };
    });
}

interface Manifest {
  motions: { name: string; duration: number; loop: boolean; moment?: string; alt: { en: string }; use: string; avoid: string }[];
}
const manifest = json('packages/motion/generated/manifest.json') as Manifest;
const { haptics } = json('packages/player/generated/manifest.json') as { haptics: { moments: Record<string, string> } };
/** Uygulamada CharacterStage'in oynattıkları. Amblemin ve damganın hareketleri bileşenlerin içindedir. */
const characterMotions = manifest.motions.filter(({ name }) => (characterMotionNames as readonly string[]).includes(name));

/** Tariflerin başlığı ve cümlesi hareket sayfasındadır: `<Recipe id="…" title="…" text="…">`. */
const recipeWords: Record<string, string> = {
  basis: 'press button tap down',
  belirme: 'enter appear slide in rise',
  sirayla: 'stagger sequence list one by one',
  'uzun-yol': 'move travel fly over long way drag drop reorder letter card',
  isaret: 'check mark stamp tick',
  kart: 'flip card turn 3d',
  cubuk: 'progress bar fill',
  damga: 'stamp ink ring',
  panel: 'bottom sheet open close',
  azaltilmis: 'reduced motion accessibility',
};
const recipes = [...read('apps/docs/src/pages/Motion.tsx').matchAll(/<Recipe id="([\w-]+)" title="([^"]+)" text="([^"]+)"/g)].map(([, id, title, text]) => {
  const folder = `apps/docs/src/recipes/${id}/`;
  return { id: id!, title: title!, text: text!, words: must(recipeWords[id!], `${id} tarifinin arama kelimeleri`), files: Object.fromEntries(['web.css', 'web.tsx', 'native.tsx'].filter((file) => existsSync(root + folder + file)).map((file) => [file, read(folder + file)])) };
});

async function readScreens(components: ComponentInfo[]): Promise<ScreenInfo[]> {
  const folder = 'apps/docs/src/screens';
  const names = existsSync(root + folder) ? readdirSync(root + folder).filter((name) => existsSync(`${root}${folder}/${name}/${name}.tsx`) && existsSync(`${root}${folder}/${name}/${name}.doc.ts`)) : [];
  return Promise.all(
    names.map(async (name) => {
      const { default: doc } = (await import(`${root}${folder}/${name}/${name}.doc.ts`)) as { default: ScreenDoc };
      const code = read(`${folder}/${name}/${name}.tsx`);
      return { name, summary: doc.summary, why: doc.why, components: components.map((each) => each.name).filter((each) => new RegExp(`<${each}\\b`).test(code)), code };
    }),
  );
}

// ─── Üretilen bloklar ──────────────────────────────────────────────

const mode = ({ value }: TokenInfo, name: string) => (typeof value === 'string' ? value : must(value[name], name));
/** Adları `tokenUse` içinde bulunan token'lar; sıra oradaki sıradır. */
const used = (...prefixes: string[]) => Object.keys(tokenUse).filter((id) => prefixes.some((prefix) => id === prefix || id.startsWith(`${prefix}.`))).map((id) => ({ ...token(id), use: tokenUse[id]! }));
const colors = (...prefixes: string[]) => table(['Token', 'Light', 'Dark', 'Use'], used(...prefixes).map((each) => [`\`${each.id}\``, `\`${mode(each, 'light')}\``, `\`${mode(each, 'dark')}\``, each.use]));
const values = (...prefixes: string[]) => table(['Token', 'Value', 'Use'], used(...prefixes).map((each) => [`\`${each.id}\``, valueText(each), each.use]));
const byAudience = (...prefixes: string[]) => table(['Token', 'Child', 'Adult', 'Use'], used(...prefixes).map((each) => [`\`${each.id}\``, mode(each, 'child'), mode(each, 'adult'), each.use]));

const readers = { child: 'A friend who shows the next step', parent: 'Plain and calm: what happened, what to do', teacher: 'Short and exact: a number and the next step' };

const blocks = ({ components, hooks }: Data): Record<string, string> => {
  const groups = [...new Set(components.map(({ group }) => group))];
  const peers = (json('packages/react-native/package.json') as { peerDependencies: Record<string, string> }).peerDependencies;
  const install = (names: PackageName[], ...then: string[]) => ['```bash', `R=${release}`, `npm install ${names.map((name) => `$R/${tarball(name)}`).join(' ')}`, ...then, '```'].join('\n');
  const modules = Object.keys(peers).filter((name) => name !== 'react' && name !== 'react-native');
  const code = (text: string) => `\`\`\`tsx\n${text}\n\`\`\``;
  const list = (names: readonly string[]) => names.map((name) => `\`${name}\``).join(', ');
  return {
    root: ['React:', install(['react', 'icons', 'art']), code(rootCode.web), 'React Native, with Expo:', install(['react-native', 'icons', 'art', 'motion'], `npx expo install expo-font ${modules.join(' ')}`), 'Metro must know the `.lottie` files of Tofy, in `metro.config.js`:', `\`\`\`js\n${rootCode.metro}\n\`\`\``, code(rootCode.native), 'If the app shows messages with `useToast`, put `<ToastProvider>` right inside `AppProvider`.', 'Sound and haptics are one more package. Make the player once, outside of any component; everything stays off until the user turns it on.', install(['player']), code(`import { createPlayer } from '@ds/player'; // React Native: '@ds/player/native', with expo-audio and expo-haptics\n\nconst player = createPlayer();\n\n<AppProvider player={player}>…</AppProvider>`)].join('\n\n'),
    peers: `The ranges of the native modules: ${Object.entries(peers).map(([name, range]) => `\`${name}\` ${range}`).join(', ')}.`,
    'first-screen': `\`\`\`tsx\n${read('apps/docs/src/recipes/soru/web.tsx').trim()}\n\`\`\``,
    components: `The system has ${components.length} components.\n\n${groups.map((group) => `### ${group}\n\n${components.filter((each) => each.group === group).map((each) => `- ${componentLine(each).replace(/^(\w+)/, '`$1`')}`).join('\n')}`).join('\n\n')}`,
    hooks: hooks.map(({ name }) => `\`${name}\``).join(', ').concat('.'),
    'color-surface': colors('surface', 'scrim'),
    'color-text': colors('text'),
    'color-fill': colors('fill'),
    'color-border': colors('border', 'icon'),
    'color-tone': table(['Tone', 'Light', 'Dark', 'Use'], used('tone').map((each) => [`\`${each.id.split('.')[1]}\``, `\`${mode(each, 'light')}\``, `\`${mode(each, 'dark')}\``, each.use])),
    type: byAudience('type'),
    space: values('space'),
    size: values('size', 'measure'),
    shape: values('radius', 'line-width'),
    breakpoint: values('breakpoint'),
    icons: `There are ${iconMeta.length} icons in \`@ds/icons\`. Pass the icon itself, not its name: \`<Icon icon={ListenIcon} />\`.`,
    ease: values('ease'),
    motion: values('motion'),
    budget: values('budget'),
    character: table(['Motion', 'Length', 'What he does'], characterMotions.map(({ name, duration, loop, alt }) => [`\`${name}\``, `${duration} ms${loop ? ', loops' : ''}`, alt.en])),
    writing: table(['Reader', 'Longest sentence', 'Tone'], (Object.entries(readers) as [keyof typeof readers, string][]).map(([name, tone]) => [name, `${wordLimits[name]} words`, tone])),
    sound: `Names of the moments: ${list(momentNames)}.\n\nThe ones that can also be felt: ${list(Object.keys(haptics.moments))}.\n\nThe ones that have no sound: ${list(silentMoments)}.`,
  };
};

/** `<!-- ds:begin ad -->` ile `<!-- ds:end -->` arasını yazar. */
function fill(path: string, content: Record<string, string>): string {
  return read(path).replace(/(<!-- ds:begin ([\w-]+) -->)[\s\S]*?(<!-- ds:end -->)/g, (_, begin: string, name: string, end: string) => `${begin}\n${branded(must(content[name], `${path} içindeki "${name}" bloğu`))}\n${end}`);
}

// ─── Konular ───────────────────────────────────────────────────────

/** MCP konusu → dosyadaki `##` başlıkları ve arama kelimeleri. Metin tek yerde durur. */
const topics: [topic: string, file: 'AGENTS.md' | 'DESIGN.md', headings: string[], words: string][] = [
  ['setup', 'AGENTS.md', ['Setup'], 'install provider start fonts metro kurulum'],
  ['screens', 'AGENTS.md', ['Write a screen'], 'build page layout ekran'],
  ['components', 'AGENTS.md', ['Choose a component'], 'which component bileşen'],
  ['never', 'AGENTS.md', ['Never'], 'forbidden rules not allowed yasak'],
  ['checks', 'AGENTS.md', ['Check your work'], 'lint eslint stylelint rules denetim'],
  ['brand', 'DESIGN.md', ['Feel', 'Do and do not'], 'look style identity marka'],
  ['color', 'DESIGN.md', ['Color'], 'palette dark mode contrast renk'],
  ['type', 'DESIGN.md', ['Type'], 'font typography yazı'],
  ['spacing', 'DESIGN.md', ['Spacing and size', 'Layout and breakpoints'], 'size gap responsive radius boşluk boy'],
  ['surfaces', 'DESIGN.md', ['Surfaces and the paw print'], 'shadow elevation card background yüzey pati'],
  ['icons', 'DESIGN.md', ['Icons'], 'icon ikon'],
  ['motion', 'DESIGN.md', ['Motion'], 'animation transition reduced hareket'],
  ...(character ? [['character', 'DESIGN.md', [character], `mascot bear character ${character} ayı`] as (typeof topics)[number]] : []),
  ['sound', 'DESIGN.md', ['Sound'], 'audio haptic vibration moment player music ses titreşim an oynatıcı müzik'],
  ['writing', 'DESIGN.md', ['Writing'], 'copy text tone words metin'],
  ['accessibility', 'DESIGN.md', ['Accessibility'], 'a11y wcag screen reader keyboard erişilebilirlik'],
  ['child-safety', 'DESIGN.md', ['Child safety'], 'children privacy lives streak parent gate çocuk güvenliği'],
  ['prompts', 'DESIGN.md', ['Prompts'], 'request example istek'],
];
function readGuides(files: Record<'AGENTS.md' | 'DESIGN.md', string>): GuideInfo[] {
  return topics.map(([topic, file, headings, words]) => ({
    topic,
    title: headings.join(', '),
    words,
    body: neutral(headings
      .map((heading) => must(new RegExp(`^## ${heading}\\n[\\s\\S]*?(?=^##? |$(?![\\s\\S]))`, 'm').exec(files[file])?.[0], `${file} içinde "${heading}"`))
      .join('\n')
      .replace(/<!-- ds:\w+[^>]*-->\n?/g, '')
      .trim()),
  }));
}

// ─── llms.txt ──────────────────────────────────────────────────────

/** Kitabın içindekiler listesi: bölüm → sayfalar. Bileşenler İngilizce cümleleriyle ayrıca yazılır. */
function bookPages(): { title: string; pages: { title: string; path: string }[] }[] {
  if (!existsSync(`${root}kitap/SUMMARY.md`)) return [];
  return read('kitap/SUMMARY.md').split(/^## /m).slice(1).map((part) => ({
    title: part.split('\n')[0]!.trim(),
    pages: [...part.matchAll(/^\s*\* \[([^\]]+)\]\(([^)]+)\)/gm)].map(([, title, path]) => ({ title: title!, path: path! })).filter(({ path }) => !path.startsWith('bilesenler/') || path === 'bilesenler/README.md'),
  }));
}
const describe = (path: string) => {
  const found = existsSync(`${root}kitap/${path}`) && /^description: "?(.*?)"?$/m.exec(read(`kitap/${path}`))?.[1];
  return found ? `: ${found.replaceAll('\\"', '"')}` : '';
};

function llms({ components, icons }: Data): string {
  const groups = [...new Set(components.map(({ group }) => group))];
  const semantic = tokens.filter(({ layer }) => layer === 'semantic').length;
  return `# ${brandName} Design System

> The design system of ${brandName}, ${language.about}. ${components.length} components with the same names and props for React and React Native, ${semantic} semantic design tokens, ${icons.length} icons and ${characterMotions.length} motions of Tofy the bear.

The book is written in Turkish; code, props, tokens and child-facing copy are English. Every page below is raw Markdown.

Rules to know before writing anything:

- Colors, sizes, durations and fonts come only from tokens. No shadows, gradients or blur. Red is \`danger\`, for adults only.
- One primary button on a screen, at the bottom.
- After a miss: "Not yet. Listen once more." Then a hint, then the answer. No lives, countdown, lost streak or ranking.
- A sentence for a child has at most 8 words.

## Start here

- [AGENTS.md](${site}AGENTS.md): how to build an app with the system, which component to use, what is never allowed, how to check
- [DESIGN.md](${site}DESIGN.md): the visual language with every value in light and dark
- [llms-full.txt](${site}llms-full.txt): everything in one file, with props and examples
- [Storybook](${site}storybook/): every component live, for web
- [React Native preview](${site}native/): the React Native components in the browser

${groups.map((group) => `## Components: ${group}\n\n${rows.filter(({ name }) => components.find((each) => each.name === name)!.group === group).map(({ name, id }) => `- [${name}](${site}bilesenler/${id}.md): ${componentLine(components.find((each) => each.name === name)!).slice(name.length + 2)}`).join('\n')}`).join('\n\n')}

${bookPages().map(({ title, pages }) => `## ${title}\n\n${pages.map((page) => `- [${page.title}](${site}${page.path})${describe(page.path)}`).join('\n')}`).join('\n\n')}
`;
}

function llmsFull(data: Data, files: Record<'AGENTS.md' | 'DESIGN.md', string>): string {
  const clean = (text: string) => text.replace(/<!-- ds:\w+[^>]*-->\n?/g, '').trim();
  const lines = (items: string[]) => items.map((item) => `- ${item}`).join('\n');
  // Başlıklar bir basamak iner: dosyanın kendi bölümleri `#` kalır.
  const under = (text: string) => text.replace(/```[\s\S]*?```|^#+ /gm, (part) => (part.startsWith('`') ? part : `#${part}`));
  return `${[
    '<!-- Üretilen dosya: node scripts/ai.ts -->',
    clean(files['AGENTS.md'].split('\n# Part 2.')[0]!),
    clean(files['DESIGN.md']),
    `# Components\n\nDetails are in Turkish; props and copy are English.`,
    ...data.components.map((component) => under(componentPage(component, data.tokens, { only: ['when', 'props', 'rules', 'behavior', 'writing', 'accessibility', 'example'] }))),
    `# Hooks\n\n${lines(data.hooks.map(({ signature, text }) => `\`${signature}\`: ${text}`))}`,
    `# Motion recipes`,
    ...data.recipes.map((recipe) => under(recipePage(recipe))),
    ...(character ? [`# ${character} motions\n\n${lines(data.motions.map(motionLine))}`] : []),
    `# Example screens`,
    ...data.screens.map((screen) => under(screenPage(screen))),
    `# Semantic tokens\n\n${lines(data.tokens.filter(({ layer }) => layer === 'semantic').map(tokenLine))}`,
    `# Icons\n\n${lines(data.icons.map((icon) => iconLine(icon).split('. Web:')[0]!))}`,
  ].join('\n\n')}\n`;
}

// ─── Çıktı ─────────────────────────────────────────────────────────

/** Her kayıt bir satır: farkı okunur, dosya küçük kalır. */
const rowsOf = (data: Data) => `{\n${Object.entries(data).map(([key, list]) => `${JSON.stringify(key)}: ${Array.isArray(list) ? `[\n${list.map((item) => JSON.stringify(item)).join(',\n')}\n]` : JSON.stringify(list)}`).join(',\n')}\n}\n`;

/** Sunucunun verisi depoya girmez, kurulumdan sonra yazılır: `pnpm prepare`. */
const dataPath = 'packages/mcp-server/generated/data.json';

/** Üretilen her dosya: yol → içerik. */
export async function files(): Promise<Map<string, string>> {
  const components = await readComponents();
  const data: Data = {
    version,
    brand: { id: defaultBrand.id, name: brandName, about: language.about, ...(character ? { character } : {}) },
    components,
    hooks: readHooks(),
    tokens,
    icons: iconMeta.map(({ name, exportName, category, tags, childAllowed, motion }) => ({ name, exportName, category, words: [...tags.en, ...tags.tr].join(', '), child: childAllowed, ...(motion ? { motion } : {}) })),
    motions: characterMotions.map(({ name, duration, loop, moment, alt, use, avoid }) => ({ name, duration, loop, ...(moment ? { moment } : {}), alt: alt.en, use, avoid })),
    recipes,
    guides: [],
    screens: await readScreens(components),
  };
  const content = blocks(data);
  const written = { 'AGENTS.md': fill('AGENTS.md', content), 'DESIGN.md': fill('DESIGN.md', content) };
  data.guides = readGuides(written);
  return new Map([...Object.entries(written), ['llms.txt', branded(llms(data))], ['llms-full.txt', branded(llmsFull(data, written))], [dataPath, rowsOf(data)]]);
}

/** Diskteki hâli kaynaktan geride kalmış dosyalar. */
export async function stale(): Promise<string[]> {
  return [...(await files())].filter(([path, content]) => !existsSync(root + path) || read(path) !== content).map(([path]) => path);
}

if (process.argv[1] === new URL(import.meta.url).pathname) {
  if (process.argv.includes('--data')) {
    mkdirSync(dirname(root + dataPath), { recursive: true });
    writeFileSync(root + dataPath, (await files()).get(dataPath)!);
  } else if (process.argv.includes('--check')) {
    const found = await stale();
    console.log(found.length ? `Bayat: ${found.join(', ')}. Çözüm: node scripts/ai.ts` : 'Yapay zekâ dosyaları taze.');
    process.exitCode = found.length ? 1 : 0;
  } else {
    for (const [path, content] of await files()) {
      mkdirSync(dirname(root + path), { recursive: true });
      writeFileSync(root + path, content);
      console.log(`${path}  ${Math.round(Buffer.byteLength(content) / 1024)} KB`);
    }
  }
}
