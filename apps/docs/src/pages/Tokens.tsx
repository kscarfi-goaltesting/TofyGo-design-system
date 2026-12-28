import { useDeferredValue, useEffect, useMemo, useRef, useState } from 'react';
import { SearchField, SegmentedControl, Select } from '@ds/react';
import { TuningIcon } from '@ds/icons';
import { setHash, useHash } from '../doc/anchor.ts';
import { ValueNow } from '../doc/chain.tsx';
import { useTokenMeta, type TokenMeta } from '../doc/data.ts';
import { groupOf } from '../doc/graph.ts';
import { Facts, List } from '../doc/kit.tsx';
import { Hero, Page, Section } from '../doc/layout.tsx';
import { Snippet } from '../doc/motion.tsx';
import { useDocGlobals } from '../doc/scope.tsx';
import { Dotted, plainCode } from '../doc/tables.tsx';
import { useTokenTable } from '../doc/token-table.ts';
import { walk } from '../doc/walk.ts';
import { TokenDetail } from './TokenDetail.tsx';
import './tokens.css';

const layers = [
  { value: 'semantic', label: 'Anlamsal' },
  { value: 'component', label: 'Bileşen' },
  { value: 'ref', label: 'Ham' },
];
/** Sayfa ilk açıldığında seçili token: yolu üç katmandan geçer, çok yerde kullanılır. */
const opening = 'fill.primary.default';

/** Token gezgini: solda liste, yanında seçilen token'ın yolu ve kullanıldığı yerler. Seçim adreste durur, bağlantı olarak gönderilir. */
function Explorer({ tokens }: { tokens: TokenMeta[] }) {
  const table = useTokenTable();
  const hash = useHash();
  const asked = table.byId.get(hash);
  const picked = asked ?? table.byId.get(opening) ?? tokens[0]!;
  const list = useRef<HTMLUListElement>(null);
  const detail = useRef<HTMLDivElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  /** Listeden seçilen token. Bağlantıyla gelende ekran ve odak ayrıntıya geçer, listeden seçilende listede kalır. */
  const chosen = useRef('');
  const [at, setAt] = useState<string>();
  const { theme, contrast, audience } = useDocGlobals();
  const [query, setQuery] = useState('');
  const [layer, setLayer] = useState<string>(picked.layer);
  const [group, setGroup] = useState(groupOf(picked));
  const [shown, setShown] = useState(picked);
  // Bağlantıyla gelen token, listede de kendi katmanında ve grubunda açılır.
  if (shown !== picked) {
    setShown(picked);
    setLayer(picked.layer);
    setGroup(groupOf(picked));
  }
  // Seçili satır, liste kendi içinde kaydırılarak görünür tutulur.
  useEffect(() => {
    const row = list.current?.querySelector<HTMLElement>('[aria-pressed="true"]');
    if (!row || !list.current) return;
    const [box, frame] = [row.getBoundingClientRect(), list.current.getBoundingClientRect()];
    if (box.top < frame.top || box.bottom > frame.bottom) list.current.scrollTop += box.top - frame.top - (frame.height - box.height) / 2;
  }, [picked, layer, group]);
  useEffect(() => {
    if (!asked || asked.id === chosen.current) return;
    detail.current?.scrollIntoView();
    title.current?.focus({ preventScroll: true });
  }, [asked]);
  const text = useDeferredValue(query).toLocaleLowerCase('tr');
  const inLayer = useMemo(() => tokens.filter((token) => token.layer === layer), [tokens, layer]);
  const groups = [...new Set(inLayer.map(groupOf))].sort();
  const found = (text ? tokens : inLayer).filter((token) => (text ? [token.id, token.description ?? '', JSON.stringify(token.value)].some((word) => word.toLocaleLowerCase('tr').includes(text)) : group === 'all' || groupOf(token) === group));
  /** Listenin klavyedeki tek durağı: son gezilen, yoksa seçili olan, o da listede değilse ilk satır. */
  const stop = [at, picked.id].find((id) => found.some((token) => token.id === id)) ?? found[0]?.id;
  return (
    <div className="doc-explorer">
      <div className="doc-play__props">
        <SearchField label="Token ara" size="sm" value={query} onChange={setQuery} placeholder="kenar, 24 px, #8350da…" resultCount={text ? found.length : undefined} emptyMessage="Sonuç yok. Daha kısa bir kelime deneyin." />
        <SegmentedControl
          label="Katman"
          hideLabel
          size="sm"
          value={layer}
          onChange={(value) => {
            setLayer(value);
            setGroup('all');
          }}
          options={layers}
        />
        <Select label="Grup" size="sm" value={group} onChange={setGroup} options={[{ value: 'all', label: 'Hepsi' }, ...groups.map((value) => ({ value, label: value }))]} />
      </div>
      <p>
        {found.length} token{text && ', bütün katmanlarda'}
      </p>
      <div className="doc-explorer__pair">
        <ul className="doc-tokens" aria-label="Token’lar, ok tuşlarıyla gezilir" ref={list} onKeyDown={walk}>
          {found.map((token) => (
            <li key={token.id}>
              <button
                type="button"
                data-walk
                aria-pressed={token === picked}
                tabIndex={token.id === stop ? 0 : -1}
                onFocus={() => setAt(token.id)}
                onClick={() => {
                  chosen.current = token.id;
                  setHash(token.id);
                }}
              >
                <Dotted id={token.id} />
                <ValueNow token={token} table={table} mode={{ theme, contrast, audience }} />
              </button>
            </li>
          ))}
        </ul>
        <div className="doc-explorer__detail" ref={detail}>
          <TokenDetail token={picked} table={table} title={title} />
        </div>
      </div>
    </div>
  );
}

export function TokensPage() {
  const tokens = useTokenMeta();
  const count = (layer: string) => tokens.filter((token) => token.layer === layer).length;
  return (
    <Page
      hero={
        <Hero tone="calm" group="Temeller" title="Tokenlar" icon={TuningIcon}>
          <p>Bütün kararlar tek yerde. Bir değer değişir, iki platform birlikte değişir.</p>
        </Hero>
      }
    >
      <Section id="katman" title="Üç katman" lead="Değer hamdan bileşene akar. Bir katman yalnızca kendinden öncekini okur.">
        <ol className="doc-flow">
          <li>
            <strong>Ham</strong>
            <code>ref.brand.500</code>
            <span className="doc-flow__chip" style={{ backgroundColor: tokens.find((token) => token.id === 'ref.brand.500')?.value as string }} aria-hidden="true" />
            <p>Paletin ve ölçeğin kendisi. Uygulama kodu doğrudan kullanmaz.</p>
          </li>
          <li>
            <strong>Anlamsal</strong>
            <code>fill.primary.default</code>
            <span className="doc-flow__chip" style={{ backgroundColor: 'var(--ds-fill-primary-default)' }} aria-hidden="true" />
            <p>İşin adı. Açık, koyu ve yüksek kontrastta değeri burada değişir.</p>
          </li>
          <li>
            <strong>Bileşen</strong>
            <code>button.primary.fill</code>
            <span className="doc-flow__chip doc-flow__button">Continue</span>
            <p>Yalnızca o bileşenin kararı. Öteki bileşenler etkilenmez.</p>
          </li>
        </ol>
        <Facts
          items={[
            { value: count('ref'), label: 'ham' },
            { value: count('semantic'), label: 'anlamsal' },
            { value: count('component'), label: 'bileşen' },
          ]}
        />
      </Section>

      <Section id="gezgin" title="Token gezgini" lead="Bir token seçin: değeri, geldiği yol ve onu kullanan bütün bileşenler görünsün.">
        <Explorer tokens={tokens} />
      </Section>

      <Section id="mod" title="Modlar" lead="Dört eksen birbirinden bağımsızdır. En yakın ayar geçerlidir.">
        <div className="doc-pair">
          <Snippet
            title="React ve React Native"
            text={`<AppProvider
  theme="dark"
  audience="adult"
  contrast="high"
  motion="reduce"
>`}
          />
          <Snippet
            title="Yalnızca CSS"
            text={`<section
  data-theme="dark"
  data-audience="adult"
  data-contrast="high"
  data-motion="reduce"
>`}
          />
        </div>
        <List
          items={[
            '`theme` rengi, `contrast` rengi ve çizgiyi, `audience` boyu ve eğimi, `motion` süreyi değiştirir.',
            'Bileşen hangi modda olduğunu bilmez.',
          ].map((text) => plainCode(text))}
        />
      </Section>

      <Section id="kullan" title="Okumak">
        <div className="doc-pair">
          <Snippet title="CSS" text={`.my-card {\n  padding: var(--ds-space-md);\n  border-radius: var(--ds-radius-card);\n  background: var(--ds-surface-raised);\n}`} />
          <Snippet title="React Native" text={`const t = useTokens();\n\n<View\n  style={{\n    padding: t.space.md,\n    borderRadius: t.radius.card,\n    backgroundColor: t.surface.raised,\n  }}\n/>`} />
        </div>
      </Section>

      <Section id="degistir" title="Değiştirmek">
        <List
          items={[
            'Ham renk, yazı, köşe ve eğri `brands/tofygo/tokens`, rol ve bileşen değerleri `packages/tokens/tokens` klasöründedir. Biçimleri DTCG 2025.10, bütün araçların ortak dilidir.',
            '`pnpm marka` CSS, TypeScript, React Native ve Figma dosyalarını birlikte üretir.',
            'Bir kontrast sınırın altına düşerse komut durur ve hangi çift olduğunu söyler.',
            'Tek bir ekran için elle değer yazılmaz. Gerekiyorsa yeni bir token açılır; böylece sonra gelen de onu bulur.',
          ].map((text) => plainCode(text))}
        />
      </Section>
    </Page>
  );
}
