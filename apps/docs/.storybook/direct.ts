import { readdirSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import type { Plugin } from 'vite';

/**
 * Hikâyelerdeki `import { Button } from '@tofygo/ui'` satırını bileşenin kendi dosyasına çevirir.
 * Sayfa yalnızca kullandığı bileşeni yükler, yarım kalmış başka bir bileşen onu bozmaz. Uygulamalar bunu kullanmaz.
 */
export default function directImports(library: 'react' | 'react-native'): Plugin {
  const src = fileURLToPath(new URL(`../../../packages/${library}/src/`, import.meta.url));
  let files = new Map<string, string>();
  const scan = () => {
    files = new Map();
    for (const folder of readdirSync(src, { withFileTypes: true })) {
      if (!folder.isDirectory() || !/^[A-Z]/.test(folder.name)) continue;
      const file = `${src}${folder.name}/${folder.name}.tsx`;
      let code: string;
      try {
        code = readFileSync(file, 'utf8');
      } catch {
        continue;
      }
      for (const [, name] of code.matchAll(/^export (?:function|const|class) (\w+)/gm)) files.set(name!, file);
    }
  };
  // Yalnızca dosyanın başındaki içe aktarmalar çevrilir: aşağıdaki bir kod kutusunun metni olduğu gibi kalır.
  const head = /^(?:\s+|\/\/[^\n]*|\/\*[\s\S]*?\*\/|import\b[^;]*;)*/;
  const pattern = new RegExp(`^import \\{([^}]*)\\} from '(?:@tofygo/ui|@tofygo/${library})';`, 'gm');
  return {
    name: 'tofygo-direct-imports',
    enforce: 'pre',
    transform(code, id) {
      if (!/\/apps\/docs(-native)?\//.test(id) || !/\.tsx?(\?|$)/.test(id) || /[?&]raw/.test(id) || !pattern.test(code)) return null;
      pattern.lastIndex = 0;
      scan();
      const top = head.exec(code)![0];
      return {
        code: `${top.replace(pattern, (_, list: string) => {
          const names = list.split(',').map((name) => name.trim()).filter((name) => name && !name.startsWith('type '));
          const rest = names.filter((name) => !files.has(name.split(' as ')[0]!));
          const lines = names.filter((name) => !rest.includes(name)).map((name) => `import { ${name} } from '${files.get(name.split(' as ')[0]!)}';`);
          if (rest.length) lines.push(`import { ${rest.join(', ')} } from '@tofygo/${library}';`);
          return lines.join(' ');
        })}${code.slice(top.length)}`,
        map: null,
      };
    },
  };
}
