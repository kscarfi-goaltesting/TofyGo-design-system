// Figma'ya gidecek iş: içinde çalışacak kod ve veri. SVG olarak yüklenir, `calistir/yukleyici.js` okur, çalıştırır, siler.
// Neden SVG: bir çağrının isteği 100 KB'ı geçemez, belge ve token verisi geçer. SVG'deki grup adı Figma'ya harfi harfine gelir (karar 0024).
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';

export const root = new URL('../../', import.meta.url);
export const outDir = new URL('dist-figma/', root);
export const fileKey = 'grURP89Sm9AsoXhiaTFf08';
/** Kullanıcının koyduğu sınır: bir çağrının kodu. Veri buna girmez. */
const codeLimit = 50_000;
const partSize = 400_000;

/** İçeriğin özeti. Figma'da da aynı işlevle hesaplanır (`calistir/ortak.js`), o yüzden sade: FNV-1a, 53 bit. */
export function digest(text: string): string {
  let a = 0x811c9dc5;
  let b = 0x1000193;
  for (let i = 0; i < text.length; i++) {
    const c = text.charCodeAt(i);
    a = Math.imul(a ^ c, 0x01000193);
    b = Math.imul(b ^ c, 0x5bd1e995);
    b ^= b >>> 13;
  }
  return (a >>> 0).toString(16).padStart(8, '0') + (b >>> 0).toString(16).padStart(8, '0');
}

const run = (name: string) => readFileSync(new URL(`calistir/${name}.js`, import.meta.url), 'utf8');

export interface Payload {
  name: string;
  files: string[];
  bytes: number;
}
/** `scripts`: `calistir/` içindeki dosya adları, sırayla eklenir. Sonuncusu sonucu döndürür. */
export function writePayload(name: string, scripts: string[], data: unknown): Payload {
  if (!/^[a-z0-9-]+$/.test(name)) throw new Error(`Yük adı yalnızca küçük harf, rakam ve kısa çizgi olur: ${name}`);
  const code = ['ortak', ...scripts].map(run).join('\n');
  if (code.length > codeLimit) throw new Error(`${name}: kod ${code.length} karakter, sınır ${codeLimit}.`);
  const text = Buffer.from(JSON.stringify({ code, data })).toString('base64');
  const count = Math.ceil(text.length / partSize);
  const id = createHash('sha256').update(text).digest('hex').slice(0, 8);
  mkdirSync(outDir, { recursive: true });
  const files = Array.from({ length: count }, (_, i) => {
    const file = new URL(`${name}.${i + 1}.svg`, outDir);
    const part = text.slice(i * partSize, (i + 1) * partSize);
    writeFileSync(file, `<svg xmlns="http://www.w3.org/2000/svg" width="8" height="8"><g id="yuk.${name}.${id}.${i + 1}.${count}.${part}"><rect width="4" height="4"/><rect x="4" width="4" height="4"/></g></svg>`);
    return file.pathname;
  });
  return { name, files, bytes: text.length };
}
