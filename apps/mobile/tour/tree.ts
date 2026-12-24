import { execFileSync } from 'node:child_process';
import { app } from './device.ts';

/** Ekran okuyucunun gördüğü bir öğe. Ad ya kendi etiketinden ya içindeki yazılardan gelir. */
export interface Node {
  role: string;
  name: string;
  /** Adı nereden geldi: `label` kendi etiketi, `text` içindeki yazı, `none` adı yok. */
  from: 'label' | 'text' | 'none';
  state: string[];
  bounds: string;
}

/** Açık ekranın ham ağacı. Hareketi hiç durmayan ekranda Android ağacı vermez, önde başka bir pencere varsa ağaç onundur: ikisinde de `null` döner. */
export function dumpTree(): string | null {
  try {
    const text = execFileSync('adb', ['exec-out', 'uiautomator', 'dump', '/dev/tty'], { timeout: 40_000 }).toString();
    const end = text.lastIndexOf('</hierarchy>');
    return end < 0 || !text.includes(`package="${app}"`) ? null : text.slice(text.indexOf('<?xml'), end + '</hierarchy>'.length);
  } catch {
    return null;
  }
}

interface Element {
  attributes: Record<string, string>;
  children: Element[];
}

const entities: Record<string, string> = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'" };
const plain = (text: string) => text.replace(/&(?:#(\d+)|(\w+));/g, (all, code, name) => (code ? String.fromCodePoint(Number(code)) : (entities[name] ?? all)));

function parse(xml: string): Element {
  const root: Element = { attributes: {}, children: [] };
  const open = [root];
  for (const [, closing, body = '', single] of xml.matchAll(/<(\/)?node\b((?:[^>"]|"[^"]*")*?)(\/)?>/g)) {
    if (closing) {
      open.pop();
      continue;
    }
    const element: Element = { attributes: Object.fromEntries([...body.matchAll(/([\w-]+)="([^"]*)"/g)].map(([, key, value]) => [key, plain(value!)])), children: [] };
    open.at(-1)!.children.push(element);
    if (!single) open.push(element);
  }
  return root;
}

/** İçindeki yazılar. Dokunulan öğe kendi başına okunur, adı üsttekine geçmez. */
const wordsIn = ({ children }: Element): string[] =>
  children.filter(({ attributes }) => attributes['clickable'] !== 'true').flatMap((child) => child.attributes['content-desc'] || child.attributes['text'] || wordsIn(child));

/** Uygulamanın dokunulan bütün öğeleri. */
export function touchable(xml: string): Node[] {
  const found: Node[] = [];
  const visit = (element: Element) => {
    const { attributes, children } = element;
    if (attributes['clickable'] === 'true' && attributes['package'] === app) {
      const label = attributes['content-desc'] ?? '';
      const text = attributes['text'] || wordsIn(element).join(' ');
      found.push({
        role: (attributes['class'] ?? '').replace(/^android\.(widget|view)\./, ''),
        name: label || text,
        from: label ? 'label' : text ? 'text' : 'none',
        state: ['checkable', 'checked', 'selected', 'enabled', 'focusable'].filter((key) => attributes[key] === 'true'),
        bounds: attributes['bounds'] ?? '',
      });
    }
    children.forEach(visit);
  };
  visit(parse(xml));
  return found;
}
