import { useState, type CSSProperties } from 'react';
import { characterPoseNames, type CharacterMotion } from '@ds/core';
import { DownloadIcon, PlayIcon } from '@ds/icons';
import { Button, CharacterStage, Icon, Surface } from '@ds/react';
import manifest from '@ds/motion/manifest.json';
import type { MotionManifestEntry } from '@ds/motion';
import { useTokenMeta } from '../doc/data.ts';
import { List, PageRules, Table } from '../doc/kit.tsx';
import { Hero, Page, Section } from '../doc/layout.tsx';
import { poseUses } from '../doc/poses.ts';
import { Snippet } from '../doc/motion.tsx';
import { Device } from '../doc/screen.tsx';
import { useDocGlobals } from '../doc/scope.tsx';
import { webUrl } from '../doc/stage.tsx';
import { Live } from '../doc/story.tsx';

const all = manifest.motions as unknown as MotionManifestEntry[];
const isEmblem = (name: string) => ['emblem-fill', 'emblem-loading', 'stamp-press'].includes(name);
const bears = all.filter((entry) => !isEmblem(entry.name));
const emblems = all.filter((entry) => isEmblem(entry.name));
const kb = (bytes: number) => `${(bytes / 1024).toLocaleString('tr', { maximumFractionDigits: 1 })} KB`;

function Files({ entry }: { entry: MotionManifestEntry }) {
  const files = [
    { label: 'Lottie', path: entry.files.lottie, size: entry.size.lottie.gzip },
    { label: 'dotLottie', path: entry.files.dotLottie, size: entry.size.dotLottie },
    { label: 'Canlı SVG', path: entry.files.svg, size: entry.size.svg.gzip },
    { label: 'Duran SVG', path: entry.files.still, size: entry.size.still.gzip },
    { label: 'Duran PNG', path: entry.files.png, size: entry.size.png },
  ];
  return (
    <ul className="doc-files">
      {files.map(({ label, path, size }) => (
        <li key={label}>
          <a href={`./hareket/${path}`} download>
            <Icon icon={DownloadIcon} tone="inherit" /> {label} <span>{kb(size)}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

function Gallery() {
  const [name, setName] = useState<CharacterMotion>('hello');
  const [turn, setTurn] = useState(0);
  const entry = bears.find((motion) => motion.name === name)!;
  return (
    <div className="doc-gallery">
      <div className="doc-gallery__stage">
        <Live audience="child" bleed>
          <Surface tone="calm" padding="lg">
            <div className="doc-gallery__bear">
              <CharacterStage motion={name} size="lg" playKey={turn} />
            </div>
          </Surface>
        </Live>
        <div className="doc-gallery__info" aria-live="polite">
          <h3 className="doc-h3">
            {name} <span className="doc-tag">{entry.duration} ms{entry.loop ? ', döner' : ''}</span>
          </h3>
          <p>
            <strong>Yeri:</strong> {entry.use}
          </p>
          <p>
            <strong>Durmadığı yer:</strong> {entry.avoid}
          </p>
          <Button size="sm" variant="secondary" icon={PlayIcon} onPress={() => setTurn((count) => count + 1)}>
            Yeniden oynat
          </Button>
          <Files entry={entry} />
        </div>
      </div>
      <ul className="doc-gallery__list" aria-label="Tofy'nin hareketleri">
        {bears.map((motion) => (
          <li key={motion.name}>
            <button
              type="button"
              aria-pressed={motion.name === name}
              onClick={() => {
                setName(motion.name as CharacterMotion);
                setTurn((count) => count + 1);
              }}
            >
              <img src={`./hareket/${motion.files.still}`} alt="" loading="lazy" width={96} height={96} />
              <span>{motion.name}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

const sizes = [
  { size: 'sm', place: 'Haritada, resmin içinde, yan çevrilmiş telefonda' },
  { size: 'md', place: 'Cümlenin ve başlığın yanında' },
  { size: 'lg', place: 'Ekranın bir parçasında' },
  { size: 'xl', place: 'Tam ekran anda' },
  { size: 'fill', place: 'Başlık ile buton arasında kalan yerde' },
] as const;

const screens = [
  { label: 'Küçük telefon', width: 360, height: 640 },
  { label: 'Telefon', width: 390, height: 844 },
  { label: 'Tablet', width: 834, height: 1112 },
];

/** Dört sabit boy yarı ölçekte aynı çizgiye basar. `fill` ayrı durur: boyu ekrandan gelir. */
function Sizes() {
  const tokens = useTokenMeta();
  const globals = useDocGlobals();
  const side = (size: string) => parseFloat(String(tokens.find((token) => token.id === `character-stage.size.${size}`)?.value));
  return (
    <>
      <ul className="doc-bears" aria-label="Dört boy, yarı ölçekte">
        {sizes.slice(0, 4).map(({ size }) => (
          <li key={size} style={{ '--side': `${side(size)}px` } as CSSProperties}>
            <img src="./hareket/still/hello.svg" alt="" width={160} height={160} loading="lazy" />
            <strong lang="en">{size}</strong>
            <span>{side(size)} px</span>
          </li>
        ))}
      </ul>
      <Table
        title="Hangi boy nerede"
        head={['Boy', 'Karenin eni', 'Nerede']}
        rows={sizes.map(({ size, place }) => [<code key="s">{size}</code>, size === 'fill' ? `Kalan yer kadar, en çok ${side(size)} px` : `${side(size)} px`, place])}
      />
      <h3 className="doc-h3">Aynı ekran, üç cihaz</h3>
      <p>
        Karşılama ekranında boy <code>fill</code>’dir. Ekran büyüdükçe Tofy büyür, buton yerinde kalır.
      </p>
      <div className="doc-fill">
        {screens.map(({ label, width, height }) => (
          <figure key={label}>
            <Device src={webUrl('ekranlar-karsilama--default', { ...globals, audience: 'child' })} title={`Karşılama, ${label.toLocaleLowerCase('tr')}`} width={width} height={height} />
            <figcaption className="doc-screens__caption">
              <strong>{label}</strong>
            </figcaption>
          </figure>
        ))}
      </div>
    </>
  );
}

/** Canlı SVG bir kez oynar ve durur. Dokununca baştan oynar. */
function Replay({ entry }: { entry: (typeof emblems)[number] }) {
  const [turn, setTurn] = useState(0);
  return (
    <button type="button" className="doc-paws__stage" aria-label={`${entry.name}, yeniden oynat`} onClick={() => setTurn((count) => count + 1)}>
      <picture>
        <source media="(prefers-reduced-motion: reduce)" srcSet={`./hareket/${entry.files.still}`} />
        <img key={turn} src={`./hareket/${entry.files.svg}${turn ? `?${turn}` : ''}`} alt="" width={160} height={160} loading="lazy" />
      </picture>
    </button>
  );
}

export function CharacterPage() {
  return (
    <Page
      hero={
        <Hero
          tone="page"
          group="Temeller"
          title="Tofy"
          aside={
            <div className="doc-hero__bear">
              <CharacterStage motion="hello" size="lg" />
            </div>
          }
        >
          <p>Yol arkadaşı. Öğretmez, yargılamaz; yanında yürür.</p>
        </Hero>
      }
    >
      <Section id="hareketler" title="On altı hareket" lead="Birine dokunun. Her hareketin tek bir yeri vardır.">
        <Gallery />
      </Section>

      <Section id="pozlar" title="On bir duran poz" lead="Hareketin ardından ya da hareketsiz ekranda durur. `CharacterStage`’e `pose` verilir.">
        <Live audience="child" bleed>
          <ul className="doc-poses">
            {characterPoseNames.map((pose) => (
              <li key={pose}>
                <CharacterStage pose={pose} />
                <strong lang="en">{pose}</strong>
                <span>{poseUses[pose]}</span>
              </li>
            ))}
          </ul>
        </Live>
      </Section>

      <Section id="boylar" title="Beş boy" lead="Tofy kalan yeri doldurur. Soruyu, şıkkı ve butonu itmez.">
        <Sizes />
      </Section>

      <Section id="nerede" title="Nerede durur, nerede durmaz">
        <div className="doc-pair">
          <div>
            <h3 className="doc-h4">Durur</h3>
            <List items={['Karşılama, şehir bitişi, gün sonu ve boş ekran', 'Oyunların başlığında', 'Çocuk konuşurken mikrofonun yanında', 'Cevaptan sonra gelen çubukta', 'İpucu açılırken', 'Haritada yeni şehre yürürken']} />
          </div>
          <div>
            <h3 className="doc-h4">Durmaz</h3>
            <List items={['Cevap verilmeden önce soru ve şıkların yanında', 'Yetişkin ekranında', 'Raporda, hatada ve silme uyarısında', 'Hukuk metninde', 'Çocuk çıkarken: geri çağırmaz']} />
          </div>
        </div>
      </Section>

      <Section id="kurallar" title="Sahnenin kuralları">
        <List
          items={[
            'Ekranda aynı anda tek Tofy olur. İkincisi açılırsa duran karesi görünür.',
            'Bir kez oynar, sonra sakince nefes alır, sonra durur.',
            'Sekme arkadayken ve ekranın dışındayken durur.',
            'Azaltılmış harekette en anlamlı karesi görünür.',
            'Ayağı bir kenara basar: kartın, çubuğun ya da başlık satırının üstünde durur.',
            'Figürün boyu 96 px’in altına inmez. Yeniden çizilmez, rengi ve oranı değişmez.',
            'Oynatıcı ve hareket yalnızca gerektiğinde iner. İlk yüklemeye girmez.',
          ]}
        />
      </Section>

      <Section id="dogru-yanlis" title="Doğru ve yanlış">
        <PageRules
          rules={[
            {
              do: 'Tofy kendi oranında, sakin bir zeminde.',
              dont: 'Tofy yassılmış.',
              why: 'Tofy bir kişidir. Çizimi yalnızca dosyasından gelir, bozulmaz.',
              good: <img src="./hareket/still/hello.svg" alt="Tofy smiles and waves." width={160} height={160} />,
              bad: <img className="doc-bad-character" src="./hareket/still/hello.svg" alt="Tofy, stretched." width={160} height={160} />,
            },
          ]}
        />
      </Section>

      <Section id="pati" title="Pati ve damga hareketleri" lead="Uygulamada bunları bileşenler çizer. Dosyalar tanıtım, video ve başka ekipler içindir.">
        <ul className="doc-emblems">
          {emblems.map((entry) => (
            <li key={entry.name}>
              <Replay entry={entry} />
              <div>
                <h3 className="doc-h4">{entry.name}</h3>
                <p>{entry.use}</p>
                <Files entry={entry} />
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="kod" title="Kod">
        <div className="doc-pair">
          <Snippet
            title="React"
            text={`import { CharacterStage } from '@ds/react';

<CharacterStage motion="hello" size="lg" />`}
          />
          <Snippet
            title="React Native"
            text={`import { CharacterStage } from '@ds/react-native';

<CharacterStage motion="hello" size="lg" />`}
          />
        </div>
        <Table
          title="Hangi dosya nerede"
          head={['Dosya', 'Ne zaman']}
          rows={[
            ['Lottie', 'Uygulamanın içinde. İki platformda da aynı dosya oynar.'],
            ['dotLottie', 'Lottie Editor, e-posta aracı ve başka uygulamalar.'],
            ['Canlı SVG', 'Oynatıcı koyulamayan web sayfası. Kendi kendine oynar.'],
            ['Duran SVG ve PNG', 'Baskı, sunum ve paylaşım görseli.'],
          ]}
        />
      </Section>
    </Page>
  );
}
