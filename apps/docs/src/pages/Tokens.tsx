import { branded } from '@ds/brand';
import { useDeferredValue, useMemo, useState } from 'react';
import { SearchField, SegmentedControl, Select } from '@ds/react';
import { useTokenMeta, type TokenMeta } from '../doc/data.ts';
import { CopyTile, Facts, List } from '../doc/kit.tsx';
import { Hero, Page, Section } from '../doc/layout.tsx';
import { Snippet } from '../doc/motion.tsx';
import { plainCode, TokenValue } from '../doc/tables.tsx';

const layers = [
  { value: 'semantic', label: 'Anlamsal' },
  { value: 'component', label: 'Bileşen' },
  { value: 'ref', label: 'Ham' },
];
const groupOf = (token: TokenMeta) => (token.layer === 'ref' ? token.id.split('.')[1]! : token.id.split('.')[0]!);

function Explorer({ tokens }: { tokens: TokenMeta[] }) {
  const [query, setQuery] = useState('');
  const [layer, setLayer] = useState('semantic');
  const [group, setGroup] = useState('all');
  const text = useDeferredValue(query).toLocaleLowerCase('tr');
  const inLayer = useMemo(() => tokens.filter((token) => token.layer === layer), [tokens, layer]);
  const groups = [...new Set(inLayer.map(groupOf))].sort();
  const found = (text ? tokens : inLayer).filter((token) => (text ? [token.id, token.description ?? '', JSON.stringify(token.value)].some((word) => word.toLocaleLowerCase('tr').includes(text)) : group === 'all' || groupOf(token) === group));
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
      <ul className="doc-tokens">
        {found.map((token) => (
          <li key={`${token.layer}-${token.id}`}>
            <CopyTile text={token.css ?? token.id} label={`${token.id}, ${branded(token.css ?? 'yalnızca derlemede')}`} className="doc-tokens__name">
              <code>{token.id}</code>{' '}
              <span>{branded(token.css ?? 'yalnızca derlemede')}</span>
            </CopyTile>
            <TokenValue token={token} />
            <span className="doc-tokens__note">
              {token.description}
              {token.chain.length > 0 && <span className="doc-chain">{[token.id, ...token.chain].join(' → ')}</span>}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function TokensPage() {
  const tokens = useTokenMeta();
  const count = (layer: string) => tokens.filter((token) => token.layer === layer).length;
  return (
    <Page
      hero={
        <Hero tone="calm" group="Temeller" title="Tokenlar">
          <p>Bütün kararlar tek yerde. Bir değer değişir, iki platform birlikte değişir.</p>
        </Hero>
      }
    >
      <Section id="katman" title="Üç katman" lead="Değer aşağıdan yukarı akar. Bir katman yalnızca altındakini okur.">
        <ol className="doc-flow">
          <li>
            <strong>Ham</strong>
            <code>ref.brand.500</code>
            <span className="doc-flow__chip" style={{ backgroundColor: tokens.find((token) => token.id === 'ref.brand.500')?.value as string }} aria-hidden="true" />
            <p>Paletin kendisi. Kimse doğrudan kullanmaz.</p>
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

      <Section id="gezgin" title="Token gezgini" lead="Ada dokunun, CSS adı kopyalansın.">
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
