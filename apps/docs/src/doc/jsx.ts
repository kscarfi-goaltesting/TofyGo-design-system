import { isValidElement } from 'react';
import { defaultOf, type PropApi } from './data.ts';

const unquote = (value: string) => value.replace(/^'|'$/g, '');
const toPascal = (name: string) => name.replace(/(?:^|-)(\w)/g, (_, letter: string) => letter.toUpperCase());

/** Örnek dosyanın yolu makineye özgüdür. Kopyalanan kodda yalnızca adı kalır. */
const plainPath = (value: string) => {
  if (value.startsWith('data:')) return `/ornek.${/^data:[a-z]+\/([a-z0-9]+)/.exec(value)?.[1] ?? 'webp'}`;
  const file = /([^/]+?)(?:-[\w-]{8})?\.(webp|png|svg|jpg|mp3|m4a|mp4|vtt|json)(?:\?.*)?$/.exec(value);
  return file && value.includes('/') ? `/${file[1]}.${file[2]}` : value;
};
const quote = (value: string) => (/['\n\\]/.test(value) ? JSON.stringify(value) : `'${value}'`);
const isIcon = (value: object): value is { name: string } => 'paths' in value && 'name' in value;

/** Değerin koddaki yazılışı. Öğe ve sınıf gibi yazılamayanlarda `undefined`. */
function literal(value: unknown, indent: string): string | undefined {
  if (typeof value === 'string') return quote(plainPath(value));
  if (typeof value === 'number' || typeof value === 'boolean' || value === null) return String(value);
  if (typeof value === 'function') return '() => {}';
  if (typeof value !== 'object' || isValidElement(value)) return undefined;
  if (isIcon(value)) return `${toPascal(value.name)}Icon`;
  const list = Array.isArray(value);
  const parts: string[] = [];
  for (const [key, item] of Object.entries(value)) {
    if (item === undefined) continue;
    const text = literal(item, `${indent}  `);
    if (text === undefined) return undefined;
    parts.push(list ? text : `${/^[a-z_$][\w$]*$/i.test(key) ? key : quote(key)}: ${text}`);
  }
  if (parts.length === 0) return list ? '[]' : '{}';
  const [open, close, room] = list ? ['[', ']', ''] : ['{', '}', ' '];
  const flat = `${open}${room}${parts.join(', ')}${room}${close}`;
  return flat.length <= 72 && !flat.includes('\n') ? flat : `${open}\n${parts.map((part) => `${indent}  ${part},\n`).join('')}${indent}${close}`;
}

/** Seçilenlerden kopyalanacak JSX. Varsayılan değer yazılmaz, zorunlu prop hiç atlanmaz. */
export function toJsx(name: string, props: PropApi[], args: Record<string, unknown>, audience: 'child' | 'adult'): string {
  const lines: string[] = [];
  for (const prop of props) {
    const { name: key, required } = prop;
    const value = args[key];
    if (key === 'children') continue;
    const set = defaultOf(prop, audience);
    const fallback = set === undefined ? undefined : unquote(set);
    if (value === undefined || (!required && String(value) === (fallback ?? 'false'))) {
      if (required) lines.push(`/* ${key}: ${prop.type} */`);
      continue;
    }
    const plain = typeof value === 'string' ? plainPath(value) : undefined;
    // Değer döndüren işlevin gövdesi buradan okunamaz: tipi yazılır, içini kullanan doldurur.
    const text = typeof value === 'function' && !/=> (?:void|Promise<void>)\b/.test(prop.type) ? undefined : literal(value, '  ');
    if (value === true) lines.push(key);
    else if (plain !== undefined && !/["\n\\{}]/.test(plain)) lines.push(`${key}="${plain}"`);
    else if (text !== undefined) lines.push(`${key}={${text}}`);
    else if (required) lines.push(`/* ${key}: ${prop.type} */`);
  }
  const { children } = args;
  const inside = children === undefined || children === null ? undefined : typeof children === 'string' || typeof children === 'number' ? String(children) : '…';
  const inline = lines.length ? ` ${lines.join(' ')}` : '';
  const broken = inline.length > 60 || inline.includes('\n');
  const open = broken ? `\n  ${lines.join('\n  ')}\n` : inline;
  if (inside === undefined) return `<${name}${open}${broken ? '' : ' '}/>`;
  return `<${name}${open}>${broken ? `\n  ${inside}\n` : inside}</${name}>`;
}
