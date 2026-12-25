import { useState, type ReactNode } from 'react';
import { SegmentedControl, Select } from '@ds/react';
import brands from 'virtual:ds/brands';
import type { BrandFacts } from '../doc/brand-facts-types.ts';
import { Table } from '../doc/kit.tsx';
import { Hero, Page, Section } from '../doc/layout.tsx';
import { previewFolder } from '../doc/preview-folder.ts';
import { Device, devices } from '../doc/screen.tsx';
import { useDocGlobals, usePlatform, type DocGlobals } from '../doc/scope.tsx';
import { nativeUrl, webUrl } from '../doc/stage.tsx';
import { useLinks } from '../doc/token-table.ts';
import './brands.css';

/** Sayfa bununla açılır: karakterin, ikonun, rengin ve butonun birlikte görüldüğü ekran. */
const opening = 'ekranlar-cevap--correct';

/** Aynı ekran bütün markalarda, yan yana. Her biri kendi derlemesinden gelir: ekranın kodu tektir, değişen marka klasörüdür. */
function Together() {
  const globals = useDocGlobals();
  const [platform, setPlatform] = usePlatform();
  const screens = useLinks().pieces.flatMap(({ layer, name, stories }) => (layer === 'screen' && stories ? [{ name, story: stories.includes(opening) ? opening : stories[0]! }] : []));
  const [story, setStory] = useState(opening);
  const [theme, setTheme] = useState<string>('');
  const settings = { ...globals, theme: (theme || globals.theme) as DocGlobals['theme'] };
  const screen = screens.find((one) => one.story === story)!;
  return (
    <figure className="doc-stage" aria-label="Aynı ekran bütün markalarda">
      <div className="doc-stage__bar">
        <Select label="Ekran" hideLabel size="sm" options={screens.map(({ name, story: value }) => ({ value, label: name }))} value={story} onChange={(value) => value && setStory(value)} className="doc-brands__pick" />
        <SegmentedControl label="Platform" hideLabel size="sm" value={platform} onChange={setPlatform} options={[{ value: 'web', label: 'Web' }, { value: 'native', label: 'Native' }]} />
        <SegmentedControl label="Tema" hideLabel size="sm" value={settings.theme} onChange={setTheme} options={[{ value: 'light', label: 'Açık' }, { value: 'dark', label: 'Koyu' }]} />
      </div>
      <div className="doc-brands" tabIndex={0} role="region" aria-label={`${screen.name} ekranı, ${brands.length} markada`}>
        {brands.map(({ id, name }) => {
          const url = (platform === 'web' ? webUrl : nativeUrl)(story, { ...settings, audience: undefined as never, brand: id });
          return (
            <div key={id} className="doc-brands__one" data-brand={id}>
              {import.meta.env.DEV && id !== __BRAND__ ? (
                <p className="doc-brand-note">
                  Geliştirirken her marka ayrı açılır: <code className="doc-code">BRAND={id} pnpm storybook</code>
                </p>
              ) : (
                <Device key={url} src={url} title={`${name}, ${screen.name}`} width={devices.phone.width} height={devices.phone.height} />
              )}
              <p className="doc-screens__caption">
                <strong>{name}</strong>
                <a className="doc-link" href={previewFolder('storybook', id)} target="_blank" rel="noreferrer">
                  Storybook’u aç
                </a>
              </p>
            </div>
          );
        })}
      </div>
    </figure>
  );
}

const none = 'Yok';
const rows: [name: string, show: (brand: BrandFacts) => ReactNode][] = [
  ['Renk', ({ colors }) => <span className="doc-brands__colors">{colors.map(({ use, hex }) => <span key={use} className="doc-brands__color" style={{ backgroundColor: hex }} role="img" aria-label={`${use}: ${hex}`} title={`${use}: ${hex}`} />)}</span>],
  ['Yazı', ({ fonts }) => fonts.join(', ')],
  ['Kontrol köşesi', ({ pill, corner }) => (pill ? 'Hap' : corner)],
  ['İmza biçim', ({ emblem }) => emblem ?? 'Yok, yerine dört yalın kare'],
  ['Maskot', ({ character }) => (character ? `${character.name}, ${character.motions} hareket, ${character.poses} poz` : none)],
  ['Ses', ({ sounds, music }) => (sounds ? `${sounds} an${music ? `, ${music} müzik` : ''}` : none)],
  ['Titreşim', ({ feels }) => (feels ? `${feels} his` : none)],
  ['Kendi ikonu', ({ icons }) => icons || none],
  ['Çizim', ({ cities, words }) => [cities && `${cities} şehir`, words && `${words} kelime`].filter(Boolean).join(', ') || none],
];

export function BrandsPage() {
  const trials = brands.filter(({ id }) => id !== __HOME__);
  return (
    <Page
      hero={
        <Hero compact tone="calm" group="Temeller" title="Markalar">
          <p>Bileşen kodu tektir. Marka klasörü değişince renk, yazı, köşe, maskot, ses ve titreşim değişir. Elma gibi örnek resimler uygulamanın içeriğidir, üçünde de aynıdır. Bir ekran seçin, üçünü de deneyin.</p>
        </Hero>
      }
    >
      <Section id="yan-yana" title="Aynı ekran, üç marka" short="Yan yana">
        <Together />
      </Section>
      <Section id="klasor" title="Klasörde ne var" lead="Sayılar marka klasörlerinden okunur. Olmayan parça ekranda boşluk bırakmaz." panel>
        <Table title="Üç markanın klasörü" head={['Parça', ...brands.map(({ name }) => name)]} rows={rows.map(([name, show]) => [name, ...brands.map((brand) => show(brand))])} />
        <p>{trials.map(({ name }) => name).join(' ve ')} sistemi denemek için uydurulmuş markalardır.</p>
      </Section>
      <Section id="yeni" title="Yeni marka" lead="Boş bir klasörden çalışan markaya beş komutla gidilir." panel>
        <p>
          Adımlar kitapta:{' '}
          <a className="doc-link" href="../baslangic/yeni-marka/" target="_top">
            Yeni marka çıkarma
          </a>
          . Bir değer eksikse ya da kontrastı yetmiyorsa derleme durur ve hangisi olduğunu söyler.
        </p>
      </Section>
    </Page>
  );
}
