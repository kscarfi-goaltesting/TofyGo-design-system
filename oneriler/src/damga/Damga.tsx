import { useEffect, useEffectEvent, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from 'react';
import { loadCityView, loadPrintedStamp, loadStamp, type CityName } from '@ds/art';
import { stampBox, stampOutline, timing } from '@ds/core';
import { emblemShape, segmentTransform } from '@ds/brand';
import { ActionBar, Button, CharacterStage, Heading, IconButton, InkCounter, SafeAreaScreen, Surface, Text, useAtLeast, useMoment, useReducedMotion } from '@ds/react';
import { CloseIcon } from '@ds/icons';
import './damga.css';

/** Çocuğun elinden çıkan iz: nereye, hangi açıyla, ne kadar mürekkeple. */
interface Print { x: number; y: number; turn: number; ink: number }
type Phase = 'ready' | 'down' | 'up' | 'done';

/**
 * Süreler hareket token'larından gelir. Sisteme alınırken ikisi de `timing` içinde kendi adını alır.
 * `soak`: mürekkebin kâğıda işlemesi, `budget.correct`. Kısa basışın izi de tamdır, yalnızca dokusu görünür.
 * `away`: gövdenin kalkıp gitmesi, `budget.icon`. Stilde aynı süre `--ds-motion-icon`.
 */
const soak = timing.characterCorrect;
const away = timing.answerRetryTurn;
const steps = 6;
/** Damganın beklediği yer: eski damgaların altı. */
const start = { x: 0.5, y: 0.745, turn: -7 };
/** token-dışı: `tilt.stamp` kendiliğinden inen damganın eğimidir. Bu açıyı el verir, o yüzden daha geniştir. */
const mostTurn = 24;
const within = (value: number, edge: number) => Math.min(Math.max(value, edge), 1 - edge);
const presses = ({ key }: KeyboardEvent) => key === ' ' || key === 'Enter';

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

/** Sayfanın sözü: basmadan önce, çocuğun eliyle basınca, butonla basınca. */
const says = {
  ready: ['Press your stamp', 'Touch the page. Hold. Let go.'],
  hand: ['London is in!', 'Your own hand made this one.'],
  button: ['London is in!', 'It stays in your passport.'],
} as const;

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
  const tall = useAtLeast('md', 'height');
  const page = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<Phase>('ready');
  /** Kim bastı? Butonla basılan damgaya ekran "senin elin" demez. */
  const [by, setBy] = useState<'hand' | 'button'>('hand');
  const [spot, setSpot] = useState(start);
  const [print, setPrint] = useState<Print>();
  /** Mürekkep yalnızca artar: yeni sayfa da onu geri almaz. */
  const [drops, setDrops] = useState(140);
  const [round, setRound] = useState(0);
  const since = useRef(0);
  const from = useRef(0);
  const view = useArt(() => loadCityView('london'), 'london');
  const done = phase === 'done';
  /** Kitap iki sayfadır: solda şehir, sağda damga. Kısa ekranda şehir çekilir, damganın sayfası tek başına kalır. */
  const layout = wide ? (tall ? 'book' : 'side') : tall ? 'page' : 'short';

  /** Damga sayfanın dışına taşmaz, kenarına da `space.xs` kadar yaklaşır: iz her zaman bütündür. */
  const place = (x: number, y: number) => {
    const { clientWidth, clientHeight } = page.current!;
    const room = page.current!.querySelector('.damga-govde')!.clientWidth / 2 + 8;
    return { x: within(x, room / clientWidth), y: within(y, room / clientHeight) };
  };
  const placeAt = ({ clientX, clientY }: PointerEvent) => {
    const box = page.current!.getBoundingClientRect();
    return place((clientX - box.left) / box.width, (clientY - box.top) / box.height);
  };

  const press = (who: typeof by) => {
    since.current = performance.now();
    setBy(who);
    setPhase('down');
    moment('stamp');
  };
  const lift = () => {
    if (phase !== 'down') return;
    setPrint({ ...spot, ink: Math.min(1, (performance.now() - since.current) / soak) });
    setDrops((all) => all + 12);
    setPhase('up');
  };

  // Bekleyen iş hâle bağlıdır: erken kalkan parmak ya da "Close" onu da bitirir.
  const tick = useEffectEvent(() => moment('step'));
  const letGo = useEffectEvent(lift);
  useEffect(() => {
    if (phase !== 'down') return;
    // Mürekkep kâğıda işlerken parmak bunu duyar.
    const ticks = Array.from({ length: steps }, (_, i) => setTimeout(tick, ((i + 1) * soak) / steps));
    // Butonla basınca bırakma da kendiliğinden gelir: iz doluya yakın çıkar.
    if (by === 'button') ticks.push(setTimeout(letGo, soak * 0.8));
    return () => ticks.forEach(clearTimeout);
  }, [phase, by]);
  useEffect(() => {
    if (phase !== 'up') return;
    const gone = setTimeout(() => setPhase('done'), reduced ? 0 : away);
    return () => clearTimeout(gone);
  }, [phase, reduced]);

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (phase !== 'ready' || (event.pointerType === 'mouse' && event.button !== 0)) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    from.current = event.clientX;
    setSpot((old) => ({ ...old, ...placeAt(event) }));
    press('hand');
  };
  /** Basılıyken parmak dönerse damga da biraz döner; çocuğun el açısı pasaportta kalır. */
  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (phase === 'ready' && event.pointerType === 'mouse') setSpot((old) => ({ ...old, ...placeAt(event) }));
    if (phase !== 'down' || by !== 'hand') return;
    const turn = start.turn + (event.clientX - from.current) / 4;
    setSpot((old) => ({ ...old, turn: Math.max(-mostTurn, Math.min(mostTurn, turn)) }));
  };
  const onKeyDown = (event: KeyboardEvent) => {
    const move = { ArrowLeft: [-0.05, 0], ArrowRight: [0.05, 0], ArrowUp: [0, -0.04], ArrowDown: [0, 0.04] }[event.key];
    if (!move && !presses(event)) return;
    event.preventDefault();
    if (phase !== 'ready') return;
    if (move) setSpot((old) => ({ ...old, ...place(old.x + move[0]!, old.y + move[1]!) }));
    else if (!event.repeat) press('hand');
  };
  const release = () => by === 'hand' && lift();
  const again = () => {
    setPhase('ready');
    setPrint(undefined);
    setSpot(start);
    setRound((n) => n + 1);
    moment('passport-open');
  };

  return (
    <SafeAreaScreen
      tone="finale"
      width="wide"
      footer={
        <ActionBar>
          <Button size="lg" fullWidth disabled={phase === 'down' || phase === 'up'} onPress={done ? again : () => press('button')}>
            {done ? 'Next city' : 'Stamp it for me'}
          </Button>
        </ActionBar>
      }
    >
      <div className="damga" data-phase={phase} data-layout={layout} style={{ '--soak': `${reduced ? 0 : soak}ms` } as CSSProperties}>
        <header className="damga__ust">
          <IconButton icon={CloseIcon} label="Close" variant="quiet" onPress={again} />
          <InkCounter value={drops} />
        </header>
        <div className="damga-kitap" key={round}>
          {layout === 'book' && (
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
                {/* Üçü aynı yerde durur, yeri en uzunu belirler: söz değişince kâğıt ve damga kıpırdamaz. */}
                {Object.entries(says).map(([when, [title, text]]) => (
                  <div key={when} data-now={when === (done ? by : 'ready') || undefined}>
                    <Heading level={2}>{title}</Heading>
                    <Text tone="soft">{text}</Text>
                  </div>
                ))}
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
                onPointerUp={release}
                onPointerCancel={release}
                onContextMenu={(event) => event.preventDefault()}
                onKeyDown={onKeyDown}
                onKeyUp={(event) => presses(event) && release()}
                onBlur={release}
                // Ekran okuyucunun "etkinleştir" komutu parmak da tuş da göndermez, yalnızca bunu: damga butondaki gibi iner.
                onClick={({ detail }) => detail === 0 && phase === 'ready' && press('button')}
              >
                <span className="damga-kagit__iz">
                  {past.map(({ city, print: old }) => (
                    <Printed key={city} city={city} print={old} />
                  ))}
                  {print && <Printed city="london" print={print} fresh />}
                  {done && print && <span className="damga-tofy" data-side={print.x > 0.5 ? 'left' : 'right'}><CharacterStage motion="jump" size="md" alt="" /></span>}
                </span>
                {!done && (
                  <span className="damga-govde" style={{ '--x': spot.x, '--y': spot.y, '--turn': `${spot.turn}deg` } as CSSProperties}>
                    <svg className="damga-govde__yer" viewBox={`0 0 ${stampBox} ${stampBox}`} aria-hidden="true"><path d={stampOutline} /></svg>
                    <svg className="damga-govde__murekkep" viewBox={`0 0 ${stampBox} ${stampBox}`} aria-hidden="true"><path d={stampOutline} /></svg>
                    <span className="damga-govde__kalkis"><Block /></span>
                  </span>
                )}
              </div>
            </Surface>
          </section>
        </div>
      </div>
      <p className="ds-hidden" role="status">{done ? 'Stamped. London is in your passport.' : ''}</p>
    </SafeAreaScreen>
  );
}
