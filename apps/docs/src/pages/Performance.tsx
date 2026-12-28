import { useState } from 'react';
import { characterMotionNames } from '@ds/core';
import { Button, SegmentedControl } from '@ds/react';
import manifest from '@ds/motion/manifest.json';
import { SpeedIcon } from '@ds/icons';
import phone from '../../../../docs/boyut-telefon.json';
import sizes from '../../../../docs/boyutlar.json';
import { kebab } from '../doc/data.ts';
import { Facts, List } from '../doc/kit.tsx';
import { DocLink, Hero, Page, Section } from '../doc/layout.tsx';
import { Snippet } from '../doc/motion.tsx';
import { plainCode } from '../doc/tables.tsx';

const { totals } = sizes;
const kb = (value: number) => `${value.toLocaleString('tr', { maximumFractionDigits: 1 })} KB`;
const mb = (value: number) => `${value.toLocaleString('tr', { maximumFractionDigits: 1 })} MB`;
const budgets: { id: keyof typeof totals; name: string; note: string }[] = [
  { id: 'question', name: 'Soru ekranının tamamı', note: 'Çocuğun en çok gördüğü ekran.' },
  { id: 'button', name: 'Yalnızca Button', note: 'Basış, ses ve titreşim dahil.' },
  { id: 'icon', name: 'Tek ikon', note: 'Yalnızca kullandığınız ikon gelir.' },
  { id: 'fonts', name: 'Fontlar', note: 'İngilizce ve Türkçe için üç dosya.' },
  { id: 'styles', name: 'Bütün stiller', note: 'Token’lar içinde. Bir kez iner, önbellekte kalır.' },
  { id: 'player', name: 'Tofy’nin oynatıcısı', note: 'Yalnızca Tofy ekrana gelince iner.' },
  { id: 'library', name: 'Kütüphanenin tamamı', note: 'Webde hiçbir uygulama bunu indirmez.' },
];
const longest = Math.max(...budgets.map(({ id }) => totals[id].limit));

/** Ölçülen değer dolu, sınıra kalan yer boş çizilir. */
function Budgets() {
  return (
    <ul className="doc-limits">
      {budgets.map(({ id, name, note }) => (
        <li key={id}>
          <p className="doc-limits__head">
            <strong>{name}</strong>{' '}
            <span className="doc-limits__value">
              {kb(totals[id].kb)} <small>sınır {kb(totals[id].limit)}</small>
            </span>
          </p>
          <span className="doc-limits__room" style={{ inlineSize: `${(totals[id].limit / longest) * 100}%` }} aria-hidden="true">
            <i style={{ inlineSize: `${(totals[id].kb / totals[id].limit) * 100}%` }} />
          </span>
          <span className="doc-limits__note">{note}</span>
        </li>
      ))}
    </ul>
  );
}

const all = Object.entries(sizes.components);
const heaviest = Math.max(...all.map(([, size]) => size));
function Components() {
  const [order, setOrder] = useState('size');
  const [open, setOpen] = useState(false);
  const rows = (order === 'size' ? [...all].sort(([, a], [, b]) => b - a) : all).slice(0, open ? undefined : 24);
  return (
    <>
      <SegmentedControl label="Sıra" hideLabel size="sm" value={order} onChange={setOrder} options={[{ value: 'size', label: 'Ağırdan hafife' }, { value: 'name', label: 'Ada göre' }]} />
      <ol className="doc-weights">
        {rows.map(([name, size]) => (
          <li key={name}>
            <DocLink to={`${kebab(name)}--belge`}>{name}</DocLink>
            <span>{kb(size)}</span>
            <i style={{ inlineSize: `${(size / heaviest) * 100}%` }} aria-hidden="true" />
          </li>
        ))}
      </ol>
      {!open && (
        <Button size="sm" variant="secondary" onPress={() => setOpen(true)}>
          {`${all.length} bileşenin hepsini göster`}
        </Button>
      )}
    </>
  );
}

const motions = manifest.motions.filter(({ name }) => (characterMotionNames as readonly string[]).includes(name)).map(({ size }) => size.lottie.gzip / 1024);
const when = [
  { title: 'İlk açılışta', items: ['Ekrandaki bileşenlerin kodu', 'Tek stil dosyası', 'İki dil için üç font dosyası'] },
  { title: 'Ekrana gelince', items: [`Tofy’nin oynatıcısı ve bir hareketi (${kb(Math.min(...motions))} ile ${kb(Math.max(...motions))} arası)`, 'Damga, şehir ve kelime çizimi', 'Aşağıda kalan fotoğraf'] },
  { title: 'İstenince', items: ['Efekt sesleri', 'Öbür alfabelerin font dosyaları', 'Ayrı yüklediğiniz ekranlar'] },
];

export function PerformancePage() {
  return (
    <Page
      hero={
        <Hero tone="success" group="Temeller" title="Performans" icon={SpeedIcon}>
          <p>Çocuk beklemez. Ekran önce açılır, süs sonra gelir.</p>
        </Hero>
      }
    >
      <Section id="butce" title="Bütçe" lead={`Webde çocuğun soru ekranı bütün koduyla ${kb(totals.question.kb)}. Her sayının bir sınırı var, aşılırsa yayın durur.`} panel>
        <Budgets />
      </Section>

      <Section id="ne-zaman" title="Webde ne zaman ne iner">
        <ol className="doc-flow">
          {when.map(({ title, items }) => (
            <li key={title}>
              <strong>{title}</strong>
              <List items={items} />
            </li>
          ))}
        </ol>
      </Section>

      <Section id="bilesenler" title="Her bileşenin ağırlığı" lead="Tek başına alındığında webde kaç KB geldiği. Bileşenler ortak parçaları paylaşır, bu sayılar toplanmaz.">
        <Components />
      </Section>

      <Section id="ayir" title="Ağır ekranı ayrı yükleyin" lead="Takvim, tablo ve uzun listeli seçim yetişkin ekranındadır. Çocuğun indirdiği dosyaya girmesin.">
        <div className="doc-pair">
          <Snippet title="Web" text={"const Report = lazy(() => import('./Report.tsx'));\n\n<Suspense fallback={<LoadingState />}>\n  <Report />\n</Suspense>"} />
          <Snippet title="Expo Router" text={"// app/family/report.tsx\n// Her rota kendi dosyasıdır; ekran açılınca yüklenir.\nexport { Report as default } from '@/screens/Report';"} />
        </div>
      </Section>

      <Section id="telefon" title="Telefon uygulamasına ne ekler" lead="Telefonun paketleyicisi kullanılmayan bileşeni atmaz: tek buton alsanız da kütüphanenin tamamı girer. Çizim ancak ekrana gelince açılır.">
        <Facts
          items={[
            { value: mb(phone.library.code - phone.modules.code), label: 'kütüphanenin kodu' },
            { value: mb(phone.library.assets - phone.modules.assets), label: 'çizim, hareket ve font' },
            { value: mb(phone.modules.code - phone.empty.code), label: 'istenen paketler: Reanimated, SVG, Lottie ve öbürleri' },
          ]}
        />
      </Section>

      <Section id="akici" title="Hareket neden takılmaz">
        <List
          items={[
            'Yalnızca `transform` ve `opacity` canlanır. Tarayıcı sayfayı yeniden dizmez.',
            'Native’de hareket arayüz iş parçacığında koşar. JavaScript meşgulken de akar.',
            'Ekrandan çıkan ya da arka sekmede kalan Tofy durur.',
            'Ekranda aynı anda tek Tofy ve tek hareket vardır.',
          ].map((text) => plainCode(text))}
        />
      </Section>

      <Section id="olcum" title="Nasıl ölçülür" lead="Sayılar elle yazılmaz: derlenmiş paket küçültülür, gzip 9 ile sıkıştırılır, React sayılmaz.">
        <Snippet title="Terminal" text={'pnpm build && pnpm size'} />
      </Section>
    </Page>
  );
}
