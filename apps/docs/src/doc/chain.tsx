import type { TokenMeta } from './links-types.ts';
import { TokenLink } from './tables.tsx';
import type { Mode, TokenTable } from './token-table.ts';
import './chain.css';

/** Token'ın o anki değeri: renkse örneğiyle. */
export function ValueNow({ token, table, mode }: { token: TokenMeta; table: TokenTable; mode: Mode }) {
  const value = table.value(token, mode);
  return (
    <span className="doc-now">
      {token.type === 'color' && <span className="doc-token__swatch" style={{ backgroundColor: value }} aria-hidden="true" />}
      <strong>{value}</strong>
    </span>
  );
}

const layers = [
  { layer: 'ref', title: 'Ham' },
  { layer: 'semantic', title: 'Anlamsal' },
  { layer: 'component', title: 'Bileşen' },
] as const;

export interface ChainEntry { token: TokenMeta; where: string; css?: string }

/** Token zincirleri: ham değerden kullanıldığı özelliğe, her katman kendi sütununda. Katman atlanıyorsa çizgi oradan geçip gider. */
export function Chains({ entries, table, mode, label, end = 'Nerede' }: { entries: ChainEntry[]; table: TokenTable; mode: Mode; label: string; end?: string }) {
  return (
    <div className="doc-chains">
      <div className="doc-chains__table" role="table" aria-label={label}>
      <div className="doc-chains__head" role="row">
        {[...layers.map(({ title }) => title), end].map((title) => (
          <span key={title} role="columnheader">
            {title}
          </span>
        ))}
      </div>
      {entries.map(({ token, where, css }) => {
        const path = table.chain(token, mode).reverse();
        return (
          <div key={`${where} ${token.id}`} className="doc-chains__row" role="row">
            {layers.map(({ layer }, index) => {
              const steps = path.filter((step) => step.layer === layer);
              // Ham sütunda değer durur: ham token'ı olmayan ölçünün de bir değeri vardır.
              return (
                <span key={layer} className="doc-chains__cell" role="cell" data-empty={(index > 0 && !steps.length) || undefined}>
                  {index === 0 && <ValueNow token={token} table={table} mode={mode} />}
                  {steps.map((step) => (layer === 'ref' ? <code key={step.id}>{step.id}</code> : <TokenLink key={step.id} id={step.id} />))}
                </span>
              );
            })}
            <span className="doc-chains__cell doc-chains__end" role="cell">
              <strong>{where}</strong>
              {css && <code>{css}</code>}
            </span>
          </div>
        );
      })}
      </div>
    </div>
  );
}
