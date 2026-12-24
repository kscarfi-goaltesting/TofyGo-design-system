import { PNG } from 'pngjs';

/** Kırmızı, yeşil, mavi, saydamlık sırasıyla pikseller. */
export interface Picture {
  width: number;
  height: number;
  data: Buffer;
}

export const decode = (file: Buffer): Picture => PNG.sync.read(file);
export const encode = ({ width, height, data }: Picture): Buffer => PNG.sync.write(Object.assign(new PNG({ width, height }), { data }), { colorType: 2, deflateLevel: 9 });

/**
 * Uzun sayfanın ekran ekran alınmış görüntülerini tek görüntü yapar. `offset` sayfanın kaç piksel kaydığıdır.
 * Durum çubuğu yalnızca en üstte, sistem çubuğu yalnızca en altta kalır.
 */
export function stitch(strips: readonly { picture: Picture; offset: number }[], top: number, bottom: number): Picture {
  const [first] = strips;
  if (!first) throw new Error('Birleştirilecek görüntü yok');
  const { width, height: screen } = first.picture;
  const height = strips.at(-1)!.offset + screen;
  const data = Buffer.alloc(width * height * 4);
  strips.forEach(({ picture, offset }, at) => {
    const from = at === 0 ? 0 : top;
    const to = at === strips.length - 1 ? screen : screen - bottom;
    picture.data.copy(data, (offset + from) * width * 4, from * width * 4, to * width * 4);
  });
  return { width, height, data };
}

/** Yarıya indirir: her dört pikselin ortalaması. */
export function half({ width, height, data }: Picture): Picture {
  const w = width >> 1;
  const h = height >> 1;
  const small = Buffer.alloc(w * h * 4);
  for (let y = 0; y < h; y += 1) {
    for (let x = 0; x < w; x += 1) {
      const from = (y * width + x) * 8;
      const under = from + width * 4;
      for (let part = 0; part < 4; part += 1) small[(y * w + x) * 4 + part] = (data[from + part]! + data[from + part + 4]! + data[under + part]! + data[under + part + 4]! + 2) >> 2;
    }
  }
  return { width: w, height: h, data: small };
}
