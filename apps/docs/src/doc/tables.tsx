import { defaultOf, type ComponentApi, type PropApi, type TokenMeta, type TypeApi } from './data.ts';
import { useDocGlobals } from './scope.tsx';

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

function TypeTable({ type }: { type: TypeApi }) {
  return (
    <div className="doc-table" tabIndex={0} role="region" aria-label={`${type.name} tablosu`}>
      <table>
        <caption>
          <code className="doc-code">{type.name}</code> {type.text}
        </caption>
        <thead className="tg-hidden">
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
    <div className="doc-table" tabIndex={0} role="region" aria-label={title}>
      <table>
        <caption>{title}</caption>
        <thead className="tg-hidden">
          <tr>
            <th scope="col">Token</th>
            <th scope="col">Değer ve kaynak</th>
          </tr>
        </thead>
        <tbody>
          {tokens.map((token) => (
            <tr key={token.id}>
              <th scope="row">
                <code className="doc-code">{token.id}</code>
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
