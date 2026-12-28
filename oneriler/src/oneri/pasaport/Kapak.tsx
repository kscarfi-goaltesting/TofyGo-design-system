import { useEffectEvent, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { emblemShape, segmentTransform } from '@ds/brand';
import { useMoment, useReducedMotion } from '@ds/ui';

/**
 * Tofy'nin elindeki pasaport, `welcome` pozunun kendi biriminde: ortası, eni, boyu, eğimi, yana yatışı ve köşesi.
 * Sistemde bu sayılar pozun yanında, marka paketinde durur.
 */
const held = { frame: { width: 2528, height: 3698 }, x: 1846, y: 2290, width: 733, height: 1028, turn: -8, lean: 7, corner: 70 };
/** Açık kitap ekrandan bu kadar taşar: kapağın kenarı ve sayfa payı ekranın dışında kalır. */
const spill = { side: 0.09, top: 0.05, bottom: 0.12 };

/** `--ds-motion-…` belirtecinin süresi ve eğrisi. */
const token = (name: string): { duration: number; easing: string } => {
  const value = getComputedStyle(document.querySelector('.ds-root')!).getPropertyValue(`--ds-motion-${name}`);
  const [, time = '0', unit = 's', easing = 'ease'] = /([\d.]+)(m?s)\s+(cubic-bezier\([^)]*\))/.exec(value) ?? [];
  return { duration: Number(time) * (unit === 's' ? 1000 : 1), easing };
};

/** Markanın amblemi, tek renk. Parçaların her birine ayrı ayrı dokunulmaz, yeniden çizilmez. */
function Emblem() {
  const { viewBox, base, segments } = emblemShape;
  return (
    <svg className="on-pasaport__amblem" viewBox={viewBox} aria-hidden="true">
      {base && <path d={base} />}
      {segments.map((shape, index) => (
        <g key={index} transform={segmentTransform(shape)}>
          {shape.d ? <path d={shape.d} /> : <ellipse cx={shape.cx} cy={shape.cy} rx={shape.rx} ry={shape.ry} />}
        </g>
      ))}
    </svg>
  );
}

export interface PassportCoverProps {
  opened: boolean;
  /** Karakterin pasaportu uzattığı ekran. */
  before: ReactNode;
  /** Pasaportun içinden çıkan ekran. */
  children: ReactNode;
}

/**
 * Karakterin elindeki pasaport kalkar, büyüyüp ekranı kaplar ve sol kenarından açılır. Altından yeni ekran çıkar.
 * Üç vuruş, 660 ms: kalkar (0 ile 120), büyür (120 ile 600), açılır (180 ile 660).
 */
export function PassportCover({ opened, before, children }: PassportCoverProps) {
  const moment = useMoment();
  const reduced = useReducedMotion();
  const [phase, setPhase] = useState<'closed' | 'opening' | 'open'>(opened ? 'open' : 'closed');
  if (opened && phase === 'closed') setPhase('opening');
  const root = useRef<HTMLDivElement>(null);
  const old = useRef<HTMLDivElement>(null);
  const book = useRef<HTMLDivElement>(null);
  const cover = useRef<HTMLDivElement>(null);
  const shade = useRef<HTMLSpanElement>(null);
  const crest = useRef<HTMLSpanElement>(null);

  const play = useEffectEvent((): Animation[] => {
    const page = book.current!;
    const stage = old.current!.querySelector('.ds-character-stage')?.getBoundingClientRect();
    // Yeni ekran başından görünür. Eski ekran bu sırada olduğu yerde kalır.
    old.current!.style.translate = `0 ${old.current!.getBoundingClientRect().top}px`;
    document.documentElement.scrollTo({ top: 0, behavior: 'instant' });
    if (reduced || !stage) return [page.animate({ opacity: [0, 1] }, { ...token('reduced'), fill: 'backwards' })];

    const [wide, tall] = [root.current!.clientWidth, window.innerHeight];
    const unit = Math.min(stage.width / held.frame.width, stage.height / held.frame.height);
    const at = { x: stage.x + stage.width / 2 + (held.x - held.frame.width / 2) * unit, y: stage.y + stage.height / 2 + (held.y - held.frame.height / 2) * unit };
    const size = { x: (held.width * unit) / (wide * (1 + 2 * spill.side)), y: (held.height * unit) / (tall * (1 + spill.top + spill.bottom)) };
    const pose = (more: number) => `rotate(${held.turn}deg) skewX(${held.lean}deg) scale(${size.x * more}, ${size.y * more})`;
    // Açık kitabın ortası ekranın ortasından biraz aşağıdadır: alttan daha çok taşar.
    const middle = { x: 0, y: (tall * (spill.bottom - spill.top)) / 2 };
    const place = (more: number, rise: number) => {
      const off = new DOMMatrix(pose(more)).transformPoint(middle);
      return `translate(${at.x - wide / 2 - off.x}px, ${at.y - tall / 2 - off.y - rise}px) ${pose(more)}`;
    };
    // Kalkarken alt kenarı yerinde durur: çizimdeki pasaport hep altında kalır, ekranda iki pasaport görünmez.
    const lifted = place(1.2, held.height * unit * 0.1);
    const flat = 'translate(0px, 0px) rotate(0deg) skewX(0deg) scale(1, 1)';
    page.style.setProperty('--_kose', `${(held.corner * unit) / size.x}px / ${(held.corner * unit) / size.y}px`);

    const lift = token('emblem-lift');
    // token-dışı süre: 480 ms. Tam ekranın dönüşü için belirteç yok. En yakını (`icon`, 420 ms) kapağın yandan göründüğü anı dört kareye indiriyor.
    const slow = { ...token('flip'), duration: 480 };
    // Kapak, kitap daha büyürken açılmaya başlar: üst ve alt kenarı ekrandayken döndüğü görülür. Ekranı kapladıktan sonra dönse, yana silinen bir perde olurdu.
    const opens = lift.duration + 60;
    // Kapak enine ve boyuna ayrı ölçekte büyür. Amblem her karede kendi oranında kalsın diye ters ölçeklenir.
    const round = Array.from({ length: 13 }, (_, step) => {
      const [x, y] = [size.x * 1.2, size.y * 1.2].map((from) => from + ((1 - from) * step) / 12) as [number, number];
      return { transform: `scaleY(${x / y})` };
    });
    return [
      page.animate({ transform: [place(1, 0), lifted] }, { ...lift, fill: 'backwards' }),
      page.animate({ transform: [lifted, flat] }, { ...slow, delay: lift.duration }),
      crest.current!.animate({ opacity: [0, 1] }, { ...lift, fill: 'backwards' }),
      crest.current!.animate(round, { ...slow, delay: lift.duration, fill: 'both' }),
      cover.current!.animate({ transform: ['rotateY(0deg)', 'rotateY(-90deg)'] }, { ...slow, delay: opens, fill: 'both' }),
      shade.current!.animate({ opacity: [0, 0.4] }, { ...slow, delay: opens, fill: 'both' }),
    ];
  });
  const arrive = useEffectEvent(() => {
    const goal = book.current!.querySelector<HTMLElement>('h1');
    goal?.setAttribute('tabindex', '-1');
    goal?.focus({ preventScroll: true });
  });
  const rustle = useEffectEvent(() => moment('passport-open'));

  useLayoutEffect(() => {
    if (phase !== 'opening') return;
    const run = play();
    arrive();
    // Kâğıt sesi kapağın dönüşüyle başlar.
    const sound = setTimeout(rustle, run.at(-1)!.effect!.getTiming().delay ?? 0);
    void Promise.all(run.map(({ finished }) => finished)).then(
      () => setPhase('open'),
      () => {},
    );
    // Dokunuş hareketi keser: pasaport hemen açık durur.
    const life = new AbortController();
    for (const name of ['pointerdown', 'keydown']) window.addEventListener(name, () => run.forEach((part) => part.finish()), { capture: true, signal: life.signal });
    return () => {
      life.abort();
      clearTimeout(sound);
      run.forEach((part) => part.cancel());
    };
  }, [phase]);

  const isTurning = phase === 'opening' && !reduced;
  return (
    <div ref={root} className="on-pasaport" data-phase={phase}>
      {phase !== 'open' && (
        <div ref={old} className="on-pasaport__once" inert={phase === 'opening'}>
          {before}
        </div>
      )}
      {phase !== 'closed' && (
        <div ref={book} className="on-pasaport__kitap" data-turning={isTurning || undefined}>
          {isTurning && (
            <span className="on-pasaport__arka ds-scope" data-theme="light" aria-hidden="true">
              <span className="on-pasaport__yaprak" />
            </span>
          )}
          <div className="on-pasaport__sayfa">{children}</div>
          {isTurning && (
            <div ref={cover} className="on-pasaport__kapak ds-scope" data-theme="light" aria-hidden="true">
              <span ref={shade} className="on-pasaport__golge" />
              <span className="on-pasaport__sirt" />
              <span ref={crest} className="on-pasaport__arma">
                <Emblem />
              </span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
