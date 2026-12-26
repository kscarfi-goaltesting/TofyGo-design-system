import { useEffect, useEffectEvent, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { emblemShape, segmentTransform } from '@ds/brand';
import { AppOpening, useReducedMotion } from '@ds/ui';
import { Default } from '@ekranlar/Welcome/Welcome.stories.tsx';
import { useOyna } from '../ortak/oyna.ts';
import './acilis.css';

/** `--ds-motion-…` belirtecinin süresi ve eğrisi. */
const token = (name: string): { duration: number; easing: string } => {
  const value = getComputedStyle(document.querySelector('.ds-root')!).getPropertyValue(`--ds-motion-${name}`);
  const [, time = '0', unit = 's', easing = 'ease'] = /([\d.]+)(m?s)\s+(cubic-bezier\([^)]*\))/.exec(value) ?? [];
  return { duration: Number(time) * (unit === 's' ? 1000 : 1), easing };
};

/** Kendi ortasından büyüyen biçim ekranı kaç katında kaplar? Biçim markadan gelir, ekranın boyu değişir: sayı yazılmaz, kenar boyunca denenir. */
function reach(heart: SVGGeometryElement, { left, top, width, height }: DOMRect): number {
  const { x, y, width: w, height: h } = heart.getBBox();
  const back = heart.getScreenCTM()!.inverse();
  const edge = Array.from({ length: 13 }, (_, step) => step / 12).flatMap((part) => [
    [left + width * part, top],
    [left + width * part, top + height],
    [left, top + height * part],
    [left + width, top + height * part],
  ]);
  const points = edge.map(([px, py]) => new DOMPoint(px, py).matrixTransform(back));
  const [mx, my] = [x + w / 2, y + h / 2];
  let size = 1;
  while (size < 20 && !points.every((point) => heart.isPointInFill(new DOMPoint(mx + (point.x - mx) / size, my + (point.y - my) / size)))) size += 0.1;
  return size;
}

/** `leaving` iz büyüyor, `covered` ekran tek renk ve ilk ekran altında kuruldu, `done` açılış kalktı. */
type Phase = 'opening' | 'leaving' | 'covered' | 'done';

/**
 * Açılışın çıkışı. Logo söner, dev iz ilk ekranın zemin rengine döner ve büyüyüp o zemin olur. İlk ekranın içeriği üstünde belirir.
 * Amblemi olmayan markada ve azaltılmış harekette yalnızca belirme vardır.
 */
function OpeningDoor({ ground, children }: { ground: 'welcome'; children: ReactNode }) {
  const reduced = useReducedMotion();
  const [phase, setPhase] = useState<Phase>('opening');
  const layer = useRef<HTMLDivElement>(null);
  const print = useRef<HTMLSpanElement>(null);

  /** İz büyür. Dönen sayı, ekranın bütünüyle örtüldüğü andır. */
  const grow = useEffectEvent((): { run: Animation[]; covered: number } => {
    if (reduced || !print.current) return { run: [], covered: 0 };
    const shape = print.current.querySelector('svg')!;
    // Büyümenin ortası amblemin tabanıdır. Tabanı olmayan amblemde ilk parçadır.
    const heart = shape.querySelector<SVGGeometryElement>('path, ellipse')!;
    const need = reach(heart, layer.current!.getBoundingClientRect());
    const { x, y, width, height } = heart.getBBox();
    const [left = 0, top = 0, wide = 1, tall = 1] = emblemShape.viewBox.split(' ').map(Number);
    shape.style.transformOrigin = `${((x + width / 2 - left) / wide) * 100}% ${((y + height / 2 - top) / tall) * 100}%`;
    const [fade, spread] = [token('fade'), token('flip')];
    // Renk zeminden ayrışmadan büyüme başlamaz: 60 ms.
    const delay = 60;
    return {
      run: [
        // Logo ve eski iz birlikte söner: yeni iz büyürken altında ikinci bir iz gölge gibi kalmaz.
        layer.current!.querySelector('.ds-app-opening__stage')!.animate({ opacity: [1, 0] }, { ...fade, fill: 'forwards' }),
        print.current.animate({ opacity: [0, 1] }, { ...fade, fill: 'forwards' }),
        // Yüzde 15 pay: iz ekranı eğrinin yavaşlayan ucunda değil, ortasını geçince kaplar.
        shape.animate({ transform: ['scale(1)', `scale(${need * 1.15})`] }, { ...spread, delay, fill: 'forwards' }),
      ],
      // `flow` sürenin yüzde 60'ında yolun yüzde 87'sindedir. Payla birlikte bu, her ekran boyunda tam örtmeye yeter.
      covered: delay + spread.duration * 0.6,
    };
  });
  const isLeaving = phase === 'leaving' || phase === 'covered';
  useEffect(() => {
    if (!isLeaving) return;
    const { run, covered } = grow();
    const cover = setTimeout(() => setPhase('covered'), covered);
    // Dokunuş hareketi keser: ilk ekran hemen gelir.
    const life = new AbortController();
    for (const name of ['pointerdown', 'keydown']) window.addEventListener(name, () => setPhase('done'), { capture: true, signal: life.signal });
    return () => {
      clearTimeout(cover);
      life.abort();
      run.forEach((part) => part.cancel());
    };
  }, [isLeaving]);
  // İlk ekran örtünün altında kurulur, örtü ondan sonra kalkar. Telefon yavaşsa zemin bekler, boş ekran görünmez.
  useEffect(() => {
    if (phase !== 'covered') return;
    const lift = layer.current!.animate({ opacity: [1, 0] }, { ...token('fade'), fill: 'forwards' });
    void lift.finished.then(
      () => setPhase('done'),
      () => {},
    );
    return () => lift.cancel();
  }, [phase]);

  return (
    <div className="on-acilis" data-phase={phase} style={{ '--_zemin': `var(--ds-tone-${ground}-surface)` } as CSSProperties}>
      {(phase === 'covered' || phase === 'done') && <div className="on-acilis__ilk">{children}</div>}
      {phase !== 'done' && (
        <div ref={layer} className="on-acilis__ust">
          <AppOpening onFinish={() => setPhase('leaving')} />
          {emblemShape.own && !reduced && (
            <span ref={print} className="on-acilis__iz" aria-hidden="true">
              <svg viewBox={emblemShape.viewBox}>
                {emblemShape.base && <path d={emblemShape.base} />}
                {emblemShape.segments.map((shape, index) => (
                  <g key={index} transform={segmentTransform(shape)}>
                    {shape.d ? <path d={shape.d} /> : <ellipse cx={shape.cx} cy={shape.cy} rx={shape.rx} ry={shape.ry} />}
                  </g>
                ))}
              </svg>
            </span>
          )}
        </div>
      )}
    </div>
  );
}

const first = () => Default.render!({ onDone: () => {} }, {} as never);

/** Bugün: `AppOpening`in belgesindeki kurulum. Açılış biter, ilk ekran tek karede gelir. */
function Bugun() {
  const [open, setOpen] = useState(false);
  return open ? <>{first()}</> : <AppOpening onFinish={() => setOpen(true)} />;
}

export function Once() {
  const [tur, setTur] = useState(0);
  useOyna(() => setTur(tur + 1));
  return <Bugun key={tur} />;
}

export function Sonra() {
  const [tur, setTur] = useState(0);
  useOyna(() => setTur(tur + 1));
  return (
    <OpeningDoor key={tur} ground="welcome">
      {first()}
    </OpeningDoor>
  );
}
