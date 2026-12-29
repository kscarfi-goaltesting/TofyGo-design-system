import { Fragment, useRef, type ReactNode } from 'react';
import type { ComponentDoc } from '../doc.ts';
import { branded } from './branded.ts';
import { pageId, setHash } from './anchor.ts';
import { defaultOf, type ComponentApi, type PropApi, type TokenMeta } from './data.ts';
import { More } from './more.tsx';
import { useDocGlobals } from './scope.tsx';
import { byScale } from './sizes.ts';
import { tokensPage, tokenUrl } from './urls.ts';
import { useWide } from './wide.ts';

const onlyIn = { web: 'web', native: 'native' };
/** Hücrede yan yana duran seçenek sayısı. Kalanı (yirmi kelime, otuz an) açılır. */
const few = 9;

type Retired = ComponentDoc['retired'];

function Values({ prop, fallback, retired = {} }: { prop: PropApi; fallback: string | undefined; retired: Record<string, string> | undefined }) {
  const values = (prop.values ?? [prop.type]).filter((value) => !(value.replaceAll("'", '') in retired));
  const chip = (value: string) => (
    <code key={value} className="doc-code" data-default={value === fallback || undefined}>
      {value}
    </code>
  );
  return (
    <>
      <span className="doc-types">{values.slice(0, few).map(chip)}</span>
      {values.length > few && (
        <details className="doc-rest">
          <summary>{values.length - few} değer daha</summary>
          <span className="doc-types">{values.slice(few).map(chip)}</span>
        </details>
      )}
      {prop.default && <span className="doc-default">Verilmezse {plainCode(`\`${prop.default}\``)}</span>}
      {Object.entries(retired).map(([old, now]) => (
        <span key={old} className="doc-default">
          {plainCode(`\`${old}\` eskidir, yerine \`${now}\` yazın.`)}
        </span>
      ))}
    </>
  );
}

function PropRow({ prop, retired }: { prop: PropApi; retired: Retired }) {
  const fallback = defaultOf(prop, useDocGlobals().audience);
  return (
    <tr>
      <th scope="row">
        <code className="doc-code">{prop.name}</code>
        {prop.required && <span className="doc-tag">zorunlu</span>}
        {prop.adult && <span className="doc-tag">yetişkin</span>}
        {prop.only && <span className="doc-tag">{onlyIn[prop.only]}</span>}
      </th>
      <td>{prop.text && plainCode(prop.text)}</td>
      <td data-one={(!prop.values && !prop.default) || undefined}>
        <Values prop={prop} fallback={fallback} retired={retired?.[prop.name]} />
      </td>
    </tr>
  );
}

/** Belgedeki `ters tırnak` içini kod olarak yazar. Depodaki tarafsız ad, kurulan paketteki adıyla görünür. */
export function plainCode(text: string) {
  return branded(text).split(/(`[^`]+`)/).map((part, index) => (part.startsWith('`') ? <code key={index} className="doc-code">{part.slice(1, -1)}</code> : part));
}

/** Token adı yalnızca noktadan sonra kırılır: `button.primary.` / `pressed`. Sondaki yıldız adından ayrılmaz. */
export function Dotted({ id }: { id: string }) {
  return (
    <code className="doc-code doc-dotted">
      {id.split(/(?<=\.)(?!\*$)/).map((part, index) => (
        <Fragment key={index}>
          {index > 0 && <wbr />}
          <span>{part}</span>
        </Fragment>
      ))}
    </code>
  );
}

export function TokenLink({ id, children }: { id: string; children?: ReactNode }) {
  return (
    <a
      className="doc-token-link"
      href={tokenUrl(id)}
      target="_top"
      onClick={(event) => {
        // Zaten o sayfadaysa yenilenmez, yalnızca seçim değişir.
        if (pageId() !== tokensPage || event.metaKey || event.ctrlKey || event.shiftKey) return;
        event.preventDefault();
        setHash(id);
      }}
    >
      {children ?? <Dotted id={id} />}
    </a>
  );
}

function TypeTable({ name, text, props, retired }: { name: string; text: string; props: PropApi[]; retired?: Retired }) {
  return (
    <div className="doc-table doc-props">
      <table>
        <caption>
          <code className="doc-code">{name}</code> {plainCode(text)}
        </caption>
        <thead className="ds-hidden">
          <tr>
            <th scope="col">Ad</th>
            <th scope="col">Anlamı</th>
            <th scope="col">Değerleri</th>
          </tr>
        </thead>
        <tbody>
          {props.map((prop) => (
            <PropRow key={`${prop.name}-${prop.only ?? ''}`} prop={prop} retired={retired} />
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Zorunlu olan önce okunur. */
const byNeed = (props: PropApi[]) => [...props].sort((a, b) => Number(b.required ?? 0) - Number(a.required ?? 0));

/** Üç sütunun sığdığı en dar yer. */
const threeColumns = 480;
/** Dar yerde açık duran satır sayısı. Zorunlular önce geldiği için kalanı ikincildir. */
const first = 8;

/** Bileşenin prop'ları. `common`: her bileşende aynı olanlar (`testID`, `ref`…); açılır bir satırda durur, bileşenin kendi prop'ları öne çıkar. */
export function PropTables({ api, common, retired }: { api: ComponentApi; common: (prop: PropApi) => boolean; retired: Retired }) {
  const box = useRef<HTMLDivElement>(null);
  const wide = useWide(box, threeColumns);
  return (
    <div className="doc-stacked" ref={box}>
      {api.parts.map(({ name, text, props }) => {
        const [mine, usual] = [props.filter((prop) => !common(prop)), props.filter(common)];
        const own = byNeed(mine.length ? mine : usual);
        const shown = wide || own.length <= first + 2 ? own : own.slice(0, first);
        return (
          <Fragment key={name}>
            <TypeTable name={name} text={text} props={shown} retired={retired} />
            {shown.length < own.length && (
              <More title={`${name}: kalan ${own.length - shown.length} prop`}>
                <TypeTable name={name} text="kalan prop’lar" props={own.slice(shown.length)} retired={retired} />
              </More>
            )}
            {mine.length > 0 && usual.length > 0 && (
              <More title={`Her bileşende olan ${usual.length} prop`}>
                <TypeTable name={name} text="Bütün bileşenlerde aynı ad ve anlamla bulunurlar." props={usual} />
              </More>
            )}
          </Fragment>
        );
      })}
      {api.types.map(({ name, text, props }) => (
        <TypeTable key={name} name={name} text={text} props={byNeed(props)} />
      ))}
    </div>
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

/** Açılır token listesi: adı, değeri ve bağlandığı token'lar. Ad, Tokenlar sayfasındaki yerine gider. */
export function TokenList({ tokens, title }: { tokens: TokenMeta[]; title: string }) {
  return (
    <More title={`${title} (${tokens.length})`}>
      <ul className="doc-token-list" aria-label={title}>
        {byScale(tokens).map((token) => (
          <li key={token.id}>
            <span>
              <TokenLink id={token.id} />
              {token.description && <span className="doc-default">{plainCode(token.description)}</span>}
            </span>
            <TokenValue token={token} />
            <span className="doc-chain">{token.chain.length > 0 && `→ ${token.chain.join(' → ')}`}</span>
          </li>
        ))}
      </ul>
    </More>
  );
}
