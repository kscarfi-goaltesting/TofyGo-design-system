import { useEffect, useId, useRef, useState, type ReactNode } from 'react';
import type { ComponentDoc } from '../doc.ts';
import { branded } from './branded.ts';
import { Cascade } from './cascade.ts';
import { Chains, type ChainEntry } from './chain.tsx';
import { rows } from './data.ts';
import { kebab } from '../kebab.ts';
import { rootOf } from './measure-read.ts';
import { numbered, partName } from './part-names.ts';
import type { Box } from './place.ts';
import { propertyName } from './property-names.ts';
import { Ring } from './threads.tsx';
import { modeOf, useTokenTable, type Mode, type TokenTable } from './token-table.ts';
import './token-trace.css';

/** Dokunulabilen parça. */
interface Pick {
  /** Parçanın sınıfı: `ds-button__label`. Aynı sınıftan birkaç öğe olabilir. */
  name: string;
  /** Parça çizimindeki adı, yoksa bileşenin ya da iç parçanın adı. Başka bileşenin iç parçasında yoktur. */
  title: string | undefined;
  box: Box;
  mode: Mode;
  entries: ChainEntry[];
}

/** Hangi adın altında hangi tür token durur. Öbür token (`border` içindeki kalınlık) başka bir satırındır. */
const wanted: Record<string, string> = { Zemin: 'color', 'Yazı rengi': 'color', 'Çizim rengi': 'color', Köşe: 'dimension', Yazı: 'typography', 'İç boşluk': 'dimension', Ara: 'dimension', Yükseklik: 'dimension', Genişlik: 'dimension', Hareket: 'transition' };
const order = ['Zemin', 'Yazı rengi', 'Çizim rengi', 'Çizgi rengi', 'Çizgi kalınlığı', 'Köşe', 'Yazı', 'Yükseklik', 'Genişlik', 'İç boşluk', 'Ara', 'Hareket'];
/** Bileşenin adıyla başlayan sınıf o bileşenindir: `ds-icon` → Icon. */
const names = new Map(rows.map(({ name }) => [`ds-${kebab(name)}`, name]));

const visible = (element: Element) => {
  const style = getComputedStyle(element);
  return element.getClientRects().length > 0 && style.visibility !== 'hidden' && style.opacity !== '0' && !element.closest('.ds-hidden');
};

function entriesOf(element: Element, cascade: Cascade, table: TokenTable): ChainEntry[] {
  const found = new Map<string, ChainEntry>();
  const put = (property: string, tokens: string[]) => {
    const plain = propertyName(property);
    for (const variable of tokens) {
      const token = table.css(variable);
      if (!token) continue;
      const where = plain === 'Çizgi' ? (token.type === 'color' ? 'Çizgi rengi' : 'Çizgi kalınlığı') : plain;
      if (!order.includes(where) || (wanted[where] && token.type !== wanted[where])) continue;
      if (!found.has(`${where} ${token.id}`)) found.set(`${where} ${token.id}`, { token, where, css: property.replace(/-(?:start|end)$/, '').replace(/^(?:font-size|line-height|font-weight|font-family)$/, 'font').replace(/^(?:row|column)-gap$/, 'gap') });
    }
  };
  const lined = parseFloat(getComputedStyle(element).borderTopWidth) + parseFloat(getComputedStyle(element).borderBottomWidth) > 0;
  for (const [property, { tokens }] of cascade.all(element)) if (!/^(?:scroll|margin|outline)/.test(property) && (lined || !/^border-(?:color|width)/.test(property))) put(property, tokens);
  // Yazı ve çizim rengini, boyunu atasından alır: orada yazılan token bu parçanın da token'ıdır.
  const written = [...element.childNodes].some((node) => node.nodeType === Node.TEXT_NODE && node.textContent!.trim()) || element.matches('input, textarea, svg');
  if (written) for (const property of ['color', ...(element.matches('svg') ? [] : ['font-size'])]) if (![...found.values()].some(({ where }) => where === propertyName(property))) put(property, cascade.inherited(element, property)?.tokens ?? []);
  return [...found.values()].sort((a, b) => order.indexOf(a.where) - order.indexOf(b.where));
}

/** Canlı örnekte token taşıyan parçalar, dıştan içe. Hikâyenin kendi düzeni (sarmalayan yığın) seçilmez. */
function picksIn(live: Element, corner: DOMRect, id: string, parts: ComponentDoc['anatomy']['parts'], table: TokenTable): Pick[] {
  const cascade = new Cascade();
  const root = rootOf(live, id, parts.map(({ selector }) => selector));
  if (!root) return [];
  const title = (element: Element, own: string) => parts.find(({ selector }) => element.matches(selector))?.name ?? [...element.classList].map((name) => names.get(name)).find(Boolean) ?? (own.startsWith(`ds-${id}__`) ? partName(own) : undefined);
  return [root, ...root.querySelectorAll('[class*="ds-"]')].filter((element) => !element.parentElement?.closest('svg') && !element.matches('.ds-scope') && visible(element)).flatMap((element): Pick[] => {
    const name = [...element.classList].find((one) => one.startsWith('ds-') && !/^ds-(?:press|pill|hidden)$/.test(one));
    const { x, y, width, height } = element.getBoundingClientRect();
    if (!name || width < 2 || height < 2) return [];
    const entries = entriesOf(element, cascade, table);
    return entries.length ? [{ name, title: title(element, name), box: { x: x - corner.x, y: y - corner.y, width, height }, mode: modeOf(element), entries }] : [];
  });
}

/**
 * Token izi. `veil` canlı örneğin üstünü örter: dokunulan parça basılmaz, seçilir. `panel` seçilen parçanın token zincirlerini gösterir.
 * Aynı parçalar düğme olarak da durur; klavyeyle ve ekran okuyucuyla oradan seçilir.
 */
export function useTokenTrace({ id, parts, on }: { id: string; parts: ComponentDoc['anatomy']['parts']; on: boolean }): { veil: ReactNode; panel: ReactNode } {
  const table = useTokenTable();
  const veil = useRef<HTMLDivElement>(null);
  const [picks, setPicks] = useState<Pick[]>([]);
  const [chosen, setChosen] = useState(0);
  const [over, setOver] = useState<number | null>(null);
  const group = useId();
  useEffect(() => {
    if (!on) return;
    const look = () => {
      const live = veil.current?.parentElement?.querySelector('.doc-live');
      if (live) setPicks(picksIn(live, veil.current!.getBoundingClientRect(), id, parts, table));
    };
    look();
    // Prop paneli, tema ya da genişlik değişince parçalar da yer değiştirir.
    const observer = new MutationObserver(look);
    const sized = new ResizeObserver(look);
    const scene = veil.current?.parentElement?.querySelector('.doc-live');
    if (scene) {
      observer.observe(scene, { subtree: true, childList: true, attributes: true, attributeFilter: ['data-size', 'data-variant', 'data-tone', 'data-status', 'data-theme', 'data-audience', 'data-contrast', 'class'] });
      sized.observe(scene);
    }
    return () => {
      observer.disconnect();
      sized.disconnect();
    };
  }, [on, id, parts, table]);
  const at = (x: number, y: number) => {
    const corner = veil.current!.getBoundingClientRect();
    // En küçük kutu en içteki parçadır.
    return picks.map(({ box }, index) => ({ box, index })).filter(({ box }) => x - corner.x >= box.x && x - corner.x <= box.x + box.width && y - corner.y >= box.y && y - corner.y <= box.y + box.height).sort((a, b) => a.box.width * a.box.height - b.box.width * b.box.height)[0]?.index;
  };
  const now = picks[chosen] ?? picks[0];
  const pointed = over === null ? undefined : picks[over];
  // İçerideki başka bileşenin iç parçaları kendi sayfasındadır; burada yalnızca adıyla durur.
  const listed = picks.filter((pick, index) => (pick.title || pick.name.startsWith(`ds-${id}`)) && picks.findIndex(({ name }) => name === pick.name) === index);
  const titles = numbered(listed.map(({ title }) => title));
  return {
    veil: on && (
      // Yalnızca fare ve parmak içindir; klavyenin yolu alttaki parça düğmeleridir.
      <div className="doc-trace__veil" ref={veil} aria-hidden="true" onPointerMove={(event) => setOver(at(event.clientX, event.clientY) ?? null)} onPointerLeave={() => setOver(null)} onClick={(event) => setChosen(at(event.clientX, event.clientY) ?? 0)}>
        {pointed && pointed !== now && <Ring box={pointed.box} dashed />}
        {now && <Ring box={now.box} />}
      </div>
    ),
    panel: on && (
      <div className="doc-trace">
        {now ? (
          <>
            <fieldset className="doc-chips">
              <legend>Örnekte ya da burada bir parçaya dokunun</legend>
              {listed.map(({ name }, index) => (
                <label key={name}>
                  <input type="radio" name={group} checked={now.name === name} onChange={() => setChosen(picks.findIndex((pick) => pick.name === name))} />
                  <span>{titles[index] ?? <code>{branded(`.${name}`)}</code>}</span>
                </label>
              ))}
            </fieldset>
            <Chains entries={now.entries} table={table} mode={now.mode} label={`${now.title ?? branded(now.name)} token’ları`} />
          </>
        ) : (
          <p>Token izi web örneğinden okunur. Native aynı token’ları kullanır.</p>
        )}
      </div>
    ),
  };
}
