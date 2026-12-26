import { flat, nearest, search, type Index } from '@belge/../../kitap/src/ara.ts';
import { kok } from './Kitap.tsx';

let list: Promise<Index> | undefined;
/** Kitabın kendi arama dizini. İlk arayışta iner. */
export const indir = () => (list ??= fetch(`${kok}varlik/arama.json`).then((answer) => answer.json() as Promise<Index>));

const component = /^bilesenler\/((?!grup-)[a-z0-9-]+)\/$/;
/** Aranan sözün bileşenleri, kitabın aramasındaki sırayla: `modal` yazan Dialog'u bulur. */
export function bilesenler(index: Index, soz: string): string[] {
  return search(index, soz, Infinity).flatMap(({ slug }) => component.exec(slug)?.[1] ?? []);
}
export const yakin = (index: Index, soz: string) => nearest({ ...index, tokens: [] }, soz, 12).flatMap(({ slug }) => component.exec(slug)?.[1] ?? []).slice(0, 3);
export { flat };
