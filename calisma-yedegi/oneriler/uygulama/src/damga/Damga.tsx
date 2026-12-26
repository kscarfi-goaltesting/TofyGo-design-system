import { useCallback, useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from 'react';
import { loadCityView, loadPrintedStamp, loadStamp, type CityName } from '@ds/art';
import { stampBox, stampOutline } from '@ds/core';
import { emblemShape, segmentTransform } from '@ds/brand';
import { ActionBar, Button, CharacterStage, Heading, IconButton, InkCounter, SafeAreaScreen, Surface, Text, useAtLeast, useMoment, useReducedMotion } from '@ds/react';
import { CloseIcon } from '@ds/icons';
import './damga.css';

/** Çocuğun elinden çıkan iz: nereye, hangi açıyla, ne kadar mürekkeple. */
interface Print { x: number; y: number; turn: number; ink: number }
type Phase = 'ready' | 'down' | 'up' | 'done';

/** Mürekkebin kâğıda işlemesi. Kısa basışın izi de tamdır, yalnızca dokusu görünür. */
const soak = 900;
const steps = 6;

function useArt(load: () => Promise<string>, key: string) {
  const [art, setArt] = useState('');
  useEffect(() => {
    let alive = true;
    void load().then((svg) => alive && setArt(svg));
    return () => { alive = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- çizim yalnızca adı değişince yüklenir
  }, [key]);
  return art;
}
const Art = ({ svg, className }: { svg: string; className?: string }) => <span className={`kart-cizim ${className ?? ''}`} aria-hidden="true" dangerouslySetInnerHTML={{ __html: svg }} />;

/** Markanın amblemi, tek renk. */
function Emblem(place: { x?: number; y?: number; width?: number; height?: number }) {
  const { viewBox, base, segments } = emblemShape;
  return (
    <svg {...place} viewBox={viewBox} className="damga-amblem" aria-hidden="true">
      {base && <path d={base} />}
      {segments.map((shape, i) => (
        <g key={i} transform={segmentTransform(shape)}>
          {shape.d ? <path d={shape.d} /> : <ellipse cx={shape.cx} cy={shape.cy} rx={shape.rx} ry={shape.ry} />}
        </g>
      ))}
    </svg>
  );
}

/** Damganın gövdesi yukarıdan: damganın kendi çevresi, sapı ve üstünde markanın amblemi. */
const Block = () => (
  <svg className="damga-govde__cizim" viewBox={`0 0 ${stampBox} ${stampBox}`} aria-hidden="true">
    <path className="damga-govde__taban" d={stampOutline} />
    <circle className="damga-govde__sap" cx={stampBox / 2} cy={stampBox / 2} r={stampBox * 0.33} />
    <Emblem x={stampBox * 0.31} y={stampBox * 0.345} width={stampBox * 0.38} height={stampBox * 0.31} />
  </svg>
);

const past: { city: CityName; print: Print }[] = [
  { city: 'istanbul', print: { x: 0.26, y: 0.2, turn: -9, ink: 1 } },
  { city: 'tokyo', print: { x: 0.76, y: 0.22, turn: 6, ink: 0.3 } },
];

function Printed({ city, print, fresh }: { city: CityName; print: Print; fresh?: boolean }) {
  const solid = useArt(() => loadStamp(city), city);
  const worn = useArt(() => loadPrintedStamp(city), city);
  return (
    <span className="damga-iz" data-fresh={fresh || undefined} style={{ '--x': print.x, '--y': print.y, '--turn': `${print.turn}deg` } as CSSProperties}>
      <Art svg={worn} className="damga-iz__doku" />
      <span className="damga-iz__dolu" style={{ opacity: print.ink }}><Art svg={solid} /></span>
      {fresh && (
        <svg className="damga-iz__halka" viewBox={`0 0 ${stampBox} ${stampBox}`} aria-hidden="true"><path d={stampOutline} /></svg>
      )}
    </span>
  );
}

export default function Damga() {
  const moment = useMoment();
  const reduced = useReducedMotion();
  const wide = useAtLeast('md');
  const page = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<Phase>('ready');
  const [spot, setSpot] = useState({ x: 0.5, y: 0.68, turn: -7 });
  const [ink, setInk] = useState(0);
  const [print, setPrint] = useState<Print>();
  const [round, setRound] = useState(0);
  const since = useRef(0);
  const timer = useRef<ReturnType<typeof setInterval>>(undefined);
  const from = useRef<{ x: number; y: number }>(undefined);
  const view = useArt(() => loadCityView('london'), 'london');
  useEffect(() => () => clearInterval(timer.current), []);

  /** Damga sayfanın dışına taşmaz: iz her zaman bütündür. */
  const place = useCallback((clientX: number, clientY: number) => {
    const box = page.current!.getBoundingClientRect();
    const half = page.current!.querySelector('.damga-govde')!.clientWidth / 2;
    const clamp = (value: number, size: number) => Math.min(Math.max(value, half + 8), size - half - 8) / size;
    return { x: clamp(clientX - box.left, box.width), y: clamp(clientY - box.top, box.height) };
  }, []);

  const press = () => {
    setPhase('down');
    since.current = performance.now();
    setInk(0);
    moment('stamp');
    let step = 0;
    timer.current = setInterval(() => {
      step += 1;
      setInk(step / steps);
      // Mürekkep kâğıda işlerken parmak bunu duyar: her adım bir öncekinden belirgindir.
      moment('step');
      if (step === steps) clearInterval(timer.current);
    }, soak / steps);
  };
  const lift = () => {
    if (phase !== 'down') return;
    clearInterval(timer.current);
    const held = performance.now() - since.current;
    setPrint({ ...spot, ink: Math.min(1, held / soak) });
    setPhase('up');
    moment('ink');
    setTimeout(() => setPhase('done'), reduced ? 0 : 420);
  };

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (phase !== 'ready' || (event.pointerType === 'mouse' && event.button !== 0)) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    const at = place(event.clientX, event.clientY);
    from.current = { x: event.clientX, y: event.clientY };
    setSpot((old) => ({ ...old, ...at }));
    press();
  };
  /** Basılıyken parmak dönerse damga da biraz döner; çocuğun el açısı pasaportta kalır. */
  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (phase === 'ready' && event.pointerType === 'mouse') {
      const at = place(event.clientX, event.clientY);
      setSpot((old) => ({ ...old, ...at }));
    }
    if (phase === 'down' && from.current) {
      const turn = Math.max(-24, Math.min(24, -7 + (event.clientX - from.current.x) / 4));
      setSpot((old) => ({ ...old, turn }));
    }
  };
  const onKeyDown = (event: KeyboardEvent) => {
    if (phase !== 'ready' || event.repeat) return;
    const move = { ArrowLeft: [-0.05, 0], ArrowRight: [0.05, 0], ArrowUp: [0, -0.04], ArrowDown: [0, 0.04] }[event.key];
    if (move) {
      event.preventDefault();
      setSpot(({ x, y, turn }) => ({ x: Math.min(0.75, Math.max(0.25, x + move[0]!)), y: Math.min(0.84, Math.max(0.18, y + move[1]!)), turn }));
    } else if (event.key === ' ' || event.key === 'Enter') {
      event.preventDefault();
      press();
    }
  };
  const again = () => {
    setPhase('ready');
    setPrint(undefined);
    setInk(0);
    setSpot({ x: 0.5, y: 0.68, turn: -7 });
    setRound((n) => n + 1);
    moment('passport-open');
  };
  const done = phase === 'done';

  const stampIt = () => {
    press();
    setTimeout(() => document.dispatchEvent(new Event('damga-birak')), soak * 0.8);
  };

  return (
    <SafeAreaScreen
      tone="finale"
      width="wide"
      footer={
        <ActionBar>
          <Button size="lg" fullWidth disabled={phase === 'down' || phase === 'up'} onPress={done ? again : stampIt}>
            {done ? 'Next city' : 'Stamp it for me'}
          </Button>
        </ActionBar>
      }
    >
      <div className="damga" data-phase={phase} data-wide={wide || undefined}>
        <header className="damga__ust">
          <IconButton icon={CloseIcon} label="Close" variant="quiet" onPress={again} />
          <InkCounter value={done || phase === 'up' ? 152 : 140} />
        </header>
        <div className="damga-kitap" key={round}>
          {wide && (
            <section className="damga-sayfa damga-sayfa--sol" aria-label="London">
              <Surface tone="record" padding="none" className="damga-yuz">
              <Art svg={view.replace('<svg ', '<svg preserveAspectRatio="xMidYMid slice" ')} className="damga-sehir" />
              <div className="damga-sehir__yazi">
                <Heading level={2}>London</Heading>
                <Text>Four skills, twelve new words.</Text>
              </div>
              </Surface>
              <span className="damga-kapak" aria-hidden="true"><Emblem /></span>
            </section>
          )}
          <section className="damga-sayfa damga-sayfa--sag" aria-label="Passport page">
            <Surface tone="record" padding="none" className="damga-yuz">
            <div className="damga-sayfa__bas">
              <Heading level={2}>{done ? 'London is in!' : 'Press your stamp'}</Heading>
              <Text tone="soft">{done ? 'Your own hand made this one.' : 'Touch the page. Hold. Let go.'}</Text>
            </div>
            <div
              ref={page}
              className="damga-kagit"
              role="button"
              tabIndex={phase === 'ready' ? 0 : -1}
              aria-label="Stamp London. Hold Space to press, use the arrow keys to move"
              aria-disabled={phase !== 'ready' || undefined}
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={lift}
              onPointerCancel={lift}
              onContextMenu={(event) => event.preventDefault()}
              onKeyDown={onKeyDown}
              onKeyUp={(event) => (event.key === ' ' || event.key === 'Enter') && lift()}
            >
              {past.map(({ city, print: old }) => (
                <Printed key={city} city={city} print={old} />
              ))}
              {print && <Printed city="london" print={print} fresh />}
              {!done && (
                <span className="damga-govde" style={{ '--x': spot.x, '--y': spot.y, '--turn': `${spot.turn}deg`, '--ink': ink } as CSSProperties}>
                  <svg className="damga-govde__yer" viewBox={`0 0 ${stampBox} ${stampBox}`} aria-hidden="true"><path d={stampOutline} /></svg>
                  <svg className="damga-govde__murekkep" viewBox={`0 0 ${stampBox} ${stampBox}`} aria-hidden="true"><path d={stampOutline} /></svg>
                  <span className="damga-govde__kalkis"><Block /></span>
                </span>
              )}
              {done && print && <span className="damga-tofy" data-side={print.x > 0.5 ? 'left' : 'right'}><CharacterStage motion="jump" size="md" alt="" /></span>}
            </div>
            </Surface>
          </section>
        </div>
      </div>
      <Release onRelease={lift} />
      <p className="ds-hidden" role="status">{done ? 'Stamped. London is in your passport.' : ''}</p>
    </SafeAreaScreen>
  );
}

/** Butonla basınca bırakma da kendiliğinden gelir. */
function Release({ onRelease }: { onRelease: () => void }) {
  useEffect(() => {
    document.addEventListener('damga-birak', onRelease);
    return () => document.removeEventListener('damga-birak', onRelease);
  });
  return null;
}
