import { useOf } from '@storybook/addon-docs/blocks';
import { RetryIcon } from '@ds/icons';
import { Button, SegmentedControl } from '@ds/react';
import { Suspense, useEffect, useRef, useState, type CSSProperties } from 'react';
import { CodeTabs } from './code.tsx';
import { kebab, useScreenData } from './data.ts';
import { DocLink, Hero, Page, Section } from './layout.tsx';
import { useDocGlobals, usePlatform, type DocGlobals } from './scope.tsx';
import { nativeUrl, webUrl } from './stage.tsx';
import { plainCode } from './tables.tsx';

export const devices = {
  phone: { label: 'Telefon', width: 390, height: 844 },
  tablet: { label: 'Tablet', width: 834, height: 1112 },
  desktop: { label: 'Masaüstü', width: 1280, height: 800 },
} as const;
type DeviceName = keyof typeof devices;
/** Ekran sayfada bundan uzun durmaz; sığmazsa küçültülür. */
const tallest = 740;

interface Meta {
  csfFile: { meta: { id: string; title: string; parameters?: { audience?: DocGlobals['audience'] } }; stories: Record<string, { id: string; name: string }> };
}

/** Örnek ekranın sayfası: canlı ekran, denenecekler, gerekçeler, bileşenler ve iki platformun kodu. */
export function ScreenPage({ name }: { name: string }) {
  return (
    <Suspense fallback={null}>
      <Loaded name={name} />
    </Suspense>
  );
}

function Loaded({ name }: { name: string }) {
  const { csfFile } = useOf('meta') as unknown as Meta;
  const { doc, code, uses } = useScreenData(name);
  const { id, title, parameters } = csfFile.meta;
  const views = (doc.views ?? [{ story: 'Default', label: title.split('/').at(-1)! }]).map(({ story, label }) => ({ id: `${id}--${kebab(story)}`, label }));
  return (
    <Page
      hero={
        <Hero tone={doc.tone} group="Ekranlar" title={title.split('/').at(-1)!}>
          <p>{plainCode(doc.summary)}</p>
        </Hero>
      }
    >
      <Section id="ekran" title="Canlı ekran" lead="Gerçekten çalışır: basın, gezin, cihazı değiştirin.">
        <ScreenStage views={views} audience={parameters?.audience ?? 'child'} first={doc.device} />
      </Section>
      <Section id="deneyin" title="Deneyin">
        <ol className="doc-steps">
          {doc.tryIt.map((text) => (
            <li key={text}>{plainCode(text)}</li>
          ))}
        </ol>
      </Section>
      <Section id="neden" title="Neden böyle">
        <dl className="doc-behavior">
          {doc.why.map(({ topic, text }) => (
            <div key={topic}>
              <dt>{topic}</dt>
              <dd>{plainCode(text)}</dd>
            </div>
          ))}
        </dl>
      </Section>
      <Section id="bilesenler" title="Kullanılan bileşenler" lead="Ekranda başka hiçbir parça yok: ham renk, ham ölçü ve HTML öğesi bulunmaz.">
        <ul className="doc-related">
          {uses.map((component) => (
            <li key={component}>
              <DocLink to={`${kebab(component)}--belge`}>{component}</DocLink>
            </li>
          ))}
        </ul>
      </Section>
      <Section id="kod" title="Kod" lead="Ekranın tamamı. İki platformda yalnızca paket adı değişir.">
        <CodeTabs code={code} />
      </Section>
    </Page>
  );
}

function ScreenStage({ views, audience, first }: { views: { id: string; label: string }[]; audience: DocGlobals['audience']; first: DeviceName }) {
  const globals = useDocGlobals();
  const [platform, setPlatform] = usePlatform();
  const [theme, setTheme] = useState<string>('');
  const [device, setDevice] = useState<string>(() => (window.innerWidth < 600 ? 'phone' : first));
  const [round, setRound] = useState(0);
  const settings = { ...globals, audience, theme: (theme || globals.theme) as DocGlobals['theme'] };
  const size = devices[device as DeviceName];
  const url = (id: string) => (platform === 'web' ? webUrl(id, settings) : nativeUrl(id, settings));
  return (
    <figure className="doc-stage" aria-label="Canlı ekran">
      <div className="doc-stage__bar">
        <SegmentedControl
          label="Platform"
          hideLabel
          size="sm"
          value={platform}
          onChange={setPlatform}
          options={[
            { value: 'web', label: 'Web' },
            { value: 'native', label: 'Native' },
          ]}
        />
        <SegmentedControl
          label="Tema"
          hideLabel
          size="sm"
          value={settings.theme}
          onChange={setTheme}
          options={[
            { value: 'light', label: 'Açık' },
            { value: 'dark', label: 'Koyu' },
          ]}
        />
        <SegmentedControl label="Cihaz" hideLabel size="sm" value={device} onChange={setDevice} options={Object.entries(devices).map(([value, { label }]) => ({ value, label }))} />
        <Button size="sm" variant="quiet" icon={RetryIcon} onPress={() => setRound(round + 1)}>
          Baştan başlat
        </Button>
      </div>
      <div className="doc-screens" data-device={device}>
        {views.map(({ id, label }) => (
          <div key={id} className="doc-screens__one">
            <Device key={`${url(id)}${round}`} src={url(id)} title={`${label}, ${size.label.toLocaleLowerCase('tr')}`} width={size.width} height={size.height} />
            <p className="doc-screens__caption">
              {views.length > 1 && <strong>{label}</strong>}
              <a className="doc-link" href={url(id).replace('&example=1', '')} target="_blank" rel="noreferrer">
                Yeni sekmede aç
              </a>
            </p>
          </div>
        ))}
      </div>
    </figure>
  );
}

/** Ekran gerçek cihaz genişliğinde çizilir, sonra yerine sığacak kadar küçültülür. Pencereye bakan bileşenler böyle doğru davranır. */
export function Device({ src, title, width, height }: { src: string; title: string; width: number; height: number }) {
  const box = useRef<HTMLDivElement>(null);
  const [room, setRoom] = useState(0);
  useEffect(() => {
    if (!box.current) return;
    const observer = new ResizeObserver(([entry]) => setRoom(entry!.contentRect.width));
    observer.observe(box.current);
    return () => observer.disconnect();
  }, []);
  const scale = Math.min(1, room / width, tallest / height);
  return (
    <div className="doc-device" ref={box}>
      {room > 0 && (
        <div className="doc-device__screen" style={{ inlineSize: width * scale, blockSize: height * scale }}>
          <iframe src={src} title={title} loading="lazy" style={{ inlineSize: width, blockSize: height, transform: `scale(${scale})` } as CSSProperties} />
        </div>
      )}
    </div>
  );
}
