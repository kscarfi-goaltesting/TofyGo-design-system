import { useDeferredValue, useMemo, useState } from 'react';
import * as icons from '@tofygo/icons';
import type { IconData } from '@tofygo/icons';
import { iconCategories, iconMeta, type IconMeta } from '@tofygo/icons/meta';
import { Button, Icon, SearchField, SegmentedControl, Select } from '@tofygo/react';
import { CopyButton } from '../doc/code.tsx';
import { Facts, List, PageRules, Table } from '../doc/kit.tsx';
import { Hero, Page, Section } from '../doc/layout.tsx';
import { Snippet } from '../doc/motion.tsx';
import { plainCode } from '../doc/tables.tsx';

const drawing = (meta: IconMeta) => (icons as unknown as Record<string, IconData>)[meta.exportName]!;
const sources = { tofygo: 'TofyGo çizimi', solar: 'Solar Bold', new: 'Yeni çizim' };
const plain = (text: string) => text.toLocaleLowerCase('tr').normalize('NFD').replace(/\p{M}/gu, '').replaceAll('ı', 'i');

/** İkon üstüne gelince ya da odaklanınca kendi hareketini bir kez oynar. */
function Tile({ meta, size, picked, onPick }: { meta: IconMeta; size: 'sm' | 'md' | 'lg'; picked: boolean; onPick: () => void }) {
  const [turn, setTurn] = useState(0);
  const play = () => meta.motion && setTurn((count) => count + 1);
  return (
    <li>
      <button type="button" className="doc-icon" aria-pressed={picked} onClick={onPick} onPointerEnter={play} onFocus={play}>
        <Icon icon={drawing(meta)} size={size} playKey={turn} />
        <span>{meta.name}</span>
      </button>
    </li>
  );
}

function Picked({ meta }: { meta: IconMeta }) {
  const [turn, setTurn] = useState(0);
  const code = `import { ${meta.exportName} } from '@tofygo/icons';\n\n<Icon icon={${meta.exportName}} />`;
  return (
    <aside className="doc-icon-detail" aria-label={`${meta.name} ikonu`}>
      <div className="doc-icon-grid" aria-hidden="true">
        <svg className="doc-icon-grid__lines" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0.06">
          <path d={Array.from({ length: 25 }, (_, at) => `M${at} 0V24M0 ${at}H24`).join('')} />
          <rect x="2" y="2" width="20" height="20" strokeWidth="0.16" strokeDasharray="0.5 0.35" />
        </svg>
        <Icon icon={drawing(meta)} size="lg" playKey={turn} />
      </div>
      <div className="doc-icon-detail__text">
        <h3 className="doc-h3">{meta.name}</h3>
        <p>
          {sources[meta.source]}. {meta.childAllowed ? 'Çocuk ekranında kullanılabilir.' : 'Yalnızca yetişkin ekranında.'} {meta.motion && `Hareketi: ${meta.motion}.`}
        </p>
        <pre className="doc-icon-detail__code">
          <code>{code}</code>
        </pre>
        <div className="doc-switchrow">
          <CopyButton text={code} />
          {meta.motion && (
            <Button size="sm" variant="secondary" icon={icons.PlayIcon} onPress={() => setTurn((count) => count + 1)}>
              Oynat
            </Button>
          )}
          <a className="doc-link" href={`./ikon/${meta.name}.svg`} download>
            SVG indir
          </a>
        </div>
      </div>
    </aside>
  );
}

function Finder() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');
  const [size, setSize] = useState<'sm' | 'md' | 'lg'>('md');
  const [picked, setPicked] = useState<IconMeta>(() => iconMeta.find((meta) => meta.name === 'listen') ?? iconMeta[0]!);
  const text = plain(useDeferredValue(query));
  const found = useMemo(
    () => iconMeta.filter((meta) => (category === 'all' || meta.category === category) && (!text || [meta.name, ...meta.tags.tr, ...meta.tags.en].some((word) => plain(word).includes(text)))),
    [category, text],
  );
  return (
    <div className="doc-finder">
      <div className="doc-play__props doc-panel">
        <SearchField label="İkon ara" size="sm" value={query} onChange={setQuery} placeholder="uçak, listen, ok…" resultCount={text ? found.length : undefined} emptyMessage="Sonuç yok. Daha kısa bir kelime deneyin." />
        <Select label="Kategori" size="sm" value={category} onChange={setCategory} options={[{ value: 'all', label: 'Hepsi' }, ...iconCategories.map(({ id, label }) => ({ value: id, label: label.tr }))]} />
        <SegmentedControl
          label="Boy"
          hideLabel
          size="sm"
          value={size}
          onChange={(value) => setSize(value as 'sm')}
          options={[
            { value: 'sm', label: '24' },
            { value: 'md', label: '32' },
            { value: 'lg', label: '48' },
          ]}
        />
      </div>
      <p>{found.length} ikon</p>
      <Picked key={picked.name} meta={picked} />
      <ul className="doc-icons">
        {found.map((meta) => (
          <Tile key={meta.name} meta={meta} size={size} picked={meta.name === picked.name} onPick={() => setPicked(meta)} />
        ))}
      </ul>
    </div>
  );
}

export function IconsPage() {
  const count = (source: IconMeta['source']) => iconMeta.filter((meta) => meta.source === source).length;
  return (
    <Page
      hero={
        <Hero tone="mint" group="Temeller" title="İkonlar">
          <p>Dolu, yuvarlak, tek renk. Uzaktan bakınca bile tanınır.</p>
        </Hero>
      }
    >
      <Section id="bul" title="İkon bul">
        <Finder />
      </Section>

      <Section id="kaynak" title="Üç kaynak, tek görünüş" lead="Sıra değişmez: önce TofyGo'nun ikonu, sonra Solar Bold, ikisinde de yoksa yeni çizim.">
        <Facts
          items={[
            { value: count('tofygo'), label: 'TofyGo çizimi' },
            { value: count('solar'), label: 'Solar Bold' },
            { value: count('new'), label: 'yeni çizim' },
          ]}
        />
      </Section>

      <Section id="hareket" title="İkonun küçük hareketi" lead="Dokuz hareket var. Bir kez oynar, en çok 420 ms sürer.">
        <div className="doc-pair">
          <Snippet title="Bir kez oynat" text={`<Icon icon={BookmarkIcon} playKey={saveCount} />`} />
          <Snippet title="Sürerken oynat" text={`<Icon icon={ListenIcon} playing={isPlaying} />`} />
        </div>
        <p>{plainCode('Kendi kendine oynayan SVG dosyaları `packages/icons/svg/live` klasöründedir. İçlerinde betik yoktur, en çok 5 saniyede durur.')}</p>
      </Section>

      <Section id="uret" title="Solar'da yoksa üret" lead="Komut bir tarif açar. Tarif, Solar'ın köşesini ve markanın pati biçimini hazır parça olarak verir.">
        <div className="doc-pair">
          <Snippet title="Solar'da varsa" text={`pnpm icons:add bell-bing Reminder \\\n  --kategori device --tr "hatırlatma" --en "reminder"`} />
          <Snippet title="Yoksa çiz ve denetle" text={`pnpm icons:new paw-trail \\\n  --kategori travel --tr "pati izi" --en "paw trail"\npnpm icons:check paw-trail\npnpm icons:build`} />
        </div>
        <Table
          title="Çizim kuralları, 24 birimlik ızgarada"
          head={['Kural', 'Değer']}
          rows={[
            ['Kenar payı', 'En az 2'],
            ['En ince yer', 'En az 2, temel işarette 3'],
            ['İç boşluk', 'En az 1,5'],
            ['Renk', 'Tek'],
            ['Kopuk küçük parça', 'Yok'],
            ['Dosya', 'Sıkıştırılmış 1 KB altı'],
          ]}
        />
        <p>Denetleyici bu kuralları ölçer, sonra ikonu en yakın 12 Solar ikonuyla yan yana basar.</p>
      </Section>

      <Section id="kurallar" title="Doğru ve yanlış">
        <PageRules
          rules={[
            {
              do: 'İkon yazının yanında, ona yardım ediyor.',
              dont: 'İkon tek başına; ne yaptığı belli değil.',
              why: 'Okumayı yeni öğrenen çocuk ikonu tahmin etmemeli. Yazısız yalnızca kapat, geri ve dinle durur.',
              good: <Button icon={icons.DownloadIcon} variant="secondary">Download</Button>,
              bad: (
                <Button icon={icons.DownloadIcon} variant="secondary" accessibilityLabel="Download">
                  {' '}
                </Button>
              ),
            },
          ]}
        />
        <List
          items={[
            'En küçük ikon 24 px. Daha küçüğü seçilmez.',
            'İkonun adı değil kendisi verilir: `icon={ListenIcon}`. Uygulamaya yalnızca kullanılan ikon girer.',
            'Tek başına anlam taşıyan ikona `label` verilir. Süs olana verilmez.',
            'Emoji ikon yerine geçmez.',
          ].map((text) => plainCode(text))}
        />
      </Section>
    </Page>
  );
}
