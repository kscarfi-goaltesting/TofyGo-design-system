// Figma sahnesini açar ve bileşenin bütün hâllerini okur. Belge Storybook'unun derleme ayarını kullanır.
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import type { Capture } from '../../apps/docs/figma/sahne.tsx';
import { chromium, chromiumOptions } from '../lib/browser.ts';
import { root } from './yuk.ts';

const docs = new URL('apps/docs/', root);
const require = createRequire(new URL('package.json', docs));
const states = { hover: ['hover'], pressed: ['hover', 'active'], focus: ['focus', 'focus-visible'] } as const;

export async function openStage() {
  const { createServer } = (await import(require.resolve('vite'))) as typeof import('vite');
  const react = ((await import(require.resolve('@vitejs/plugin-react'))) as { default: () => import('vite').PluginOption }).default;
  const { default: storybook } = await import('../../apps/docs/.storybook/main.ts');
  const base = await storybook.viteFinal!({ plugins: [react()] }, {} as never);
  const server = await createServer({ ...base, configFile: false, root: fileURLToPath(docs), logLevel: 'error', optimizeDeps: { ...base.optimizeDeps, entries: ['figma/sahne.html', 'figma/*.tsx', 'src/components/*/*.tsx'] }, cacheDir: fileURLToPath(new URL('node_modules/.vite-figma', docs)), server: { port: 0, host: '127.0.0.1', hmr: false, watch: null } });
  await server.listen();
  const address = server.httpServer!.address() as { port: number };
  const browser = await chromium.launch(chromiumOptions);
  // Uzun pencere: ekranın boyuna bakan ölçüler en büyük hâlini alır.
  const page = await browser.newPage({ viewport: { width: 1400, height: 1400 } });
  page.on('pageerror', (error) => console.error(`sahne: ${error.message}`));
  const open = async (name: string, theme = 'light', built: string[] = [], doc = false) => {
    await page.goto(`http://127.0.0.1:${address.port}/figma/sahne.html?bilesen=${name}&tema=${theme}&kopya=${built.join()}${doc ? '&belge' : ''}`);
    await page.waitForSelector('[data-case]', { timeout: 60_000 });
    await page.evaluate(() => window.ready);
    await page.waitForFunction(() => document.querySelectorAll('.ds-art:not([data-ready])').length === 0, undefined, { timeout: 20_000 });
    await page.waitForTimeout(300);
  };
  /** Fare ve klavye durumları tarayıcının kendi sınıflarıyla verilir. */
  const force = async (target: string | undefined, combos: Capture['combos']) => {
    const client = await page.context().newCDPSession(page);
    await client.send('DOM.enable');
    await client.send('CSS.enable');
    const { root: document } = await client.send('DOM.getDocument', { depth: 0 });
    for (const [i, { state }] of combos.entries()) {
      if (!state || state === 'default') continue;
      const { nodeId } = await client.send('DOM.querySelector', { nodeId: document.nodeId, selector: `[data-case="${i}"] > :first-child${target ? ` ${target}` : ''}` });
      if (!nodeId) throw new Error(`${i}. hâlde "${target}" yok`);
      await client.send('CSS.forcePseudoState', { nodeId, forcedPseudoClasses: [...states[state as keyof typeof states]] });
    }
  };
  return { browser, page, open, force, close: async () => (await browser.close(), await server.close()) };
}

export async function capture(stage: Awaited<ReturnType<typeof openStage>>, name: string, built: string[], doc = false): Promise<Capture> {
  await stage.open(name, 'light', built, doc);
  const { spec, combos } = await stage.page.evaluate(() => window.about());
  await stage.force(spec.target, combos);
  return stage.page.evaluate(() => window.capture());
}
