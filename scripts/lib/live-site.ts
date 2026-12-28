// Yayındaki siteyi deneyen betiklerin sabrı. GitHub Pages, yayından sonra ilk kez istenen dosyaya ara sıra 503 verir: dosya yerindedir,
// ikinci istekte gelir. Betikler 5xx yanıtını en çok dört kez ister ve her yinelemeyi yazar. Dosya yine gelmezse yanıt olduğu gibi
// kalır, denetim düşer. 404 ve sayfa hatası hiç yinelenmez.
import type { Route } from 'playwright';
import { chromium, chromiumOptions } from './browser.ts';

async function insist<T>(address: string, ask: () => Promise<T>, status: (answer: T) => number): Promise<T> {
  for (let turn = 1; ; turn++) {
    const answer = await ask();
    if (status(answer) < 500 || turn === 4) return answer;
    console.log(`… ${status(answer)}, ${turn + 1}. kez isteniyor: ${address}`);
    await new Promise((resolve) => setTimeout(resolve, turn * 2000));
  }
}

export const patientFetch = (address: string, options?: RequestInit) => insist(address, () => fetch(address, options), ({ status }) => status);

const patient = async (route: Route) => {
  try {
    // Yönlendirmeyi tarayıcı izler: yoksa sayfa eski adresinde kalır, göreli bağlantıları kayar.
    await route.fulfill({ response: await insist(route.request().url(), () => route.fetch({ maxRedirects: 0 }), (answer) => answer.status()) });
  } catch {
    // Sayfa bu sırada kapandıysa isteğin sahibi kalmamıştır; bağlantı koptuysa tarayıcı bunu ağ hatası olarak görür.
    await route.abort().catch(() => undefined);
  }
};

/** Yerel sunucuda düz tarayıcı, yayındaki adreste sabırlı tarayıcı açar. */
export async function launch(base: string) {
  const browser = await chromium.launch(chromiumOptions);
  if (new URL(base).hostname === '127.0.0.1') return browser;
  const open = browser.newContext.bind(browser);
  // `newPage` de bağlamını buradan açar.
  browser.newContext = async (options) => {
    const context = await open(options);
    await context.route('**/*', patient);
    return context;
  };
  return browser;
}
