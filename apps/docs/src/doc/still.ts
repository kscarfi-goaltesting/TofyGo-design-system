/**
 * Belge sayfası açılırken kendi kendine kaymaz.
 * Bazı bileşenler (ipucu, tanıtım balonu) açılınca kendini görünür yere getirir. Çizimlerde hep açık dururlar, okur sayfanın ortasından başlardı.
 * Örneğin kendi kutusu yine kayar. Okur örneğe dokunduysa sayfa da kayar.
 */
let touched: Element | null = null;
for (const kind of ['pointerdown', 'keydown'] as const) {
  document.addEventListener(kind, ({ target }) => (touched = target instanceof Element ? target.closest('.doc-live') : null), true);
}
const bring = Element.prototype.scrollIntoView;
Element.prototype.scrollIntoView = function (this: Element, ...how) {
  const example = this.closest('.doc-live');
  const { scrollX, scrollY } = window;
  bring.apply(this, how);
  if (example && example !== touched) window.scrollTo({ left: scrollX, top: scrollY, behavior: 'instant' });
};

/** Kutu ilk kez görününce ölçer, hareketi bitince bir kez daha. Yalnızca görünürken çizilen parçalar o zaman yerini alır. */
export function onSight(box: Element, measure: () => void): () => void {
  let timer: number | undefined;
  const observer = new IntersectionObserver((entries) => {
    if (!entries.some(({ isIntersecting }) => isIntersecting)) return;
    observer.disconnect();
    requestAnimationFrame(measure);
    timer = window.setTimeout(measure, 600);
  });
  observer.observe(box);
  return () => {
    observer.disconnect();
    window.clearTimeout(timer);
  };
}
