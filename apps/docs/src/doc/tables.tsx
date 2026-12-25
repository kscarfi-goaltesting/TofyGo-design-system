import { defaultOf, type ComponentApi, type PropApi, type TokenMeta, type TypeApi } from './data.ts';
import { Fragment, useEffect, useRef, useState } from 'react';
import { useDocGlobals } from './scope.tsx';
import { byScale, defaultText, sizeText, type SizeTable } from './sizes.ts';
import { Live, type LiveStory } from './story.tsx';

const onlyIn = { web: 'Yalnızca web', native: 'Yalnızca native' };

function PropRow({ prop }: { prop: PropApi }) {
  const fallback = defaultOf(prop, useDocGlobals().audience);
  return (
    <tr>
      <th scope="row">
        <code className="doc-code">{prop.name}</code>
        {prop.required && <span className="doc-tag">zorunlu</span>}
        {prop.adult && <span className="doc-tag">yetişkin</span>}
        {prop.only && <span className="doc-tag">{onlyIn[prop.only]}</span>}
      </th>
      <td>
        {prop.text && <p>{plainCode(prop.text)}</p>}
        <span className="doc-types">{(prop.values ?? [prop.type]).map((value) => <code key={value} className="doc-code" data-default={value === fallback || undefined}>{value}</code>)}</span>
        {prop.default && <span className="doc-default">Verilmezse {plainCode(`\`${prop.default}\``)}</span>}
      </td>
    </tr>
  );
}

/** Belgedeki `ters tırnak` içini kod olarak yazar. */
export function plainCode(text: string) {
  return text.split(/(`[^`]+`)/).map((part, index) => (part.startsWith('`') ? <code key={index} className="doc-code">{part.slice(1, -1)}</code> : part));
}

/** Token adı yalnızca noktadan sonra kırılır: `button.primary.` / `pressed`. */
export function Dotted({ id }: { id: string }) {
  return (
    <code className="doc-code doc-dotted">
      {id.split(/(?<=\.)/).map((part, index) => (
        <Fragment key={index}>
          {index > 0 && <wbr />}
          <span>{part}</span>
        </Fragment>
      ))}
    </code>
  );
}

function TypeTable({ type }: { type: TypeApi }) {
  return (
    <div className="doc-table" tabIndex={0} role="region" aria-label={`${type.name} tablosu`}>
      <table>
        <caption>
          <code className="doc-code">{type.name}</code> {type.text}
        </caption>
        <thead className="ds-hidden">
          <tr>
            <th scope="col">Ad</th>
            <th scope="col">Anlamı ve değerleri</th>
          </tr>
        </thead>
        <tbody>
          {type.props.map((prop) => (
            <PropRow key={`${prop.name}-${prop.only ?? ''}`} prop={prop} />
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function PropTables({ api }: { api: ComponentApi }) {
  return (
    <>
      {api.parts.map((part) => (
        <TypeTable key={part.name} type={part} />
      ))}
      {api.types.map((type) => (
        <TypeTable key={type.name} type={type} />
      ))}
    </>
  );
}

/** Bir token'ın değeri, gözle: renk iki temada, ölçü çubukla. */
export function TokenValue({ token }: { token: TokenMeta }) {
  if (typeof token.value === 'string') {
    const px = token.type === 'dimension' ? /^(\d+)/.exec(token.value)?.[1] : undefined;
    return (
      <span className="doc-token">
        {px && <span className="doc-token__bar" style={{ inlineSize: `min(${px}px, 100%)` }} aria-hidden="true" />}
        <span>{token.value}</span>
      </span>
    );
  }
  const { value } = token;
  if (token.type === 'color')
    return (
      <span className="doc-token">
        {(['light', 'dark'] as const).map((theme) => (
          <span key={theme} className="doc-token__color">
            <span className="doc-token__swatch" style={{ backgroundColor: value[theme] }} aria-hidden="true" />
            {theme === 'light' ? 'Açık' : 'Koyu'} {value[theme]}
          </span>
        ))}
      </span>
    );
  return (
    <span className="doc-token">
      {Object.entries(value).map(([mode, text]) => (
        <span key={mode}>
          {{ child: 'Çocuk', adult: 'Yetişkin' }[mode] ?? mode}: {text}
        </span>
      ))}
    </span>
  );
}

export function TokenTable({ tokens, title }: { tokens: TokenMeta[]; title: string }) {
  return (
    <div className="doc-table doc-table--tokens" tabIndex={0} role="region" aria-label={title}>
      <table>
        <caption className="ds-hidden">{title}</caption>
        <thead className="ds-hidden">
          <tr>
            <th scope="col">Token</th>
            <th scope="col">Değer ve kaynak</th>
          </tr>
        </thead>
        <tbody>
          {byScale(tokens).map((token) => (
            <tr key={token.id}>
              <th scope="row">
                <Dotted id={token.id} />
              </th>
              <td>
                {token.description && <p>{token.description}</p>}
                <TokenValue token={token} />
                <span className="doc-types">
                  <code className="doc-code">{token.css}</code>
                  <code className="doc-code">t.{token.js}</code>
                  {token.chain.length > 0 && <span className="doc-chain">{token.chain.join(' → ')}</span>}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Açılır token listesi. `open`: geniş ekranda açık gelir; telefonda her liste kapalıdır, sayfa kısalır. */
export function TokenList({ tokens, title, open = false }: { tokens: TokenMeta[]; title: string; open?: boolean }) {
  const [first] = useState(() => open && window.matchMedia('(min-width: 600px)').matches);
  return (
    <details className="doc-more" open={first}>
      <summary>
        {title} ({tokens.length})
      </summary>
      <TokenTable title={title} tokens={tokens} />
    </details>
  );
}

/** Bundan yüksek örnek satıra sığmaz; o bileşenin boyları genel görünümde durur. */
const sampled = 96;

/** Bileşenin boyları: satır boy, sütun ölçü, sonunda canlı örnek. */
export function SizesTable({ name, table, audience, audiences, story }: { name: string; table: SizeTable; audience: 'child' | 'adult'; audiences: ('child' | 'adult')[]; story: LiveStory }) {
  const lead = table.columns.findIndex(({ label }) => ['Yükseklik', 'Ölçü', 'Satır yüksekliği', 'Kutu', 'Daire', 'Pati'].includes(label));
  const heights = lead < 0 ? [] : table.rows.map(({ cells }) => Number.parseFloat(String(cells[lead]?.value)));
  const live = !story.fixed && !story.bleed && lead >= 0 && heights.every((height) => height <= sampled);
  // Dar sütuna sığmayan örnek (satır, kart, bölmeli seçim) satırın altına iner ve orada kalır.
  const box = useRef<HTMLDivElement>(null);
  const [below, setBelow] = useState(false);
  useEffect(() => {
    if (!live || below || !box.current) return;
    const samples = [...box.current.querySelectorAll<HTMLElement>('.doc-size__sample > div')];
    const look = () => samples.some((sample) => [sample, ...sample.querySelectorAll('*')].some((part) => part.scrollWidth > part.clientWidth + 1 && part.clientWidth > 1)) && setBelow(true);
    const observer = new ResizeObserver(look);
    for (const sample of samples) observer.observe(sample);
    return () => observer.disconnect();
  }, [live, below]);
  const sample = (size: string) => (
    <div inert>
      <Live bare audience={story.audience ?? audience}>
        <story.View size={size} />
      </Live>
    </div>
  );
  return (
    <>
      <h3 className="doc-h3">Boylar</h3>
      <div className="doc-table doc-table--sizes" tabIndex={0} role="region" aria-label={`${name} boyları`} data-below={below || undefined} ref={box}>
        <table>
          <caption className="ds-hidden">{name} boyları</caption>
          <thead>
            <tr>
              <th scope="col">Boy</th>
              {table.columns.map(({ label, token }) => (
                <th key={label} scope="col">
                  {label}
                  <Dotted id={token} />
                </th>
              ))}
              {live && !below && <th scope="col">Örnek</th>}
            </tr>
          </thead>
          <tbody>
            {table.rows.map(({ size, defaults, cells }) => (
              <Fragment key={size}>
              <tr>
                <th scope="row">
                  <strong>{size}</strong>
                  {defaults.length > 0 && <span className="doc-size__default">{defaultText(defaults, audiences)}</span>}
                </th>
                {cells.map((cell, index) => (
                  <td key={table.columns[index]!.label} data-label={table.columns[index]!.label}>
                    {cell && sizeText(cell)}
                  </td>
                ))}
                {live && !below && <td className="doc-size__sample">{sample(size)}</td>}
              </tr>
              {live && below && (
                <tr className="doc-size__below">
                  <td colSpan={table.columns.length + 1}>{sample(size)}</td>
                </tr>
              )}
              </Fragment>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
