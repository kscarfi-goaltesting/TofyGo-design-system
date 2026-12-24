import { useState } from 'react';
import { tofyPoseNames, type TofyMotion } from '@tofygo/core';
import { DownloadIcon, PlayIcon } from '@tofygo/icons';
import { Button, Icon, Surface, TofyStage } from '@tofygo/react';
import manifest from '@tofygo/motion/manifest.json';
import type { MotionManifestEntry } from '@tofygo/motion';
import { List, PageRules, Table } from '../doc/kit.tsx';
import { Hero, Page, Section } from '../doc/layout.tsx';
import { poseUses } from '../doc/poses.ts';
import { Snippet } from '../doc/motion.tsx';
import { Live } from '../doc/story.tsx';

const all = manifest.motions as unknown as MotionManifestEntry[];
const isPaw = (name: string) => ['paw-fill', 'paw-loading', 'stamp-press'].includes(name);
const bears = all.filter((entry) => !isPaw(entry.name));
const paws = all.filter((entry) => isPaw(entry.name));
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
  const [name, setName] = useState<TofyMotion>('hello');
  const [turn, setTurn] = useState(0);
  const entry = bears.find((motion) => motion.name === name)!;
  return (
    <div className="doc-gallery">
      <div className="doc-gallery__stage">
        <Live audience="child" bleed>
          <Surface tone="lilac" paw="bottom-left" padding="lg">
            <div className="doc-gallery__bear">
              <TofyStage motion={name} size="lg" playKey={turn} />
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
                setName(motion.name as TofyMotion);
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

/** Canlı SVG bir kez oynar ve durur. Dokununca baştan oynar. */
function Replay({ entry }: { entry: (typeof paws)[number] }) {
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

export function TofyPage() {
  return (
    <Page
      hero={
        <Hero tone="morning" group="Temeller" title="Tofy">
          <p>Yol arkadaşı. Öğretmez, yargılamaz; yanında yürür.</p>
        </Hero>
      }
    >
      <Section id="hareketler" title="On altı hareket" lead="Birine dokunun. Her hareketin tek bir yeri vardır.">
        <Gallery />
      </Section>

      <Section id="pozlar" title="On bir duran poz" lead="Hareketin ardından ya da hareketsiz ekranda durur. `TofyStage`’e `pose` verilir.">
        <Live audience="child" bleed>
          <ul className="doc-poses">
            {tofyPoseNames.map((pose) => (
              <li key={pose}>
                <TofyStage pose={pose} />
                <strong lang="en">{pose}</strong>
                <span>{poseUses[pose]}</span>
              </li>
            ))}
          </ul>
        </Live>
      </Section>

      <Section id="nerede" title="Nerede durur, nerede durmaz">
        <div className="doc-pair">
          <div>
            <h3 className="doc-h4">Durur</h3>
            <List items={['Karşılama, şehir bitişi, gün sonu ve boş ekran', 'Cevaptan sonra gelen çubukta', 'İpucu açılırken', 'Haritada yeni şehre yürürken']} />
          </div>
          <div>
            <h3 className="doc-h4">Durmaz</h3>
            <List items={['Cevap verilmeden önce soru ve şıkların yanında', 'Raporda, hatada ve silme uyarısında', 'Hukuk metninde', 'Çocuk çıkarken: geri çağırmaz']} />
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
            'En küçük boyu 96 px. Yeniden çizilmez, rengi ve oranı değişmez.',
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
              bad: <img className="doc-bad-tofy" src="./hareket/still/hello.svg" alt="Tofy, stretched." width={160} height={160} />,
            },
          ]}
        />
      </Section>

      <Section id="pati" title="Pati ve damga hareketleri" lead="Uygulamada bunları bileşenler çizer. Dosyalar tanıtım, video ve başka ekipler içindir.">
        <ul className="doc-paws">
          {paws.map((entry) => (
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
            text={`import { TofyStage } from '@tofygo/react';

<TofyStage motion="hello" size="lg" />`}
          />
          <Snippet
            title="React Native"
            text={`import { TofyStage } from '@tofygo/react-native';

<TofyStage motion="hello" size="lg" />`}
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
