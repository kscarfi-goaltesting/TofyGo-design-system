import { readFileSync } from 'node:fs';
import { createCssVariablesTheme, createHighlighter } from 'shiki';
import type { Plugin } from 'vite';
// Kitap ve yapay zekâ sunucusu da aynı işlevi okur; sunucu paketi kendi klasörünün dışından alamaz.
// eslint-disable-next-line tofygo/no-deep-import
import { platformCode } from '../../../packages/mcp-server/src/platform-code.ts';
import { readApi } from '../../../scripts/lib/api.ts';

const api = 'virtual:tofygo/api';
/** Dosyanın kendi uzantısı adın sonunda kalırsa Vite onu gerçek bir stil dosyası sanar. */
const shown = '\0tofygo-kod:';
const theme = createCssVariablesTheme({ name: 'tofygo', variablePrefix: '--doc-code-' });
let highlighter: ReturnType<typeof createHighlighter> | undefined;

/** Kod renklendirme derleme sırasında yapılır; sayfaya renklendirici inmez. */
export async function highlight(code: string, lang: 'tsx' | 'css' | 'bash' | 'json' = 'tsx'): Promise<string> {
  highlighter ??= createHighlighter({ themes: [theme], langs: ['tsx', 'css', 'bash', 'json'] });
  return (await highlighter).codeToHtml(code.trim(), { lang, theme: 'tofygo' });
}

/**
 * Belge sayfalarının verisi.
 * - `virtual:tofygo/api`: prop tabloları, tiplerden okunur.
 * - `./X.example.tsx?code`: örneğin iki platformdaki hâli, renklendirilmiş.
 * - `./herhangi.css?highlight`: dosyanın kendisi, renklendirilmiş.
 */
export default function tofygoData(): Plugin {
  return {
    name: 'tofygo-data',
    enforce: 'pre',
    async resolveId(id, importer) {
      if (id === api) return `\0${api}`;
      if (!id.endsWith('?highlight')) return null;
      const file = await this.resolve(id.slice(0, -'?highlight'.length), importer, { skipSelf: true });
      return file && `${shown}${file.id}.js`;
    },
    async load(id) {
      if (id === `\0${api}`) return `export default ${JSON.stringify(readApi())};`;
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
      if (!/\/packages\/(?:core\/src\/components|react(?:-native)?\/src)\/.*\.tsx?$/.test(file)) return;
      const module = this.environment.moduleGraph.getModuleById(`\0${api}`);
      if (module) this.environment.moduleGraph.invalidateModule(module);
    },
  };
}
