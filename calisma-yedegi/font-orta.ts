// Yazının gözle görülen ortası, satırın ortasından ne kadar sapıyor? (1em'in yüzdesi; artı: yazı yukarıda)
import { readFileSync } from 'node:fs';
const u16 = (b: Buffer, o: number) => b.readUInt16BE(o), i16 = (b: Buffer, o: number) => b.readInt16BE(o);
for (const file of process.argv.slice(2)) {
  const b = readFileSync(file); const n = u16(b, 4); const t: Record<string, number> = {};
  for (let i = 0; i < n; i++) t[b.toString('latin1', 12 + i * 16, 16 + i * 16)] = b.readUInt32BE(12 + i * 16 + 8);
  const em = u16(b, t.head! + 18), asc = i16(b, t.hhea! + 4), desc = i16(b, t.hhea! + 6), gap = i16(b, t.hhea! + 8);
  const os = t['OS/2']!, x = i16(b, os + 86), cap = i16(b, os + 88), use = (u16(b, os + 62) & 128) !== 0;
  const mid = (asc + desc) / 2;
  console.log(file.split('/').at(-1)!.padEnd(28), `em ${em} asc ${(asc / em).toFixed(3)} desc ${(desc / em).toFixed(3)} gap ${gap} x ${(x / em).toFixed(3)} cap ${(cap / em).toFixed(3)} | küçük harf ortası ${(((x / 2) - mid) / em * 100).toFixed(1)}% büyük harf ortası ${(((cap / 2) - mid) / em * 100).toFixed(1)}%  typo ${use}`);
}
