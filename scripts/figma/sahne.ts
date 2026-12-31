// Figma sahnesini açar ve bileşenin bütün hâllerini okur. Belge Storybook'unun derleme ayarını kullanır.
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import type { Capture } from '../../apps/docs/figma/tip.ts';
import { chromium, chromiumOptions } from '../lib/browser.ts';
import { root } from './yuk.ts';

const docs = new URL('apps/docs/', root);
const require = createRequire(new URL('package.json', docs));
/** Başka bileşenin içinde kullanıldığı için birleşim sınırına takılsa da kurulan hâller. `eksik.ts` yazar. */
export const needed = JSON.parse(readFileSync(new URL('ek.json', import.meta.url), 'utf8')) as Record<string, string[]>;
/** Dar telefonda başka dizilen sayfa, telefonun boyunda okunur. */
const heights: Record<string, number> = { StampPress: 844 };
const states = { hover: ['hover'], pressed: ['hover', 'active'], focus: ['focus', 'focus-visible'] } as const;

/** Belge örnekleri mi (`true`), temel sayfanın verilen bölümleri mi, bir ekranın hikâyesi mi? */
export type Doc = boolean | string[] | { ekran: string };
export async function openStage() {
  const { createServer } = (await import(require.resolve('vite'))) as { createServer: (config: object) => Promise<{ listen: () => Promise<unknown>; close: () => Promise<void>; httpServer: { address: () => unknown } | null }> };
  const react = ((await import(require.resolve('@vitejs/plugin-react'))) as { default: () => never }).default;
  const { default: storybook } = await import('../../apps/docs/.storybook/main.ts');
  const base = await storybook.viteFinal!({ plugins: [react()] }, {} as never);
  const server = await createServer({ ...base, configFile: false, root: fileURLToPath(docs), logLevel: 'error', optimizeDeps: { ...base.optimizeDeps, entries: ['figma/sahne.html', 'figma/*.tsx', 'src/components/*/*.tsx'] }, cacheDir: fileURLToPath(new URL('node_modules/.vite-figma', docs)), server: { port: 0, host: '127.0.0.1', hmr: false, watch: null } });
  await server.listen();
  const address = server.httpServer!.address() as { port: number };
  const browser = await chromium.launch(chromiumOptions);
  // Uzun pencere: ekranın boyuna bakan ölçüler en büyük hâlini alır.
  const page = await browser.newPage({ viewport: { width: 1400, height: 1400 } });
  page.on('pageerror', (error) => console.error(`sahne: ${error.message}`));
  const drawn = () => page.waitForFunction(() => document.querySelectorAll('.ds-art:not([data-ready])').length === 0, undefined, { timeout: 20_000 });
  const open = async (name: string, theme = 'light', extra: string[] = [], doc: Doc = false, bare: string[] = []) => {
    // Örnek ekranın penceresi cihazın boyudur, onu çağıran verir: `useAtLeast` pencereye bakar.
    if (!doc || typeof doc !== 'object' || Array.isArray(doc)) await page.setViewportSize({ width: 1400, height: (doc ? undefined : heights[name]) ?? 1400 });
    await page.goto(`http://127.0.0.1:${address.port}/figma/sahne.html?bilesen=${name}&tema=${theme}${extra.map((key) => `&ek=${encodeURIComponent(key)}`).join('')}${bare.length ? `&yalin=${bare.join()}` : ''}${Array.isArray(doc) ? `&sayfa${doc.map((id) => `&bolum=${id}`).join('')}` : typeof doc === 'object' ? `&ekran=${doc.ekran}` : doc ? '&belge' : ''}`);
    await page.waitForFunction(() => 'about' in window || 'failed' in window, undefined, { timeout: 40_000 });
    const failed = await page.evaluate(() => window.failed);
    if (failed) throw new Error(failed);
    await page.evaluate(() => window.ready);
    await drawn();
    // Temel sayfanın kod örnekleri sonradan iner: yazısı durulana kadar beklenir.
    for (let seen = -1, now = 0; Array.isArray(doc) && seen !== now; ) {
      seen = now;
      await page.waitForTimeout(1500);
      now = await page.evaluate(() => document.body.textContent!.length);
    }
    // Bekleme işareti hemen değil, `loadingShow` kadar sonra gelir: okuma onu da görmelidir.
    await page.waitForTimeout(1200);
  };
  /** Fare ve klavye durumları tarayıcının kendi sınıflarıyla verilir. */
  const force = async ({ target, focus }: Capture['spec'], combos: Capture['combos']) => {
    const client = await page.context().newCDPSession(page);
    await client.send('DOM.enable');
    await client.send('CSS.enable');
    const { root: top } = await client.send('DOM.getDocument', { depth: 0 });
    for (const [i, { state }] of combos.entries()) {
      if (typeof state !== 'string' || !(state in states)) continue;
      // Fare ve parmak, öğeyle birlikte onu saran kutuların da üstündedir. Odak yalnızca öğenindir.
      await page.evaluate(({ i, part, alone }) => {
        const root = document.querySelector(`[data-case="${i}"] [data-figma-root]`);
        if (!root) return;
        const found = !part || part === ':scope' || root.matches(part) ? root : root.querySelector(part);
        for (let at: Element | null = found; at; at = alone || at === root ? null : at.parentElement) at.setAttribute('data-figma-hal', String(i));
      }, { i, part: state === 'focus' ? (focus ?? target) : target, alone: state === 'focus' });
      // Bu hâlde basılan parça yok: durum varsayılanla aynı kalır ve elenir.
      const { nodeIds } = await client.send('DOM.querySelectorAll', { nodeId: top.nodeId, selector: `[data-figma-hal="${i}"]` });
      for (const nodeId of nodeIds) await client.send('CSS.forcePseudoState', { nodeId, forcedPseudoClasses: [...states[state as keyof typeof states]] });
    }
    // Zorlanan durum `:has()` kurallarını kendiliğinden uyandırmıyor: sayfa bir kez baştan hesaplanır.
    await page.evaluate(() => {
      document.body.style.display = 'none';
      void document.body.offsetHeight;
      document.body.style.display = '';
    });
  };
  return { browser, page, open, drawn, force, close: async () => (await browser.close(), await server.close()) };
}

export async function capture(stage: Awaited<ReturnType<typeof openStage>>, name: string, extra: string[] = needed[name] ?? [], doc: Doc = false): Promise<Capture> {
  await stage.open(name, 'light', extra, doc);
  const { spec, combos } = await stage.page.evaluate(() => window.about());
  await stage.force(spec, combos);
  const shot = await stage.page.evaluate(() => window.capture());
  if (!combos.some(({ state }) => state)) return shot;
  // Görünüşü değiştirmeyen durum varyant olmaz.
  // Kimlik, durum işareti ve küsurat görünüş değildir.
  const look = (raw: unknown) => JSON.stringify(raw, (key, value: unknown) => (key === 'props' || key === 'data' ? undefined : typeof value === 'number' ? Math.round(value * 10) / 10 : value));
  const seen = new Map(combos.map((combo, i) => [JSON.stringify(combo), look(shot.plain[i])]));
  // Basılamayan satır odak da almaz: `onPress` yoksa yalnız durağan hâli vardır.
  const keep = combos.map((combo, i) => combo.state === 'default' || (combo.onPress !== false && seen.get(JSON.stringify({ ...combo, state: 'default' })) !== look(shot.plain[i])));
  const states = (spec.states ?? []).filter((state) => combos.some((combo, i) => keep[i] && combo.state === state));
  const pick = <T,>(list: T[]) => list.filter((_, i) => keep[i]);
  // Bileşenin kendi `state` prop'u (Stamp) eksendir, kalır.
  const named = states.length || !spec.states?.length ? pick(combos) : pick(combos).map(({ state: _, ...combo }) => combo);
  return { ...shot, spec: { ...spec, states }, combos: named, heights: pick(shot.heights), plain: pick(shot.plain), dark: pick(shot.dark), wider: pick(shot.wider), fine: pick(shot.fine), other: pick(shot.other), coarse: pick(shot.coarse) };
}
