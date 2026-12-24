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
export {};
