// Canlı parçaların derlemesi. Bir sayfanın betikleri birlikte derlenir: ortak kodları tek dosyada durur, kütüphane iki kez inmez.
// Stil dosyasında yalnızca o betiğin andığı sınıflar ve o sınıfların okuduğu token'lar vardır.
import { readFileSync } from 'node:fs';
import { gzipSync } from 'node:zlib';
import { build, transform, type Plugin } from 'esbuild';
import postcss, { type ChildNode, type Container } from 'postcss';
import dsTokens from '@ds/tokens/postcss';
import { root } from '../../../../scripts/lib/components.ts';
import { valueOf } from '../sema.ts';
import { prune } from '../token.ts';

const library = `${root}packages/react/src/`;
export const tokenSheet = readFileSync(`${root}packages/tokens/dist/tokens.css`, 'utf8');

/** Derlemede doğan modüller: `virtual:…` adıyla içe aktarılır. */
export type Virtual = Record<string, { code: string; loader: 'ts' | 'tsx' }>;
const virtualModules = (modules: Virtual): Plugin => ({
  name: 'virtual',
  setup(at) {
    at.onResolve({ filter: /^virtual:/ }, ({ path }) => ({ path: path.slice('virtual:'.length), namespace: 'virtual' }));
    at.onLoad({ filter: /.*/, namespace: 'virtual' }, ({ path }) => {
      const found = modules[path];
      return found ? { contents: found.code, loader: found.loader, resolveDir: import.meta.dirname } : { errors: [{ text: `virtual:${path} yok` }] };
    });
  },
});

/** Oynatıcı ses açılınca uygulamanın bütün seslerini indirir. Kitapta tek anın sesi çalar, ötekiler pakete girmez. */
const onlySound = (moment: string): Plugin => ({
  name: 'tek-ses',
  setup(at) {
    at.onLoad({ filter: /packages\/player\/generated\/files\.js$/ }, ({ path }) => {
      const line = readFileSync(path, 'utf8').split('\n').find((one) => one.trim().startsWith(`${moment}:`));
      return line ? { contents: `export const soundFiles = {\n${line}\n};`, loader: 'js' } : { errors: [{ text: `${moment} sesi yok` }] };
    });
  },
});

export interface Scripts {
  /** Yazılacak dosyalar: adı → içeriği. */
  files: Map<string, Uint8Array>;
  /** Girişin dosya adı. */
  entry(name: string): string;
  /** Girişin ve ondan sonra inenlerin kodu: stil bundan süzülür. */
  code(name: string): string;
  /** Sayfa açılınca inenlerin sıkıştırılmış boyu. `through`: istenince inen hangi giriş de sayılır? */
  weight(name: string, through?: string[]): number;
}

/** Bir sayfanın girişleri tek derlemededir: ikisinin de kullandığı kod kendi dosyasına çıkar. */
export async function scripts(entries: Record<string, string>, modules: Virtual): Promise<Scripts> {
  const { outputFiles, metafile } = await build({
    entryPoints: Object.entries(entries).map(([out, file]) => ({ in: `${import.meta.dirname}/${file}`, out })),
    outdir: '/canli',
    entryNames: '[name].[hash]',
    chunkNames: 'parca.[hash]',
    plugins: [virtualModules(modules), onlySound('stamp')],
    absWorkingDir: root,
    bundle: true,
    splitting: true,
    format: 'esm',
    minify: true,
    jsx: 'automatic',
    target: 'es2022',
    legalComments: 'external',
    define: { 'process.env.NODE_ENV': '"production"' },
    metafile: true,
    write: false,
  });
  const nameOf = (path: string) => path.split('/').at(-1)!;
  const files = new Map(outputFiles.map(({ path, contents }) => [nameOf(path), contents]));
  const about = new Map(Object.entries(metafile.outputs).map(([path, output]) => [nameOf(path), output]));
  const entry = (name: string) => {
    const found = [...about].find(([, { entryPoint }]) => entryPoint?.endsWith(entries[name]!));
    if (!found) throw new Error(`${name} girişi derlenmedi`);
    return found[0];
  };
  const walk = (start: string, follow: (path: string, kind: string) => boolean) => {
    const seen = new Set([start]);
    for (const file of seen) for (const { path, kind, external } of about.get(file)?.imports ?? []) if (!external && follow(nameOf(path), kind)) seen.add(nameOf(path));
    return [...seen];
  };
  const text = (names: string[]) => names.map((name) => new TextDecoder().decode(files.get(name))).join('\n');
  return {
    files,
    entry,
    code: (name) => text(walk(entry(name), () => true)),
    weight: (name, through = []) => {
      const later = new Set(through.map(entry));
      return walk(entry(name), (path, kind) => kind === 'import-statement' || later.has(path)).reduce((sum, file) => sum + gzipSync(files.get(file)!).length, 0);
    },
  };
}

/** Parantezin dışındaki virgüller. */
function options(list: string): string[] {
  let depth = 0;
  const parts = [''];
  for (const letter of list) {
    depth += letter === '(' ? 1 : letter === ')' ? -1 : 0;
    if (letter === ',' && depth === 0) parts.push('');
    else parts[parts.length - 1] += letter;
  }
  return parts;
}
/** Seçicinin istediği sınıfların hepsi kodda geçiyor mu? `:is(.a, .b)` ikisinden biriyle, `:not(…)` hiçbiri olmadan tutar. */
export function reachable(selector: string, used: ReadonlySet<string>): boolean {
  let plain = '';
  for (let at = 0; at < selector.length; at++) {
    const [head, kind] = /^:(is|where|has|not)\(/.exec(selector.slice(at)) ?? [];
    if (!head) {
      plain += selector[at];
      continue;
    }
    let end = at + head.length;
    for (let depth = 1; depth > 0; end++) depth += selector[end] === '(' ? 1 : selector[end] === ')' ? -1 : 0;
    if (kind !== 'not' && !options(selector.slice(at + head.length, end - 1)).some((option) => reachable(option, used))) return false;
    at = end - 1;
  }
  return [...plain.matchAll(/\.(ds-[\w-]+)/g)].every(([, name]) => used.has(name!));
}

/** Kitaplığın bütün stili, `styles.css` içindeki sırayla. */
const librarySheet = () => [...readFileSync(`${library}styles.css`, 'utf8').matchAll(/@import '(\.[^']+)'/g)].map(([, file]) => readFileSync(library + file, 'utf8')).join('\n');

const emptied = (node: ChildNode): boolean => 'nodes' in node && node.nodes !== undefined && (node as Container).nodes!.every((child) => child.type === 'comment' || emptied(child));

/** Kitaplığın stilinden kodda adı geçen sınıfların kuralları. Sınıf adları kodda tam yazılıdır, parçalardan kurulmaz. */
export async function libraryStyle(code: string): Promise<string> {
  const used = new Set(code.match(/\bds-[a-z][\w-]*/g));
  const sheet = (await postcss([dsTokens()]).process(librarySheet(), { from: undefined })).root;
  sheet.walkRules((rule) => {
    if (rule.parent?.type === 'atrule' && /keyframes$/.test((rule.parent as unknown as { name: string }).name)) return;
    const kept = rule.selectors.filter((selector) => reachable(selector, used));
    if (kept.length === 0) rule.remove();
    else rule.selectors = kept;
  });
  const running = new Set<string>();
  sheet.walkDecls(/^animation(-name)?$|^--/, ({ value }) => value.match(/[\w-]+/g)?.forEach((word) => running.add(word)));
  sheet.walkAtRules(/keyframes$/, (frames) => void (running.has(frames.params) || frames.remove()));
  sheet.walkAtRules((rule) => void (emptied(rule) && rule.remove()));
  return sheet.toString();
}

/** Kodun okuduğu token adları. Ad parçalardan kuruluyorsa (`--ds-tone-${ground}-surface`) kalıba uyanların hepsi gelir. */
export function tokensIn(code: string): string {
  const all = [...new Set([...tokenSheet.matchAll(/(--ds-[\w-]+):/g)].map(([, name]) => name!))];
  const names = new Set<string>();
  for (const [text] of code.matchAll(/--ds-(?:[\w-]|\$\{[^}]*\})+/g)) {
    if (!text.includes('${')) names.add(text);
    else {
      const shape = new RegExp(`^${text.replace(/\$\{[^}]*\}/g, '[\\w-]+')}$`);
      for (const name of all) if (shape.test(name)) names.add(name);
    }
  }
  return [...names].map((name) => `var(${name})`).join(' ');
}

/** `token(breakpoint.md)` değerine döner; kap koşulu yazı boyuyla ölçülür. Sitenin kendi stiliyle aynı kural. */
const inside = (text: string) =>
  text.replace(/token\(([\w.-]+)\)/g, (_, id: string) => valueOf(id).replace(' ', '')).replace(/@container [^{]+/g, (rule) => rule.replace(/(\d+)px/g, (_, px: string) => `${Number(px) / 16}rem`));
export const ownStyle = (...files: string[]) => files.map((file) => inside(readFileSync(`${import.meta.dirname}/${file}`, 'utf8'))).join('\n');
export const small = async (css: string) => (await transform(css, { loader: 'css', minify: true, target: ['chrome120', 'safari17', 'firefox128'] })).code;

/** Betiğin tam stili: token'lar, kitaplığın kuralları, parçanın kendi kuralları. */
export async function styleFor(code: string, own: string, sheet = tokenSheet): Promise<string> {
  const rules = await libraryStyle(code);
  return prune(sheet, [rules, own, tokensIn(code)].join('\n')) + (await small(rules + own));
}
