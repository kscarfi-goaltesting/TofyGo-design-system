import { useEffect, useEffectEvent, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { emblemShape, segmentTransform } from '@ds/brand';
import { windowSegments } from '@ds/core';
import { useMoment, useReducedMotion, type CityName, type SurfaceEmblem } from '@ds/ui';

/** `--ds-motion-…` belirtecinin süresi ve eğrisi. */
const token = (name: string): { duration: number; easing: string } => {
  const value = getComputedStyle(document.querySelector('.ds-root')!).getPropertyValue(`--ds-motion-${name}`);
  const [, time = '0', unit = 's', easing = 'ease'] = /([\d.]+)(m?s)\s+(cubic-bezier\([^)]*\))/.exec(value) ?? [];
  return { duration: Number(time) * (unit === 's' ? 1000 : 1), easing };
};

/** Kendi ortasından büyüyen biçim ekranı kaç katında kaplar? Biçim markadan, ekranın boyu cihazdan gelir: sayı yazılmaz, ekranın kenarı boyunca denenir. */
function reach(heart: SVGGeometryElement, middle: DOMPoint): number {
  const back = heart.getScreenCTM()!.inverse();
  const [wide, tall] = [window.innerWidth, window.innerHeight];
  const edge = Array.from({ length: 13 }, (_, step) => step / 12).flatMap((part) => [
    [wide * part, 0],
    [wide * part, tall],
    [0, tall * part],
    [wide, tall * part],
  ]);
  const points = edge.map(([x, y]) => new DOMPoint(x, y).matrixTransform(back));
  const covers = (size: number) => points.every(({ x, y }) => heart.isPointInFill(new DOMPoint(middle.x + (x - middle.x) / size, middle.y + (y - middle.y) / size)));
  // İkiye bölerek aranır: sekiz denemede yanılma payı onda birdir.
  let [small, large] = [1, 24];
  for (let step = 0; step < 8; step++) {
    const half = (small + large) / 2;
    if (covers(half)) large = half;
    else small = half;
  }
  return large;
}

export interface NightFallProps {
  /** Gün bitti mi? */
  isNight: boolean;
  day: ReactNode;
  night: ReactNode;
  /** Günün dev izi hangi köşede? Perde odur. */
  emblem: SurfaceEmblem;
  /** İzin parmakları şehir penceresiyse şehrin adı. Pencereler önce kararır. */
  city?: CityName | undefined;
}

/** `falling` iz büyüyor, `covered` ekran gecenin rengi ve içerik beliriyor, `night` gün kalktı. */
type Phase = 'day' | 'falling' | 'covered' | 'night';

/**
 * Günün ekranındaki dev iz gecenin rengine döner, büyür ve ekranı kaplar. Gece ekranı onun altından çıkar.
 * Amblemi olmayan markada ve azaltılmış harekette yalnızca 150 ms'lik belirme vardır.
 */
export function NightFall({ isNight, day, night, emblem, city }: NightFallProps) {
  const moment = useMoment();
  const reduced = useReducedMotion();
  const [phase, setPhase] = useState<Phase>(isNight ? 'night' : 'day');
  if (isNight && phase === 'day') setPhase('falling');
  const next = useRef<HTMLDivElement>(null);
  const old = useRef<HTMLDivElement>(null);
  const curtain = useRef<HTMLDivElement>(null);
  const print = useRef<HTMLDivElement>(null);

  /** İz büyür. Dönen sayı, ekranın bütünüyle örtüldüğü andır. */
  const grow = useEffectEvent((): { run: Animation[]; covered: number } => {
    // Gece ekranı başından görünür. Günün ekranı kaydırılmışsa olduğu yerde kalır: önce yeri ölçülür, sonra boyu ekrana iner.
    old.current!.style.translate = `0 ${old.current!.getBoundingClientRect().top}px`;
    old.current!.parentElement!.style.blockSize = '100dvh';
    document.documentElement.scrollTo({ top: 0, behavior: 'instant' });
    if (!print.current) return { run: [], covered: 0 };
    // Büyümenin ortası amblemin tabanıdır. Tabanı olmayan amblemde ilk parçadır.
    const heart = print.current.querySelector<SVGGeometryElement>('path, ellipse')!;
    const { x, y, width, height } = heart.getBBox();
    const middle = new DOMPoint(x + width / 2, y + height / 2);
    const box = print.current.getBoundingClientRect();
    const at = middle.matrixTransform(heart.getScreenCTM()!);
    print.current.style.transformOrigin = `${at.x - box.x}px ${at.y - box.y}px`;
    const spread = token('flip');
    // Renk günün izinden ayrılmadan büyüme başlamaz: 60 ms.
    const delay = 60;
    return {
      run: [
        // Duran iz gecenin rengine döner ve öyle kalır, eşi onun içinden büyür: arkada açık renkli bir parmak kalmaz.
        curtain.current!.animate({ opacity: [0, 1] }, { ...token('state'), fill: 'backwards' }),
        // Yüzde 15 pay: iz ekranı eğrinin yavaşlayan ucunda değil, ortasını geçince kaplar.
        print.current.animate({ transform: ['scale(1)', `scale(${reach(heart, middle) * 1.15})`] }, { ...spread, delay, fill: 'forwards' }),
      ],
      // `flow` sürenin yüzde 60'ında yolun yüzde 87'sindedir. Payla birlikte bu, her ekran boyunda tam örtmeye yeter.
      covered: delay + spread.duration * 0.6,
    };
  });
  const arrive = useEffectEvent(() => {
    moment('screen-change');
    const goal = next.current!.querySelector<HTMLElement>('h1');
    goal?.setAttribute('tabindex', '-1');
    goal?.focus({ preventScroll: true });
  });

  const isLeaving = phase === 'falling' || phase === 'covered';
  useLayoutEffect(() => {
    if (!isLeaving) return;
    const { run, covered } = grow();
    arrive();
    const cover = setTimeout(() => setPhase('covered'), covered);
    // Dokunuş hareketi keser: gece hemen gelir. O dokunuş altından çıkan butona basmaz.
    const life = new AbortController();
    for (const name of ['pointerdown', 'keydown']) window.addEventListener(name, () => setPhase('night'), { capture: true, signal: life.signal });
    return () => {
      clearTimeout(cover);
      life.abort();
      run.forEach((part) => part.cancel());
    };
  }, [isLeaving]);
  // Perde inince arkasındaki gece belirir: Tofy, sözü ve butonu birlikte.
  useEffect(() => {
    if (phase !== 'covered') return;
    const lift = old.current!.animate({ opacity: [1, 0] }, { ...token('fade'), fill: 'forwards' });
    void lift.finished.then(
      () => setPhase('night'),
      () => {},
    );
    return () => lift.cancel();
  }, [phase]);

  return (
    <div className="on-gece" data-phase={phase}>
      {phase !== 'day' && (
        <div ref={next} className="on-gece__gece">
          {night}
        </div>
      )}
      {phase !== 'night' && (
        <div className="on-gece__gun" inert={isLeaving}>
          <div ref={old} className="on-gece__ekran">
            {day}
            {isLeaving && emblemShape.own && !reduced && (
              <div ref={curtain} className="ds-surface__emblem on-gece__perde" data-corner={emblem} aria-hidden="true">
                <Print city={city} />
                <div ref={print} className="on-gece__iz">
                  <Print city={city} />
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

/** Günün izinin eşi, tek renk: aynı köşe, aynı boy, aynı yatış. Pencereli izde parmaklar çerçeve kadardır, camların hepsini örter. */
function Print({ city }: { city: CityName | undefined }) {
  const segments = city ? windowSegments(city).map(({ frame }) => frame) : emblemShape.segments;
  return (
    <svg className={city ? 'ds-emblem ds-emblem-window' : 'ds-emblem'} viewBox={emblemShape.viewBox}>
      {emblemShape.base && <path d={emblemShape.base} />}
      {segments.map((shape, index) => (
        <g key={index} transform={segmentTransform(shape)}>
          {shape.d ? <path d={shape.d} /> : <ellipse cx={shape.cx} cy={shape.cy} rx={shape.rx} ry={shape.ry} />}
        </g>
      ))}
    </svg>
  );
}
