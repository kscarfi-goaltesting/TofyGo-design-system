// Ses sayfasındaki dalgaların tepe değerleri: `brands/<ad>/sounds/peaks.json`. `pnpm marka` son adımda çağırır.
//   node scripts/peaks.ts            değişen sesleri okur; hiçbiri değişmediyse tarayıcı açılmaz
//   node scripts/peaks.ts acme       yalnızca bir marka
//   node scripts/peaks.ts --check    yazmaz; dosya eskiyse durur (`verify`in `taze` adımı)
import { readFileSync, rmSync, writeFileSync } from 'node:fs';
import { cutOf, freshPeaks, markOf, packPeaks, peakFile, peaksText, readPeaks, stalePeaks, waveSpan, waveSteps } from '../packages/brand/build/peaks.ts';
import { brandIds, readBrand, type Brand, type SoundEntry } from '../packages/brand/build/read.ts';
import { chromium, chromiumOptions } from './lib/browser.ts';

/** Sesi tarayıcı çözer: AAC çözücüsü oradadır, ek araç kurulmaz. Her aralığın en yüksek örneği döner, 0-1. */
async function levelsOf(page: import('playwright').Page, brand: Brand, { files, gain, ...sound }: SoundEntry): Promise<number[]> {
  const data = readFileSync(brand.path('sounds', `${files[0]}.m4a`), 'base64');
  return page.evaluate(
    async ([text, { from, count }, step, loud]) => {
      const { buffer } = Uint8Array.from(atob(text), (letter) => letter.charCodeAt(0));
      const heard = await new OfflineAudioContext(1, 1, 48000).decodeAudioData(buffer);
      const channels = Array.from({ length: heard.numberOfChannels }, (_, index) => heard.getChannelData(index));
      const at = (index: number) => Math.round(((from + index * step) / 1000) * heard.sampleRate);
      return Array.from({ length: count }, (_, index) => channels.reduce((top, samples) => samples.subarray(at(index), at(index + 1)).reduce((most, sample) => Math.max(most, Math.abs(sample)), top), 0) * loud);
    },
    [data, cutOf(sound), waveSpan / waveSteps, gain] as const,
  );
}

const args = process.argv.slice(2);
const check = args.includes('--check');
const wanted = args.filter((arg) => !arg.startsWith('--'));
const brands = (wanted.length ? wanted : brandIds()).map((id) => readBrand(id));
const late = brands.filter((brand) => !freshPeaks(brand));

if (check) {
  for (const { id } of late) console.error(`brands/${id}/${peakFile} seslerin gerisinde. Çözüm: pnpm marka ${id}`);
  if (late.length) process.exitCode = 1;
} else if (late.length) {
  const jobs = late.map((brand) => ({ brand, stale: stalePeaks(brand) }));
  const browser = jobs.some(({ stale }) => stale.length) ? await chromium.launch(chromiumOptions) : undefined;
  const page = await browser?.newPage();
  for (const { brand, stale } of jobs) {
    const known = readPeaks(brand);
    for (const [name, sound] of stale) known[name] = { of: markOf(brand, sound), peaks: packPeaks(await levelsOf(page!, brand, sound)) };
    const text = peaksText(brand, known);
    if (text) writeFileSync(brand.path(peakFile), text);
    else rmSync(brand.path(peakFile), { force: true });
    console.log(`${brand.id}: ${stale.length} sesin dalgası yenilendi.`);
  }
  await browser?.close();
}
