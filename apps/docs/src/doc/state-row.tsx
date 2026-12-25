import { useEffect, useRef, type ReactNode } from 'react';
import { forced, type StateName, type StateRow } from './states.ts';

const read = new WeakSet<CSSStyleSheet>();
/** Sayfadaki her stil dosyasına, hâli sınıf gibi çağıran ikiz kurallar ekler. Kural özgün yerinin hemen arkasına girer, sıra bozulmaz. */
function openStates(): void {
  const walk = (group: CSSStyleSheet | CSSGroupingRule) => {
    for (let index = group.cssRules.length - 1; index >= 0; index--) {
      const rule = group.cssRules[index]!;
      if (rule instanceof CSSStyleRule) {
        const twin = forced(rule.selectorText);
        if (twin) group.insertRule(`${twin} { ${rule.style.cssText} }`, index + 1);
      } else if (rule instanceof CSSGroupingRule) walk(rule);
    }
  };
  for (const sheet of document.styleSheets) {
    if (read.has(sheet)) continue;
    read.add(sheet);
    walk(sheet);
  }
}

/** Geç gelen stil dosyası (sonradan yüklenen bileşen, geliştirirken değişen CSS) hâlleri de getirir. */
const waiting = new Set<() => void>();
let watch: MutationObserver | undefined;
function onStyles(place: () => void): () => void {
  waiting.add(place);
  watch ??= new MutationObserver(() => requestAnimationFrame(() => waiting.forEach((run) => run())));
  if (waiting.size === 1) watch.observe(document.head, { childList: true, subtree: true, characterData: true });
  return () => {
    waiting.delete(place);
    if (waiting.size === 0) watch?.disconnect();
  };
}

/** Parçanın çevresinde kalan pay: odak halkası da sığar. */
const inset = 16;
const focusable = 'button, a[href], input, textarea, [tabindex]';

/** Bileşenin tek hâldeki kopyası: hareketsizdir, basılamaz. Hâl gerçekten yaşanmaz, bileşenin kendi stili çağrılır. */
export function StateView({ state, row: { target = '.ds-press', focus, active, close }, children }: { state: StateName; row: StateRow; children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const window = box.current!;
    const place = () => {
      openStates();
      const part = [...window.querySelectorAll<HTMLElement>(target)].find((element) => element.getClientRects().length > 0);
      if (!part) return;
      if (close) {
        const [outer, inner] = [window.getBoundingClientRect(), part.getBoundingClientRect()];
        // Pencereden geniş parça ortalanmaz, başından gösterilir: yazısı baştan okunur.
        const room = Math.min(inner.x - outer.x - inset, inner.x + inner.width / 2 - (outer.x + outer.width / 2));
        window.scrollLeft += room;
        window.scrollTop += inner.y + inner.height / 2 - (outer.y + outer.height / 2);
      }
      if (state === 'focused' && active) window.querySelector<HTMLElement>(active)!.dataset.active = 'true';
      if (state === 'focused') ((focus && window.querySelector<HTMLElement>(focus)) || (part.matches(focusable) ? part : (part.querySelector<HTMLElement>(focusable) ?? part))).dataset.docState = state;
      if (state !== 'hover' && state !== 'pressed') return;
      // Fare ve parmak, öğeyle birlikte onu saran kutuların da üstündedir. Gizli `input` basılan satırın içindedir.
      for (let element: HTMLElement | null = part; element && element !== window; element = element.parentElement) element.dataset.docState = state;
      for (const input of part.querySelectorAll<HTMLElement>('input')) input.dataset.docState = state;
      if (state === 'pressed') part.dataset.pressed = part.dataset.held = '';
    };
    place();
    const observer = new ResizeObserver(place);
    observer.observe(window);
    // Sonradan yüklenen parça (öneri listesi olan alan) yerine geçtiği öğenin hâlini taşımaz.
    const swaps = new MutationObserver(place);
    swaps.observe(window, { childList: true, subtree: true });
    const forget = onStyles(place);
    // Hikâye bir an sonra çizilirse (çizim, yazı tipi) yeniden bakılır.
    const late = globalThis.setTimeout(place, 600);
    return () => {
      observer.disconnect();
      swaps.disconnect();
      forget();
      globalThis.clearTimeout(late);
    };
  }, [state, target, focus, active, close]);
  return (
    <div className="doc-state" ref={box} inert data-close={close}>
      {children}
    </div>
  );
}

/** Bileşenin yaşayabildiği hâller. Yazı alanının basılı hâli yoktur. */
export const statesOf = (row: StateRow, takes: (prop: string) => boolean): StateName[] => ['rest', 'hover', ...(row.field ? [] : (['pressed'] as const)), 'focused', ...(takes('disabled') ? (['disabled'] as const) : []), ...(takes('loading') ? (['loading'] as const) : [])];
