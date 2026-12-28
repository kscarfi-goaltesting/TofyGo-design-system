// Her ses ve müzik dosyası tarayıcının kendi çözücüsüyle açılır: `.m4a` üç tarayıcıda da çalar.
import { describe, expect, test } from 'vitest';
import { soundFiles } from '../../generated/files.js';
import manifest from '../../generated/manifest.json';
import { musicFiles } from '../../generated/music.web.js';

const bytesOf = (data: string) => Uint8Array.from(atob(data), (letter) => letter.charCodeAt(0)).buffer;
const decode = (data: ArrayBuffer) => new OfflineAudioContext(1, 1, 48_000).decodeAudioData(data);
const loudest = (buffer: AudioBuffer) => {
  let peak = 0;
  for (const value of buffer.getChannelData(0)) peak = Math.max(peak, Math.abs(value));
  return peak;
};
/** Kodlayıcının iki uca koyduğu paylar tarayıcıdan tarayıcıya değişir, sn. */
const padding = 0.1;

describe('efektler', () => {
  const files = soundFiles as Record<string, () => Promise<{ default: string }>>;
  const wanted = manifest.sounds.flatMap((sound) => sound.files.map((file) => ({ file, name: file.replace(/^sound\/|\.m4a$/g, ''), sound })));

  test('listedeki her dosya pakettedir', () => {
    expect(Object.keys(files).sort()).toEqual([...new Set(wanted.map(({ name }) => name))].sort());
  });
  test.each(wanted)('$name', async ({ name, sound }) => {
    const buffer = await decode(bytesOf((await files[name]!()).default));
    // Çeşitlerin boyu biraz ayrıdır; hiçbiri duyulan kısımdan kısa olamaz.
    expect(buffer.duration * 1000).toBeGreaterThanOrEqual((('from' in sound ? (sound.from as number) : 0) + sound.audible) * 0.9);
    expect(loudest(buffer)).toBeGreaterThan(0.005);
  });
});

describe('müzik', () => {
  test.each(manifest.music)('$name', async ({ name, duration }) => {
    const response = await fetch((musicFiles as Record<string, string>)[name]!);
    expect(response.ok).toBe(true);
    const buffer = await decode(await response.arrayBuffer());
    // Döngü bu noktada döner: dosya ondan kısa olursa her turda boşluk duyulur.
    expect(buffer.duration).toBeGreaterThanOrEqual(duration / 1000 - 0.001);
    expect(buffer.duration).toBeLessThan(duration / 1000 + padding);
    expect(loudest(buffer)).toBeGreaterThan(0.05);
  });
});
