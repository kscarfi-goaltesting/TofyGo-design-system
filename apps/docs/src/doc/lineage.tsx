import { useCallback, useMemo, useState, type CSSProperties } from 'react';
import { Graph, order, strata, type Node } from './graph.ts';
import { DocLink } from './layout.tsx';
import { useDocGlobals, useOtherBrand } from './scope.tsx';
import { webUrl } from './stage.tsx';
import { curve, Lines, type Spot } from './threads.tsx';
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

const device = { width: 390, height: 844 };
/** Çizilen ekrana bakma sıklığı ve bileşen görünmüyorsa sıradakine geçmeden önceki bakış sayısı. */
const every = 250;
const patience = 8;

/**
 * Bileşenin geçtiği gerçek bir ekran, bileşen çerçeve içinde. Geniş yerde telefonun tamamı, darda yalnızca o parçanın çevresi görünür.
 * Bileşen her hikâyede çizilmez (çubuk cevaptan sonra gelir): görünene kadar ekranlar ve hikâyeleri sırayla denenir.
 */
export function InScreen({ id, selector }: { id: string; selector: string }) {
  const { pieces } = useLinks();
  const globals = useDocGlobals();
  const other = useOtherBrand();
  const tries = useMemo(() => pieces.filter(({ layer, uses }) => layer === 'screen' && uses.includes(id)).flatMap(({ name, stories = [] }) => stories.map((story) => ({ name, story }))), [pieces, id]);
  const [turn, setTurn] = useState(0);
  const [marks, setMarks] = useState<DOMRect[]>([]);
  const shown = tries[turn] ?? tries[0];
  // Hiçbir hikâyede görünmeyen parça (kutlama) ekrana bir işin sonunda gelir.
  const absent = turn >= tries.length;
  if (!shown || other) return null;
  const find = (frame: HTMLIFrameElement) => {
    let drawn = 0;
    const look = () => {
      const page = frame.contentDocument;
      if (!frame.isConnected || !page) return;
      if (page.querySelector('#storybook-root')?.childElementCount) drawn++;
      const boxes = () => [...page.querySelectorAll(selector)].map((element) => element.getBoundingClientRect()).filter(({ width, height }) => width > 0 && height > 0);
      const [first] = boxes();
      // Ekranın aşağısındaki parçaya çerçevenin kendi sayfası kayar, belge yerinde kalır.
      if (first && first.top >= device.height) frame.contentWindow!.scrollBy(0, first.top - device.height / 2);
      const found = boxes().filter(({ top, bottom, left }) => bottom > 0 && top < device.height && left < device.width);
      setMarks(found);
      if (!found.length && drawn >= patience && turn < tries.length) setTurn(turn + 1);
      else if (drawn < patience * 2) window.setTimeout(look, every);
    };
    look();
  };
  const [mark] = marks;
  return (
    <figure className="doc-glimpse" style={{ '--_top': mark?.top ?? 0, '--_height': mark?.height ?? 0 } as CSSProperties}>
      <div className="doc-glimpse__device">
        <div className="doc-glimpse__screen" inert>
          <iframe key={shown.story} src={webUrl(shown.story, globals)} title={`${id}, ${shown.name} ekranında`} loading="lazy" tabIndex={-1} onLoad={(event) => find(event.currentTarget)} style={{ inlineSize: device.width, blockSize: device.height }} />
          {marks.map((box, index) => (
            <span key={index} className="doc-glimpse__mark" style={{ left: box.x, top: box.y, width: box.width, height: box.height }} />
          ))}
        </div>
      </div>
      <figcaption>
        {absent ? 'Geçtiği ekran: ' : 'Gerçek ekranda: '}
        <DocLink to={shown.story.replace(/--.*$/, '--belge')}>{shown.name}</DocLink>
        {absent && '. Bir işin sonunda gelir, ilk karede görünmez.'}
      </figcaption>
    </figure>
  );
}
