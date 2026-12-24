import { meta } from './shared.js';

/** Paketlerin dışa açtığı yollar. `package.json` içindeki `exports` ile aynıdır, testi karşılaştırır. */
export const open = {
  react: ['styles.css'],
  'react-native': [],
  core: [],
  icons: ['icons/*', 'meta', 'svg/*'],
  tokens: ['css', 'tokens.css', 'fonts.css', 'native', 'postcss', 'meta.json', 'figma.json'],
  motion: ['manifest.json', 'lottie/*', 'dotlottie/*', 'svg/*', 'still/*', 'sound/*', 'native', 'native/motions', 'native/stills', 'native/sounds', 'metro'],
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
      const [, name = '', path] = /^@tofygo\/([^/]+)(?:\/(.+))?$/.exec(source) ?? [];
      if (path && name in open) {
        const allowed = open[/** @type {keyof typeof open} */ (name)];
        const known = path === 'package.json' || allowed.some((item) => item === path || (item.endsWith('/*') && path.startsWith(item.slice(0, -1))));
        if (!known) say(`"${source}" is an internal file and can change without notice. Import from "@tofygo/${name}" instead.`);
      }
      if (/(?:^|\/)packages\/[\w-]+\/(?:src|dist)\//.test(source) || /node_modules\/@tofygo\//.test(source)) say(`"${source}" reaches into a package. Import from its "@tofygo/…" name instead.`);
      if (repository) return;
      if (name === 'ui') say('"@tofygo/ui" only exists in this system’s own documentation. Import from "@tofygo/react" on web or "@tofygo/react-native" in an app.');
      if (name === 'core') say('Do not import "@tofygo/core" in an app. The same hooks and types come from "@tofygo/react" and "@tofygo/react-native".');
    };
    return { ImportDeclaration: check, ExportNamedDeclaration: check, ExportAllDeclaration: check, ImportExpression: check };
  },
};
