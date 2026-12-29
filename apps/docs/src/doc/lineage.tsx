import { useCallback, useMemo, useState, type CSSProperties } from 'react';
import { kebab } from '../kebab.ts';
import { Graph, order, strata, type Node } from './graph.ts';
import { DocLink } from './layout.tsx';
import { useDocGlobals, useOtherBrand } from './scope.tsx';
import { ways } from './screen-ways.ts';
import { devices } from './screen.tsx';
import { nativeUrl, webUrl } from './stage.tsx';
import { curve, Lines, Ring, type Spot } from './threads.tsx';
import { useLinks } from './token-table.ts';
import { mapUrl } from './urls.ts';
import './lineage.css';

/** Parçanın adı: sayfası varsa oraya götürür. */
export function NodeName({ node: { name, url } }: { node: Node }) {
  return url ? (
    <a className="doc-link" href={url} target="_top">
      {name}
    </a>
  ) : (
    <code>{name}</code>
  );
}

/** Bir yanda bundan çok ad durmaz; kalanı haritadadır. */
const most = 14;

function Side({ title, nodes, none, id, side }: { title: string; nodes: Node[]; none: string; id: string; side: 'in' | 'out' }) {
  const shown = nodes.slice(0, most);
  return (
    <div className="doc-lineage__side">
      <h3 className="doc-h4">{title}</h3>
      {nodes.length === 0 && <p className="doc-lineage__none">{none}</p>}
      {order.map((layer) => {
        const list = shown.filter((node) => node.layer === layer);
        return (
          list.length > 0 && (
            <div key={layer} className="doc-lineage__group" data-node={`${side}:${layer}`}>
              <span>{strata[layer].name}</span>
              <ul aria-label={strata[layer].name}>
                {list.map((node) => (
                  <li key={node.id}>
                    <NodeName node={node} />
                  </li>
                ))}
              </ul>
            </div>
          )
        );
      })}
      {nodes.length > shown.length && (
        <p className="doc-lineage__none">
          <a className="doc-link" href={mapUrl(id)} target="_top">
            {nodes.length - shown.length} yer daha, haritada
          </a>
        </p>
      )}
    </div>
  );
}

/** Bileşenin iki yanı: kurulduğu parçalar ve kullanıldığı yerler. Koddaki içe aktarmalardan okunur. */
export function Lineage({ id }: { id: string }) {
  const links = useLinks();
  const [uses, users] = useMemo(() => {
    const graph = new Graph(Graph.ofPieces(links));
    return [graph.uses(id), graph.users(id)] as const;
  }, [links, id]);
  const route = useCallback((spots: ReadonlyMap<string, Spot>) => {
    const self = spots.get('self');
    return self ? [...spots].flatMap(([name, spot]) => (name === 'self' ? [] : [{ path: name.startsWith('in:') ? curve(spot, self) : curve(self, spot) }])) : [];
  }, []);
  return (
    <div className="doc-lineage">
      <Lines route={route} />
      <Side title="Kurulduğu parçalar" nodes={uses} none="Başka parça kullanmaz, doğrudan token’larla çizilir." id={id} side="in" />
      <p className="doc-lineage__self">
        <a href={mapUrl(id)} target="_top" data-node="self">
          <strong>{id}</strong>
          Haritada gör
        </a>
      </p>
      <Side title="Kullanıldığı yerler" nodes={users} none="Başka bir parçanın içinde geçmez, doğrudan ekrana konur." id={id} side="out" />
    </div>
  );
}

/** Çizilen ekrana bakma sıklığı ve bileşen görünmüyorsa sıradakine geçmeden önceki bakış sayısı. */
const every = 250;
const patience = 8;

/** Yazının ya da sınıfın butonu. Açık pencere varsa yalnızca onun içinde aranır. */
function target(page: Document, step: string): HTMLElement | undefined {
  const scope = page.querySelector('dialog[open], [role="dialog"], [role="alertdialog"]') ?? page;
  const isClass = step.startsWith('.');
  const found = [...scope.querySelectorAll<HTMLElement>(isClass ? step : 'button, label')].find((element) => element.checkVisibility() && !element.matches(':disabled, [aria-disabled="true"]') && (isClass || element.textContent!.includes(step)));
  // Etikete basılınca tarayıcı odağı alana taşır; alanın kendisine basılır.
  return (found as HTMLLabelElement | undefined)?.control ?? found;
}

/** Parça ekranda görünüyor mu? En az yarısı ekrandadır, üstünde yapışkan bir çubuk ya da açık bir pencere durmaz. */
function isSeen(part: Element, device: { width: number; height: number }): boolean {
  const { left, top, right, bottom } = part.getBoundingClientRect();
  const [start, end] = [Math.max(left, 0), Math.min(right, device.width)];
  const [from, to] = [Math.max(top, 0), Math.min(bottom, device.height)];
  if (start >= end || from >= to || to - from < Math.min(bottom - top, device.height) / 2) return false;
  let over = part.ownerDocument.elementFromPoint((start + end) / 2, (from + to) / 2);
  if (part.contains(over)) return true;
  for (; over && !over.contains(part); over = over.parentElement) if (/sticky|fixed/.test(getComputedStyle(over).position)) return false;
  return true;
}

/**
 * Bileşenin geçtiği gerçek bir ekran, bileşen çerçeve içinde. Geniş yerde ekranın tamamı, darda yalnızca o parçanın çevresi görünür.
 * İlk karede olmayan parçanın yolu `ways` içindedir: çerçeve oraya kendi gider. Kalanlar için ekranlar ve hikâyeleri sırayla denenir.
 */
export function InScreen({ id }: { id: string }) {
  const links = useLinks();
  const globals = useDocGlobals();
  const other = useOtherBrand();
  const way = ways[id];
  const tries = useMemo(() => {
    const reach = new Set(new Graph(Graph.ofPieces(links)).reach(id).map((node) => node.id));
    return (
      links.pieces
        // Yolu yazılan ekranda bağa bakılmaz: harf taşını ekran değil, içindeki oyun dizer.
        .filter((piece) => piece.layer === 'screen' && (way?.screen ? piece.id === `screen/${way.screen}` : reach.has(piece.id)))
        // Bileşeni kendisi kullanan ekran, bir parçanın içinden kullanandan önce gelir.
        .sort((a, b) => Number(b.uses.includes(id)) - Number(a.uses.includes(id)))
        .flatMap(({ name, stories = [], native = [] }) => [...stories.map((story) => ({ name, story, url: webUrl })), ...native.map((story) => ({ name, story, url: nativeUrl }))])
        // Telefonun kendi hikâyesi yalnızca adıyla istenince açılır.
        .filter(({ story, url }) => (way?.story ? story.endsWith(`--${way.story}`) : url === webUrl))
    );
  }, [links, id, way]);
  const [turn, setTurn] = useState(0);
  const [marks, setMarks] = useState<DOMRect[]>([]);
  if (other) return null;
  const shown = tries[turn] ?? tries[0];
  if (!shown) return <p className="doc-lineage__none">Örnek ekranların hiçbirinde görünmez.</p>;
  const absent = way?.brief || turn >= tries.length;
  // Tek yolu olan parça, yavaş cihazda ekranın kurulmasını bekler. Sıradaki yolu olan çabuk vazgeçer.
  const wait = tries.length > 1 ? patience : patience * 6;
  const device = way?.wide ? devices.desktop : devices.phone;
  const find = (frame: HTMLIFrameElement) => {
    const steps = [...(way?.press ?? [])];
    // Açılan pencere odağı kendine çeker; burada okurun odağı yerinde kalır.
    (frame.contentWindow as Window & typeof globalThis).HTMLElement.prototype.focus = () => {};
    let looks = 0;
    const look = () => {
      const page = frame.contentDocument;
      if (!frame.isConnected || !page) return;
      if (page.querySelector('#storybook-root')?.childElementCount) looks++;
      const next = steps[0] && target(page, steps[0]);
      if (next) {
        next.click();
        steps.shift();
        looks = 0;
      }
      const parts = steps.length ? [] : [...page.querySelectorAll(way?.at ?? `.ds-${kebab(id)}`)].filter((part) => part.getBoundingClientRect().height > 0);
      const seen = () => parts.filter((part) => isSeen(part, device)).map((part) => part.getBoundingClientRect());
      let found = seen();
      if (parts[0] && !found.length) {
        // Ekranın aşağısındaki parçaya çerçevenin kendi sayfası kayar, belge yerinde kalır.
        const { top, height } = parts[0].getBoundingClientRect();
        frame.contentWindow!.scrollBy({ top: top + (Math.min(height, device.height) - device.height) / 2, behavior: 'instant' });
        found = seen();
      }
      setMarks(found);
      if (!found.length && looks >= wait && turn < tries.length) setTurn(turn + 1);
      else if (looks < (found.length ? patience : wait) * 2) window.setTimeout(look, every);
    };
    look();
  };
  const [mark] = marks;
  return (
    <figure className="doc-glimpse" data-wide={way?.wide} style={{ '--_wide': device.width, '--_tall': device.height, '--_top': mark?.top ?? 0, '--_height': mark?.height ?? 0 } as CSSProperties}>
      <div className="doc-glimpse__device">
        <div className="doc-glimpse__screen" inert>
          {/* Çerçeve kendi basar: araç çubuğunda ses açık olsa da bu basışlar duyulmaz. */}
          <iframe key={shown.story} src={shown.url(shown.story, { ...globals, sound: 'off' })} title={`${id}, ${shown.name} ekranında`} loading="lazy" tabIndex={-1} onLoad={way?.brief ? undefined : (event) => find(event.currentTarget)} />
          {marks.map((box, index) => (
            <Ring key={index} box={box} />
          ))}
        </div>
      </div>
      <figcaption>
        {absent ? 'Geçtiği ekran: ' : 'Gerçek ekranda: '}
        <DocLink to={shown.story.replace(/--.*$/, '--belge')}>{shown.name}</DocLink>
        {way?.when ? `. ${way.when}` : absent && '. Açılışta görünmez.'}
      </figcaption>
    </figure>
  );
}
