import { useCallback, useMemo, useRef, useState } from 'react';
import { ArrowRightIcon } from '@ds/icons';
import { Combobox, Icon } from '@ds/react';
import { setHash, useHash } from '../doc/anchor.ts';
import { useTokenMeta } from '../doc/data.ts';
import { Graph, order, strata, type Node, type Stratum } from '../doc/graph.ts';
import { Facts } from '../doc/kit.tsx';
import { Hero, Page, Section } from '../doc/layout.tsx';
import { More } from '../doc/more.tsx';
import { Lines, rail, type Spot } from '../doc/threads.tsx';
import { useLinks } from '../doc/token-table.ts';
import { walk } from '../doc/walk.ts';
import { useWide } from '../doc/wide.ts';
import './map.css';

/** Sayfa ilk açıldığında seçili olan: hem altında hem üstünde bağı olan bir bileşen. */
const opening = 'FeedbackBar';
/** Haritanın çizildiği en dar yer. Daha darda aynı bilgi liste olarak okunur. */
const mapFrom = 900;

type Pick = (id: string) => void;
const plural = (list: { count: number; one: string }[]) => list.filter(({ count }) => count > 0).map(({ count, one }) => `${count} ${one}`).join(' ve ');
/** Değişirse kaç bileşen ve ekran etkilenir? */
const impact = (nodes: Node[]) => {
  const count = (...layers: Stratum[]) => nodes.filter(({ layer }) => layers.includes(layer)).length;
  return { components: count('base', 'composite', 'product'), screens: count('screen') };
};

/** Seçilen parça: adı sayfasına götürür, yanında değişince neyin etkilendiği yazar. Harita kayarken üstte kalır. */
function Picked({ graph, node, onPick }: { graph: Graph; node: Node; onPick: Pick }) {
  const { components, screens } = impact(graph.reach(node.id));
  const touched = plural([{ count: components, one: 'bileşen' }, { count: screens, one: 'ekran' }]);
  return (
    <div className="doc-map__picked">
      <div className="doc-map__who" aria-live="polite">
        <h3 className="doc-map__name">
          {node.url ? (
            <a href={node.url} target="_top">
              {node.name}
              <Icon icon={ArrowRightIcon} tone="inherit" label={node.count === undefined ? 'sayfasını aç' : 'token’larını aç'} />
            </a>
          ) : (
            node.name
          )}
        </h3>
        <p>
          {strata[node.layer].name}
          {node.count !== undefined && `, ${node.count} token`}. {touched ? `Değişirse ${touched} etkilenir.` : 'Değişirse başka bir parça etkilenmez.'}
        </p>
      </div>
      <Combobox label="Parça ara" hideLabel size="sm" placeholder="Button, field, space…" options={graph.nodes.map(({ id, name, layer }) => ({ value: id, label: name, description: strata[layer].name }))} value={node.id} onChange={(id) => id && onPick(id)} emptyMessage="Bu adla bir parça yok. Daha kısa yazın." />
    </div>
  );
}

/** Bağlar yazıyla: haritadaki çizgilerin listesi. */
function Relations({ graph, node, onPick }: { graph: Graph; node: Node; onPick: Pick }) {
  const sides = [
    { title: 'Kullandıkları', nodes: graph.uses(node.id), none: 'Başka bir şey kullanmaz.' },
    { title: 'Onu kullananlar', nodes: graph.users(node.id), none: 'Başka bir parçanın içinde geçmez.' },
  ];
  return (
    <div className="doc-map__sides">
      {sides.map(({ title, nodes, none }) => (
        <div key={title}>
          <h3 className="doc-h4">
            {title}
            {nodes.length > 0 && `, ${nodes.length}`}
          </h3>
          {nodes.length === 0 && <p className="doc-map__none">{none}</p>}
          <Bands nodes={nodes} onPick={onPick} />
        </div>
      ))}
    </div>
  );
}

/** Katman katman adlar. Dokununca seçilir. */
function Bands({ nodes, onPick }: { nodes: Node[]; onPick: Pick }) {
  return order.map((layer) => {
    const list = nodes.filter((node) => node.layer === layer);
    return (
      list.length > 0 && (
        <div key={layer} className="doc-map__group">
          <p className="doc-map__layer">{strata[layer].name}</p>
          <ul>
            {list.map(({ id, name }) => (
              <li key={id}>
                <button type="button" className="doc-map__node" data-name={name} data-lit onClick={() => onPick(id)}>
                  {name}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )
    );
  });
}

/** Harita: her katman bir şerit. Seçilen parçanın bağları adların arasından geçen raylarla, bağlı adlar zeminiyle yanar. */
function Strata({ graph, node, onPick }: { graph: Graph; node: Node; onPick: Pick }) {
  const [at, setAt] = useState<string>();
  const [uses, users] = useMemo(() => [graph.uses(node.id), graph.users(node.id)] as const, [graph, node]);
  const lit = useMemo(() => new Set([...uses, ...users].map(({ id }) => id)), [uses, users]);
  const route = useCallback(
    (spots: ReadonlyMap<string, Spot>, frame: HTMLElement) => {
      const from = spots.get(node.id);
      const list = frame.querySelector('ul');
      if (!from || !list) return [];
      const lane = parseFloat(getComputedStyle(list).rowGap) / 2;
      const edge = Math.min(...[...spots.values()].map(({ left }) => left));
      const boxes = (nodes: Node[]) => nodes.flatMap(({ id }) => spots.get(id) ?? []);
      return [
        { path: rail(from, boxes(uses), { trunk: edge - lane * 1.5, lane, down: true }) },
        { path: rail(from, boxes(users), { trunk: edge - lane * 2.5, lane, down: false }), dashed: true },
      ];
    },
    [node, uses, users],
  );
  return (
    <div className="doc-map" role="group" aria-label="Parça haritası, ok tuşlarıyla gezilir" onKeyDown={walk}>
      <Lines route={route} />
      {order.map((layer) => {
        const all = graph.nodes.filter((other) => other.layer === layer);
        // Bileşen token'ı grubu bileşenin adını taşır; yalnızca seçime bağlı olanlar yer tutar.
        const shown = layer === 'token' ? all.filter(({ id }) => lit.has(id) || id === node.id) : all;
        return (
          <div key={layer} className="doc-map__band" data-layer={layer}>
            <div className="doc-map__about">
              <p className="doc-map__title">
                {strata[layer].name}
                <span>{all.length}</span>
              </p>
              <p>{strata[layer].about}</p>
            </div>
            <ul aria-label={strata[layer].name}>
              {shown.map(({ id, name }) => (
                <li key={id}>
                  <button type="button" className="doc-map__node" data-walk data-name={name} data-node={id} data-lit={lit.has(id) || undefined} aria-pressed={id === node.id} tabIndex={id === (at ?? node.id) ? 0 : -1} onFocus={() => setAt(id)} onClick={() => onPick(id)}>
                    {name}
                  </button>
                </li>
              ))}
              {layer === 'token' && (
                <li className="doc-map__rest">
                  {shown.length ? `${all.length - shown.length} grup daha var, seçime bağlı değil` : 'Bu seçime bağlı bileşen token’ı yok'}
                </li>
              )}
            </ul>
          </div>
        );
      })}
    </div>
  );
}

/** Dar yerde haritanın yerini tutan liste: katmanı aç, bir parça seç. */
function Everything({ graph, onPick }: { graph: Graph; onPick: Pick }) {
  return (
    <div className="doc-stacked">
      <h3 className="doc-h3">Bütün parçalar</h3>
      {order.map((layer) => {
        const list = graph.nodes.filter((node) => node.layer === layer);
        return (
          <More key={layer} title={`${strata[layer].name}, ${list.length}`}>
            <p className="doc-map__none">{strata[layer].about}</p>
            <ul className="doc-map__all">
              {list.map(({ id, name }) => (
                <li key={id}>
                  <button type="button" className="doc-map__node" data-name={name} onClick={() => onPick(id)}>
                    {name}
                  </button>
                </li>
              ))}
            </ul>
          </More>
        );
      })}
    </div>
  );
}

/** Çizginin açıklamasındaki örneği. */
const Swatch = ({ dashed }: { dashed?: boolean }) => (
  <svg width="32" height="8" aria-hidden="true">
    <path d="M1 4H31" data-dashed={dashed} />
  </svg>
);

function Explorer({ graph }: { graph: Graph }) {
  const box = useRef<HTMLDivElement>(null);
  const top = useRef<HTMLDivElement>(null);
  const wide = useWide(box, mapFrom);
  const node = graph.get(useHash()) ?? graph.get(opening) ?? graph.nodes[0]!;
  const pick: Pick = (id) => {
    setHash(id);
    // Listede seçim en üstte görünür; haritada seçilen yerinde yanar.
    if (!wide) top.current?.scrollIntoView();
  };
  return (
    <div className="doc-map-page" ref={box}>
      <div className="doc-map__top" ref={top}>
        <Picked graph={graph} node={node} onPick={pick} />
      </div>
      {wide ? (
        <>
          <p className="doc-map__legend">
            <span>
              <Swatch />
              Kullandıkları, {graph.uses(node.id).length}
            </span>
            <span>
              <Swatch dashed />
              Onu kullananlar, {graph.users(node.id).length}
            </span>
          </p>
          <Strata graph={graph} node={node} onPick={pick} />
          <More title="Aynı bağlar, liste olarak">
            <Relations graph={graph} node={node} onPick={pick} />
          </More>
        </>
      ) : (
        <>
          <Relations graph={graph} node={node} onPick={pick} />
          <Everything graph={graph} onPick={pick} />
        </>
      )}
    </div>
  );
}

/** Üstüne en çok şey kurulmuş parçalar: değişince en çok yer değişir. */
function Foundations({ graph }: { graph: Graph }) {
  const list = useMemo(
    () =>
      graph.nodes
        .filter(({ layer }) => ['base', 'composite', 'product'].includes(layer))
        .map((node) => ({ node, ...impact(graph.reach(node.id)) }))
        .sort((a, b) => b.components + b.screens - a.components - a.screens)
        .slice(0, 8),
    [graph],
  );
  const most = list[0]!.components + list[0]!.screens;
  return (
    <ol className="doc-map__impact">
      {list.map(({ node, components, screens }) => (
        <li key={node.id}>
          <a className="doc-link" href={node.url} target="_top">
            {node.name}
          </a>
          <span className="doc-map__bar" aria-hidden="true">
            <span style={{ inlineSize: `${((components + screens) / most) * 100}%` }} />
          </span>
          <span>{plural([{ count: components, one: 'bileşen' }, { count: screens, one: 'ekran' }])}</span>
        </li>
      ))}
    </ol>
  );
}

export function MapPage() {
  const links = useLinks();
  const tokens = useTokenMeta();
  const graph = useMemo(() => Graph.whole(links, tokens), [links, tokens]);
  const count = (...layers: Stratum[]) => graph.nodes.filter(({ layer }) => layers.includes(layer)).length;
  return (
    <Page
      strip
      hero={
        <Hero compact tone="calm" group="Temeller" title="Harita" aside={<Facts items={[{ value: count('base', 'composite', 'product'), label: 'bileşen' }, { value: count('part'), label: 'ortak parça' }, { value: tokens.length, label: 'token' }, { value: count('screen'), label: 'ekran' }]} />}>
          <p>Ekran bileşenlerden, bileşen parçalardan, parça token’lardan kurulur. Bir ada dokunun, bağları yansın.</p>
        </Hero>
      }
    >
      <Section id="harita" title="Hangi parça neyden kurulu?" short="Harita">
        <Explorer graph={graph} />
      </Section>
      <Section id="etki" title="En çok yeri etkileyenler" short="Etki" lead="Bunlardan biri değişince yanında yazan kadar bileşen ve ekran da değişir. Sayı, dolaylı bağları da katar.">
        <Foundations graph={graph} />
      </Section>
    </Page>
  );
}
