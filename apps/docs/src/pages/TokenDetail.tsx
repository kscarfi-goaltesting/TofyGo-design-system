import { useMemo, type Ref } from 'react';
import { branded } from '../doc/branded.ts';
import { ValueNow } from '../doc/chain.tsx';
import { Graph, groupId, order, type Node } from '../doc/graph.ts';
import { CopyTile } from '../doc/kit.tsx';
import { NodeName } from '../doc/lineage.tsx';
import type { TokenMeta } from '../doc/links-types.ts';
import { More } from '../doc/more.tsx';
import { propertyNames } from '../doc/property-names.ts';
import { useDocGlobals } from '../doc/scope.tsx';
import { Dotted, plainCode, TokenLink, TokenValue } from '../doc/tables.tsx';
import type { Route, TokenTable } from '../doc/token-table.ts';
import { mapUrl } from '../doc/urls.ts';

const layerNames = { ref: 'Ham', semantic: 'Anlamsal', component: 'Bileşen' } as const;
/** Açık duran yol sayısı. Boşluk gibi her yerde geçen token'da kalanı açılır. */
const first = 12;

/** Bir yoldan ulaşılan parçalar, özellik özellik: "Zemin: Button, Toolbar". */
function RouteRow({ route: { token, readings }, nodes, own }: { route: Route; nodes: ReadonlyMap<string, Node>; own: boolean }) {
  const byProperty = new Map<string, Node[]>();
  for (const [piece, properties] of readings) {
    const node = nodes.get(piece);
    if (node) for (const name of propertyNames(properties)) byProperty.set(name, [...(byProperty.get(name) ?? []), node]);
  }
  const everywhere = readings.find(([piece]) => piece === '*');
  return (
    <li className="doc-token-detail__route">
      <h4>{own ? 'Doğrudan okuyanlar' : <TokenLink id={token.id} />}</h4>
      <dl>
        {everywhere && (
          <div>
            <dt>{propertyNames(everywhere[1]).join(', ')}</dt>
            <dd>bütün bileşenlerin ortak stili</dd>
          </div>
        )}
        {[...byProperty].map(([property, pieces]) => (
          <div key={property}>
            <dt>{property}</dt>
            <dd>
              <ul>
                {pieces
                  .sort((a, b) => order.indexOf(a.layer) - order.indexOf(b.layer) || a.name.localeCompare(b.name, 'en'))
                  .map((node) => (
                    <li key={node.id}>
                      <NodeName node={node} />
                    </li>
                  ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </li>
  );
}

/** Seçilen token: değeri, geldiği yol ve onu kullanan her yer. */
export function TokenDetail({ token, table, title }: { token: TokenMeta; table: TokenTable; title: Ref<HTMLHeadingElement> }) {
  const { theme, contrast, audience } = useDocGlobals();
  const mode = { theme, contrast, audience };
  const nodes = useMemo(() => new Map(Graph.ofPieces(table.links).map((node) => [node.id, node])), [table]);
  const routes = useMemo(() => table.routes(token.id).sort((a, b) => Number(b.token === token) - Number(a.token === token) || b.readings.length - a.readings.length), [table, token]);
  const path = table.chain(token, mode).reverse();
  const inside = table.parts(path[0]!);
  const pieces = new Set(routes.flatMap(({ readings }) => readings.map(([piece]) => piece)).filter((piece) => nodes.has(piece)));
  const list = (some: Route[]) => (
    <ul className="doc-token-detail__routes">
      {some.map((route) => (
        <RouteRow key={route.token.id} route={route} nodes={nodes} own={route.token === token} />
      ))}
    </ul>
  );
  return (
    <div className="doc-token-detail">
      <div className="doc-token-detail__head">
        <h3 className="doc-token-detail__name" ref={title} tabIndex={-1}>
          <Dotted id={token.id} />
        </h3>
        <TokenValue token={token} />
        {token.description && <p>{plainCode(token.description)}</p>}
        {token.css && (
          <CopyTile text={`var(${token.css})`} label={branded(`var(${token.css})`)} className="doc-token-detail__copy">
            <code>{branded(`var(${token.css})`)}</code>
          </CopyTile>
        )}
      </div>
      <div>
        <h4 className="doc-h4">Geldiği yol</h4>
        <ol className="doc-token-detail__path">
          <li>
            <span>Değer</span>
            <span>
              <ValueNow token={token} table={table} mode={mode} />
            </span>
          </li>
          {inside.length > 0 && (
            <li>
              <span>{layerNames.ref}</span>
              <span>
                {inside.map(({ id }) => (
                  <TokenLink key={id} id={id} />
                ))}
              </span>
            </li>
          )}
          {path.map((step) => (
            <li key={step.id} aria-current={step === token || undefined}>
              <span>{layerNames[step.layer]}</span>
              <span>{step === token ? <Dotted id={step.id} /> : <TokenLink id={step.id} />}</span>
            </li>
          ))}
        </ol>
      </div>
      <div>
        <h4 className="doc-h4">Kullanıldığı yerler{pieces.size > 0 && `, ${pieces.size} parça`}</h4>
        {routes.length > 0 ? list(routes.slice(0, first)) : <p>Hiçbir bileşen bu token’ı okumuyor. Ekran kodu doğrudan kullanabilir.</p>}
        {routes.length > first && <More title={`${routes.length - first} token üzerinden daha`}>{list(routes.slice(first))}</More>}
      </div>
      <p>
        <a className="doc-link" href={mapUrl(groupId(token))} target="_top">
          Bu grubu haritada gör
        </a>
      </p>
    </div>
  );
}
