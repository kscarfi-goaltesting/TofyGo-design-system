import { meta } from './shared.js';

/** Paketlerin dışa açtığı yollar. `package.json` içindeki `exports` ile aynıdır, testi karşılaştırır. */
export const open = {
  react: ['styles.css'],
  brand: ['messages', 'names', 'letters', 'language.json'],
  'react-native': [],
  core: [],
  icons: ['icons/*', 'meta', 'motion', 'svg/*'],
  tokens: ['css', 'tokens.css', 'native', 'postcss', 'meta.json', 'figma.json'],
  motion: ['manifest.json', 'lottie/*', 'dotlottie/*', 'svg/*', 'still/*', 'native', 'native/motions', 'native/stills', 'metro'],
  player: ['music', 'native', 'native/music', 'recorder', 'manifest.json', 'sound/*', 'music/*'],
  art: ['native', 'native/extra', 'fonts.css', 'assets/*'],
  lint: ['stylelint', 'words', 'check', 'nearest'],
  'mcp-server': [],
};

/** @type {import('eslint').Rule.RuleModule} */
export default {
  meta: meta('Paketin iç dosyasından alınmaz.', [{ type: 'object', properties: { repository: { type: 'boolean' } }, additionalProperties: false }]),
  create(context) {
    const { repository = false } = context.options[0] ?? {};
    const check = (/** @type {any} */ node) => {
      const source = node.source?.value ?? '';
      if (typeof source !== 'string') return;
      const say = (/** @type {string} */ message) => context.report({ node: node.source, messageId: 'found', data: { message } });
      const [, name = '', path] = /^@ds\/([^/]+)(?:\/(.+))?$/.exec(source) ?? [];
      if (path && name in open) {
        const allowed = open[/** @type {keyof typeof open} */ (name)];
        const known = path === 'package.json' || allowed.some((item) => item === path || (item.endsWith('/*') && path.startsWith(item.slice(0, -1))));
        if (!known) say(`"${source}" is an internal file and can change without notice. Import from "@ds/${name}" instead.`);
      }
      if (/(?:^|\/)packages\/[\w-]+\/(?:src|dist|generated)\//.test(source) || /node_modules\/@ds\//.test(source)) say(`"${source}" reaches into a package. Import from its "@ds/…" name instead.`);
      if (repository) return;
      if (name === 'ui') say('"@ds/ui" only exists in this system’s own documentation. Import from "@ds/react" on web or "@ds/react-native" in an app.');
      if (name === 'core') say('Do not import "@ds/core" in an app. The same hooks and types come from "@ds/react" and "@ds/react-native".');
    };
    return { ImportDeclaration: check, ExportNamedDeclaration: check, ExportAllDeclaration: check, ImportExpression: check };
  },
};
