/**
 * Cevap çubuğu ya da kutlama kendi ekranında odağı bilerek alır. Belgedeki örnek ise kişi ona dokunmadan almaz:
 * klavyeyle gezen kişi sayfaya baştan başlar, bastığı "Yeniden oynat" butonunda kalır.
 * Çerçevedeki örnek adresindeki `example` ile tanınır (`doc/stage.tsx`, kitapta `sayfalar.ts`).
 */
const framed = new URLSearchParams(location.search).has('example');
const exampleOf = (element: Element) => (framed ? document.documentElement : element.closest('.doc-live'));

const { focus } = HTMLElement.prototype;
let touched: Element | null = null;
for (const type of ['pointerdown', 'keydown', 'click'])
  window.addEventListener(
    type,
    ({ target }) => {
      touched = target instanceof Element ? exampleOf(target) : null;
    },
    true,
  );
HTMLElement.prototype.focus = function (options) {
  const example = exampleOf(this);
  if (!example || example === touched) focus.call(this, options);
};

/**
 * Çerçevedeki örnek, kişi ona dokunmadan dışındaki sayfayı da kaydırmaz: tarayıcı `scrollIntoView` ile bütün üst sayfaları kaydırır.
 * Sayfanın kendi içindeki örnekleri `doc/still.ts` tutar.
 */
if (framed && window.parent !== window) {
  const { scrollIntoView } = Element.prototype;
  Element.prototype.scrollIntoView = function (this: Element, ...how) {
    if (touched) return scrollIntoView.apply(this, how);
    let page: Window;
    let at: { left: number; top: number };
    try {
      page = window.parent;
      at = { left: page.scrollX, top: page.scrollY };
    } catch {
      // Başka sitedeki sayfanın yeri okunamaz ve geri konamaz: örnek hiç kaymaz.
      return;
    }
    scrollIntoView.apply(this, how);
    page.scrollTo({ ...at, behavior: 'instant' });
  };
}
export {};
