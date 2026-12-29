import { readFileSync } from 'node:fs';
import { createCssVariablesTheme, createHighlighter } from 'shiki';
import type { Plugin } from 'vite';
// Kitap ve yapay zekâ sunucusu da aynı işlevi okur; sunucu paketi kendi klasörünün dışından alamaz.
// eslint-disable-next-line ds/no-deep-import
import { platformCode } from '../../../packages/mcp-server/src/platform-code.ts';
import { peakFile, wavesOf } from '../../../packages/brand/build/peaks.ts';
import { defaultBrand, readBrand } from '../../../packages/brand/build/read.ts';
import { readApi } from '../../../scripts/lib/api.ts';
import { readLinks } from '../src/doc/links.ts';
import { brandFacts } from './brand-facts.ts';

const api = 'virtual:ds/api';
const links = 'virtual:ds/links';
const brands = 'virtual:ds/brands';
const waves = 'virtual:ds/waves';
/** Dosyanın kendi uzantısı adın sonunda kalırsa Vite onu gerçek bir stil dosyası sanar. */
const shown = '\0ds-kod:';
const theme = createCssVariablesTheme({ name: 'ds', variablePrefix: '--doc-code-' });
let highlighter: ReturnType<typeof createHighlighter> | undefined;

/** Kod renklendirme derleme sırasında yapılır; sayfaya renklendirici inmez. */
export async function highlight(code: string, lang: 'tsx' | 'css' | 'bash' | 'json' = 'tsx'): Promise<string> {
  highlighter ??= createHighlighter({ themes: [theme], langs: ['tsx', 'css', 'bash', 'json'] });
  return (await highlighter).codeToHtml(code.trim(), { lang, theme: 'ds' });
}

/**
 * Belge sayfalarının verisi.
 * - `virtual:ds/api`: prop tabloları, tiplerden okunur.
 * - `virtual:ds/links`: hangi bileşen neyle kurulu, hangi token'ı hangi özellikte okuyor. Koddan ve stilden okunur.
 * - `virtual:ds/brands`: her markanın klasöründe ne var.
 * - `virtual:ds/waves`: seslerin tepe değerleri.
 * - `./X.example.tsx?code`: örneğin iki platformdaki hâli, renklendirilmiş.
 * - `./herhangi.css?highlight`: dosyanın kendisi, renklendirilmiş.
 */
export default function dsData(brand?: string): Plugin {
  return {
    name: 'ds-data',
    enforce: 'pre',
    async resolveId(id, importer) {
      if ([api, links, brands, waves].includes(id)) return `\0${id}`;
      if (!id.endsWith('?highlight')) return null;
      const file = await this.resolve(id.slice(0, -'?highlight'.length), importer, { skipSelf: true });
      return file && `${shown}${file.id}.js`;
    },
    async load(id) {
      if (id === `\0${api}`) return `export default ${JSON.stringify(readApi())};`;
      if (id === `\0${links}`) return `export default ${JSON.stringify(await readLinks(brand))};`;
      if (id === `\0${brands}`) return `export default ${JSON.stringify(brandFacts())};`;
      if (id === `\0${waves}`) {
        const own = readBrand(brand ?? defaultBrand);
        this.addWatchFile(own.path(peakFile));
        return `export default ${JSON.stringify(wavesOf(own))};`;
      }
      if (id.startsWith(shown)) {
        const file = id.slice(shown.length, -'.js'.length);
        this.addWatchFile(file);
        const text = readFileSync(file, 'utf8').trim();
        return `export default ${JSON.stringify({ text, html: await highlight(text, file.split('.').at(-1) as 'tsx') })};`;
      }
      if (!id.endsWith('?code')) return null;
      const source = readFileSync(id.slice(0, -'?code'.length), 'utf8');
      const entry = async (platform: 'web' | 'native') => {
        const text = platformCode(source, platform).trim();
        return { text, html: await highlight(text) };
      };
      return `export default ${JSON.stringify({ web: await entry('web'), native: await entry('native') })};`;
    },
    hotUpdate({ file }) {
      if (!/\/packages\/(?:core\/src\/components|react(?:-native)?\/src)\/.*\.(?:tsx?|css)$/.test(file)) return;
      for (const id of file.endsWith('.css') ? [links] : [api, links]) {
        const module = this.environment.moduleGraph.getModuleById(`\0${id}`);
        if (module) this.environment.moduleGraph.invalidateModule(module);
      }
    },
  };
}
