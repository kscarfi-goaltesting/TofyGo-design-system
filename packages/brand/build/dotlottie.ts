import { crc32, deflateRawSync } from 'node:zlib';

interface Entry {
  path: string;
  content: Buffer;
}

/** En küçük zip: yerel başlıklar, içindekiler, son kayıt. Tarih sabittir, aynı hareket her makinede aynı dosyayı verir. */
const zip = (entries: Entry[]): Buffer => {
  const parts: Buffer[] = [];
  const index: Buffer[] = [];
  let offset = 0;
  for (const { path, content } of entries) {
    const name = Buffer.from(path);
    const data = deflateRawSync(content, { level: 9, memLevel: 9 });
    // İki başlığın ortak alanları: sürüm, bayrak, deflate, 1 Ocak 2026 00.00, sağlama, boyutlar, ad uzunluğu.
    const common = Buffer.alloc(26);
    common.writeUInt16LE(20, 0);
    common.writeUInt16LE(8, 4);
    common.writeUInt16LE((46 << 9) | (1 << 5) | 1, 8);
    common.writeUInt32LE(crc32(content), 10);
    common.writeUInt32LE(data.length, 14);
    common.writeUInt32LE(content.length, 18);
    common.writeUInt16LE(name.length, 22);
    parts.push(Buffer.from('PK\x03\x04', 'latin1'), common, name, data);
    const tail = Buffer.alloc(14);
    tail.writeUInt32LE(offset, 10);
    index.push(Buffer.from('PK\x01\x02\x14\x00', 'latin1'), common, tail, name);
    offset += 30 + name.length + data.length;
  }
  const directory = Buffer.concat(index);
  const end = Buffer.alloc(22);
  end.write('PK\x05\x06', 'latin1');
  end.writeUInt16LE(entries.length, 8);
  end.writeUInt16LE(entries.length, 10);
  end.writeUInt32LE(directory.length, 12);
  end.writeUInt32LE(offset, 16);
  return Buffer.concat([...parts, directory, end]);
};

/** dotLottie 1.0: manifest.json ve animations/<ad>.json. iOS, Android ve web oynatıcılarının üçü de bu sürümü açar. */
export const packDotLottie = (name: string, json: string, loop: boolean, by: { generator: string; author: string }): Uint8Array =>
  zip([
    {
      path: 'manifest.json',
      content: Buffer.from(JSON.stringify({ version: '1.0', ...by, animations: [{ id: name, loop, autoplay: true, speed: 1, direction: 1 }] })),
    },
    { path: `animations/${name}.json`, content: Buffer.from(json) },
  ]);
