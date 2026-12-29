import { Fragment, useDeferredValue, useId, useLayoutEffect, useMemo, useRef, useState, type Ref } from 'react';
import * as icons from '@ds/icons';
import type { IconData } from '@ds/icons';
import { iconCategories, iconMeta, type IconMeta } from '@ds/icons/meta';
import { Button, Icon, SearchField, SegmentedControl, Select } from '@ds/react';
import { CodeText, CopyButton } from '../doc/code.tsx';
import { Facts, List, PageRules, Table } from '../doc/kit.tsx';
import { Hero, Page, Section } from '../doc/layout.tsx';
import { Snippet } from '../doc/motion.tsx';
import { plainCode } from '../doc/tables.tsx';

const drawing = (meta: IconMeta) => (icons as unknown as Record<string, IconData>)[meta.exportName]!;
const sources = { brand: 'TofyGo çizimi', solar: 'Solar Bold', new: 'Yeni çizim' };
const plain = (text: string) => text.toLocaleLowerCase('tr').normalize('NFD').replace(/\p{M}/gu, '').replaceAll('ı', 'i');

/** Kaynaktaki her hareket ve onu oynayan ilk ikon. */
const motions = Object.entries(icons.iconMotions).map(([name, { duration }]) => ({ name, duration, meta: iconMeta.find((meta) => meta.motion === name)! }));

/** İkon üstüne gelince ya da odaklanınca kendi hareketini bir kez oynar. */
function Tile({ meta, size, detail, onPick }: { meta: IconMeta; size: 'sm' | 'md' | 'lg'; detail: string | undefined; onPick: (top: number) => void }) {
  const [turn, setTurn] = useState(0);
  const play = () => meta.motion && setTurn((count) => count + 1);
  return (
    <li>
      <button type="button" className="doc-icon" aria-expanded={Boolean(detail)} aria-controls={detail} onClick={({ currentTarget }) => onPick(currentTarget.getBoundingClientRect().top)} onPointerEnter={play} onFocus={play}>
        <Icon icon={drawing(meta)} size={size} playKey={turn} />
        <span>{meta.name}</span>
      </button>
    </li>
  );
}

/** Hareketi oynatan karo. Fareyle üstüne gelmek yeter; parmakla ve klavyeyle basınca oynar. */
function MotionTile({ name, duration, meta }: (typeof motions)[number]) {
  const [turn, setTurn] = useState(0);
  const play = () => setTurn((count) => count + 1);
  return (
    <li>
      <button type="button" className="doc-icon" onClick={play} onPointerEnter={({ pointerType }) => pointerType === 'mouse' && play()}>
        <Icon icon={drawing(meta)} size="lg" playKey={turn} />
        <span>{name}</span>
        <span>{duration} ms</span>
      </button>
    </li>
  );
}

/** Escape kapatır, odak ikona döner. */
function Detail({ meta, id, onClose, ref }: { meta: IconMeta; id: string; onClose: () => void; ref: Ref<HTMLLIElement> }) {
  const [turn, setTurn] = useState(0);
  const code = `import { ${meta.exportName} } from '@ds/icons';\n\n<Icon icon={${meta.exportName}} />`;
  return (
    <li
      className="doc-icon-detail"
      id={id}
      ref={ref}
      onKeyDown={({ key, currentTarget }) => {
        if (key !== 'Escape') return;
        currentTarget.previousElementSibling?.querySelector('button')?.focus();
        onClose();
      }}
    >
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
        <CodeText text={code} />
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
    </li>
  );
}

function Finder() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');
  const [size, setSize] = useState<'sm' | 'md' | 'lg'>('md');
  const [picked, setPicked] = useState<string>();
  const detailId = useId();
  const detail = useRef<HTMLLIElement>(null);
  /** Dokunulan karonun ekrandaki yeri. */
  const touched = useRef(0);
  // Yukarıdaki ayrıntı kapanınca karo parmağın altında kalır, sonra yeni ayrıntının tamamı ekrana alınır.
  useLayoutEffect(() => {
    const tile = detail.current?.previousElementSibling;
    if (!tile) return;
    window.scrollBy(0, tile.getBoundingClientRect().top - touched.current);
    detail.current?.scrollIntoView({ block: 'nearest' });
  }, [picked]);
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
      <ul className="doc-icons">
        {found.map((meta) => {
          const open = meta.name === picked;
          return (
            <Fragment key={meta.name}>
              <Tile
                meta={meta}
                size={size}
                detail={open ? detailId : undefined}
                onPick={(top) => {
                  touched.current = top;
                  setPicked(open ? undefined : meta.name);
                }}
              />
              {open && <Detail meta={meta} id={detailId} ref={detail} onClose={() => setPicked(undefined)} />}
            </Fragment>
          );
        })}
      </ul>
    </div>
  );
}

export function IconsPage() {
  const count = (source: IconMeta['source']) => iconMeta.filter((meta) => meta.source === source).length;
  return (
    <Page
      hero={
        <Hero tone="success" group="Temeller" title="İkonlar" icon={icons.StarIcon}>
          <p>Dolu, yuvarlak, tek renk. Uzaktan bakınca bile tanınır.</p>
        </Hero>
      }
    >
      <Section id="bul" title="İkon bul" lead="Bir ikona dokunun: adı, kodu ve SVG dosyası hemen altında açılır.">
        <Finder />
      </Section>

      <Section id="kaynak" title="Üç kaynak, tek görünüş" lead="Sıra değişmez: önce TofyGo'nun ikonu, sonra Solar Bold, ikisinde de yoksa yeni çizim.">
        <Facts
          items={[
            { value: count('brand'), label: 'TofyGo çizimi' },
            { value: count('solar'), label: 'Solar Bold' },
            { value: count('new'), label: 'yeni çizim' },
          ]}
        />
      </Section>

      <Section id="hareket" title="İkonun küçük hareketi" lead={`${motions.length} hareket var. Bir kez oynar, en çok ${Math.max(...motions.map(({ duration }) => duration))} ms sürer.`}>
        <ul className="doc-icons" aria-label="İkon hareketleri, dokununca oynar">
          {motions.map((motion) => (
            <MotionTile key={motion.name} {...motion} />
          ))}
        </ul>
        <div className="doc-pair">
          <Snippet title="Bir kez oynar" text={`<Icon icon={BookmarkIcon} playKey={saveCount} />`} />
          <Snippet title="Sürerken oynar" text={`<Icon icon={ListenIcon} playing={isPlaying} />`} />
        </div>
        <p>{plainCode('Kendi kendine oynayan SVG dosyaları `packages/icons/generated/svg/live` klasöründedir. İçlerinde betik yoktur, en çok 5 saniyede durur.')}</p>
      </Section>

      <Section id="uret" title="Solar'da yoksa üretin" lead="Komut bir tarif açar. Tarif, Solar'ın köşesini ve markanın pati biçimini hazır parça olarak verir.">
        <div className="doc-pair">
          <Snippet title="Solar'da varsa" text={`pnpm icons:add bell-bing Reminder \\\n  --kategori device --tr "hatırlatma" --en "reminder"`} />
          <Snippet title="Yoksa çizin ve denetleyin" text={`pnpm icons:new emblem-trail \\\n  --kategori travel --tr "pati izi" --en "paw trail"\npnpm icons:check emblem-trail\npnpm icons:build`} />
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
