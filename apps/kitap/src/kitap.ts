// `kitap/` klasörünü okur: SUMMARY.md sırası, ön bilgi, gövde.
import { readdirSync, readFileSync } from 'node:fs';
import { root } from '../../../scripts/lib/components.ts';
import { signOf } from './isaret.ts';
import type { Page } from './markdown.ts';
import type { Tone } from './sayfalar.ts';

export const folder = `${root}kitap/`;

/** Ön bilgi: düz `ad: değer` satırları ve tireli liste. */
export function frontMatter(text: string, path: string): { data: Record<string, string>; keywords: string[]; body: string } {
  const found = /^---\n([\s\S]*?)\n---\n/.exec(text);
  if (!found) throw new Error(`${path}: ön bilgi yok`);
  const data: Record<string, string> = {};
  const keywords: string[] = [];
  for (const line of found[1]!.split('\n')) {
    const item = /^\s+- (.*)$/.exec(line);
    const pair = /^([\w-]+):\s*(.*)$/.exec(line);
    const value = (text: string) => (text.startsWith('"') ? (JSON.parse(text) as string) : text);
    if (item) keywords.push(value(item[1]!));
    else if (pair) data[pair[1]!] = value(pair[2]!);
  }
  return { data, keywords, body: text.slice(found[0].length) };
}

export interface Entry {
  title: string;
  path: string;
  group: string;
  parent: string | undefined;
}
export function summary(): Entry[] {
  let group = '';
  let above: string | undefined;
  return readFileSync(`${folder}SUMMARY.md`, 'utf8')
    .split('\n')
    .flatMap((line) => {
      group = /^## (.*)$/.exec(line)?.[1] ?? group;
      const found = /^( *)\* \[(.*)\]\((.*)\)$/.exec(line);
      if (!found) return [];
      const [, indent, title, path] = found as unknown as [string, string, string, string];
      if (!indent) above = path;
      return [{ title, path, group, parent: indent ? above : undefined }];
    });
}
export const slugFor = (path: string) => path.replace(/README\.md$/, '').replace(/\.md$/, '/');

export function read(): { pages: Page[]; byPath: Map<string, Page> } {
  const pages = summary().map(({ title, path, group, parent }): Page => {
    const { data, keywords, body } = frontMatter(readFileSync(folder + path, 'utf8'), path);
    const heading = /^\s*# (.*)\n/.exec(body);
    if (!heading) throw new Error(`${path}: ilk satır "# Başlık" olmalı`);
    return { path, slug: slugFor(path), title, group, parent, description: data.description ?? '', icon: data.icon ?? '', sign: signOf(data.icon ?? ''), tone: (data.tone ?? 'record') as Tone, generated: 'uretildi' in data, filter: data.suzgec, keywords, source: body.slice(heading[0].length) };
  });
  return { pages, byPath: new Map(pages.map((page) => [page.path, page])) };
}
export const files = () => (readdirSync(folder, { recursive: true }) as string[]).filter((path) => path.endsWith('.md') && !path.startsWith('.gitbook'));
