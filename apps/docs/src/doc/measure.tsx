import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { brand } from '@ds/brand';
import type { ControlShape } from '@ds/core';
import { SegmentedControl } from '@ds/react';
import type { ComponentDoc } from '../doc.ts';
import { filled, inkOf, settled, shownOf } from './anatomy.tsx';
import { defaultOf, type TypeApi } from './data.ts';
import { shapeNames } from './shape.tsx';
import { kindNames, readMeasures, rootOf, unmeasurable, type Measure } from './measure-read.ts';
import { placeLabels, type Tag, type Way } from './place-labels.ts';
import { placeNumbers, radius as dot, ring, type Box, type Point, type Spot } from './place.ts';
import { useDocGlobals } from './scope.tsx';
import { onSight } from './still.ts';
import { Live, type LiveStory } from './story.tsx';
import { TokenLink } from './tables.tsx';
import { useTokenTable } from './token-table.ts';
import './measure.css';

/** Bundan dar sahnede etiket çizime sığmaz: çizimde numara, altında liste durur. */
const roomy = 720;
/** Küçük bileşen büyütülür ki payları seçilsin. Uzun bileşen büyütülmez. */
const wanted = 440;
const tallest = 300;
const largest = 2.5;
/** Kabını dolduran bileşenin çizildiği en geniş hâl. */
const widest = 460;
/** Ölçü çizgisinin bileşene uzaklığı ve uçlarındaki çentik. */
const off = 14;
const notch = 6;
/** Dar sahnenin kenar payından numaralara açılan yer: bu kadar taşan dokunma alanı bileşeni daraltmaz. */
const spare = 4;

interface Drawing {
  measures: Measure[];
  ink: Box[];
  width: number;
  height: number;
  /** Bileşenin ve işaretlerinin kapladığı yer. Kökünden taşan parça (karttan yükselen Tofy, eksi paylı satır) da içindedir: çizgiler ve etiketler bunun dışında durur. */
  outer: Box;
  room: number;
  narrow: boolean;
}

interface Mark {
  /** Etiketin çizgisinin değebileceği yerler. */
  targets: Box[];
  sides: Way[];
  /** Çizilen çizgi. Yazıda çizgi, etiketin geldiği yandadır. */
  path?: (way: Way) => string;
  strips?: Box[];
  frame?: 'plain' | 'dashed';
}

/** Ölçünün çizildiği yer. Kökün kenarındaki kutunun boyu dışarıda, içerideki kutununki kendi kenarında çizilir. */
function markOf({ kind, areas, radius = 0 }: Measure, { width: own, outer }: Drawing): Mark {
  const [area] = areas as [Box, ...Box[]];
  const { x, y, width, height } = area;
  const [right, bottom] = [x + width, y + height];
  if (kind === 'height') {
    const at = x <= 2 || right < own - 2 ? outer.x - off : outer.x + outer.width + off;
    return { targets: [{ x: at, y, width: 0, height }], sides: at < 0 ? ['up', 'down', 'left'] : ['up', 'down', 'right'], path: () => `M${at} ${y}V${bottom}M${at - notch} ${y}h${notch * 2}M${at - notch} ${bottom}h${notch * 2}` };
  }
  if (kind === 'width') {
    const at = outer.y + outer.height + off;
    return { targets: [{ x, y: at, width, height: 0 }], sides: ['down'], path: () => `M${x} ${at}H${right}M${x} ${at - notch}v${notch * 2}M${right} ${at - notch}v${notch * 2}` };
  }
  if (kind === 'radius') {
    const mid = radius * (1 - Math.SQRT1_2);
    return { targets: [{ x: right - mid, y: y + mid, width: 0, height: 0 }], sides: ['up', 'right'], path: () => `M${right - radius} ${y}A${radius} ${radius} 0 0 1 ${right} ${y + radius}` };
  }
  if (kind === 'type') return { targets: [area], sides: ['down', 'up', 'left', 'right'], path: (way) => ({ up: `M${x} ${y}H${right}`, down: `M${x} ${bottom}H${right}`, left: `M${x} ${y}V${bottom}`, right: `M${right} ${y}V${bottom}` })[way] };
  if (kind === 'icon' || kind === 'box') return { targets: [area], sides: ['up', 'down', 'left', 'right'], frame: 'plain' };
  if (kind === 'touch') return { targets: [area], sides: ['up', 'down', 'right', 'left'], frame: 'dashed' };
  return { targets: areas, sides: kind === 'padding-block' ? ['left', 'right', 'down', 'up'] : ['up', 'down', 'left', 'right'], strips: areas };
}
const wayOf = { top: 'up', bottom: 'down', left: 'left', right: 'right' } as const;

/** Ölçü ve boşluk çizimi. Bileşen gerçekten çizilir, tarayıcıda ölçülür; yanındaki token adı bileşenin stilinden okunur. */
export function MeasureDrawing({ phone, ...drawn }: DrawingProps & { /** Yalnızca native'de bulunan bileşen: sayfada çizilemez. */ phone?: boolean }) {
  const why = phone ? 'Yalnızca telefonda çizilir. Ölçüleri sayfanın sonundaki token listesindedir.' : unmeasurable[drawn.name];
  return why ? <p className="doc-measure__why">{why}</p> : <Drawn {...drawn} />;
}

const nothing: Box = { x: 0, y: 0, width: 0, height: 0 };
/** Kutuların hepsini saran kutu. */
function outerOf(boxes: Box[]): Box {
  const [x, y] = [Math.min(...boxes.map((box) => box.x)), Math.min(...boxes.map((box) => box.y))];
  return { x, y, width: Math.max(...boxes.map((box) => box.x + box.width)) - x, height: Math.max(...boxes.map((box) => box.y + box.height)) - y };
}

/** Çizimdeki işaretlerin yeri, karşılaştırmak için. */
const placesOf = ({ outer, measures }: Drawing) => JSON.stringify([outer, measures.map(({ areas }) => areas)], (_, value: unknown) => (typeof value === 'number' ? Math.round(value) : value));

/** Dar sahnede numaraların yeri. Numara çizimin üstüne de çıkabilir: orada yer sınırı yoktur, sahne ona göre açılır. */
function numbersOf(drawing: Drawing): (Spot | null)[] {
  const shift = { x: drawing.room + spare, y: 1000 };
  const at = ({ x, y, width, height }: Box) => ({ x: x + shift.x, y: y + shift.y, width, height });
  const back = ({ x, y }: Point) => ({ x: x - shift.x, y: y - shift.y });
  const avoid = drawing.ink.map(at);
  const parts = drawing.measures.map((measure) => at(markOf(measure, drawing).targets[0]!)).map((target) => ({ box: target, target, avoid }));
  const stage = { width: drawing.width + shift.x * 2, height: Number.POSITIVE_INFINITY };
  return placeNumbers(parts, at(drawing.outer), stage).map((spot) => spot && { ...spot, at: back(spot.at), to: back(spot.to) });
}

interface DrawingProps { name: string; id: string; doc: ComponentDoc['anatomy']; story: LiveStory; audience: 'child' | 'adult'; part: TypeApi; shapes: boolean }

function Drawn({ name, id, doc, story, audience, part, shapes }: DrawingProps) {
  const table = useTokenTable();
  const globals = useDocGlobals();
  const kit = story.audience ?? audience;
  const sizeProp = story.fixed ? undefined : part.props.find((prop) => prop.name === 'size' && (prop.values?.length ?? 0) > 1);
  const sizes = sizeProp?.values?.map((value) => value.replace(/^'|'$/g, '')) ?? [];
  const usual = (sizeProp && (story.args.size as string | undefined)) ?? defaultOf(sizeProp ?? ({ default: '' } as never), kit)?.replace(/^'|'$/g, '') ?? '';
  const [pickedSize, setSize] = useState<string>();
  const size = pickedSize ?? (sizes.includes(usual) ? usual : '');
  const [shape, setShape] = useState<ControlShape>(brand.shape);
  const shaped = shapes && !story.fixed;

  const drawingId = useId();
  const stage = useRef<HTMLDivElement>(null);
  const live = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const [drawing, setDrawing] = useState<Drawing>();
  const [labels, setLabels] = useState<(Tag | null)[]>([]);
  const [active, setActive] = useState<number | null>(null);

  useEffect(() => {
    const box = stage.current!;
    const frame = live.current!;
    let width = 0;
    /** Bileşenin kökünden yana taşan pay. Dar sahnede numaraların yerinden yer; bileşen o kadar daralır. */
    let hang = 0;
    const look = (): Drawing => {
      const style = getComputedStyle(box);
      const room = box.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
      if (box.clientWidth !== width) [width, hang] = [box.clientWidth, 0];
      const narrow = box.clientWidth < roomy;
      const side = narrow ? ring + dot : off + notch;
      box.dataset.measuring = '';
      const lay = (): Drawing => {
        frame.style.inlineSize = `${doc.width && !narrow ? doc.width : Math.min(widest, room - (side + hang) * 2)}px`;
        frame.style.transform = '';
        frame.dataset.open = '';
        const root = rootOf(frame, id, doc.parts.map(({ selector }) => selector));
        const natural = root?.getBoundingClientRect();
        delete frame.dataset.open;
        if (!root || !natural?.width || !natural.height) return { measures: [], ink: [], width: 0, height: 0, outer: nothing, room: 0, narrow };
        const fit = (room - (side + hang) * 2) / natural.width;
        const scale = Math.min(fit, largest, Math.max(1, Math.min(wanted / natural.width, tallest / natural.height)));
        // Yan yana duran örneklerden yalnızca ölçülen görünür.
        for (const other of frame.querySelectorAll('[data-doc-measured]')) other.removeAttribute('data-doc-measured');
        root.dataset.docMeasured = '';
        const corner = frame.getBoundingClientRect();
        frame.style.transform = `scale(${scale}) translate(${corner.x - natural.x}px, ${corner.y - natural.y}px)`;
        const measures = readMeasures(root, name, table, scale);
        const { x, y, width: wide, height: high } = root.getBoundingClientRect();
        const seen = (parts: { element: Element; box: DOMRect }[]) =>
          parts
            .map(({ element, box: own }) => shownOf(element, root, own))
            .filter((own) => own.width > 1 && own.height > 1)
            .map((own) => ({ x: own.x - x, y: own.y - y, width: own.width, height: own.height }));
        const ink = seen(inkOf(root));
        // Yazısı ve çizimi olmayan dolu parça (çalan düğmenin halkası) da bileşendendir.
        const solid = seen([...root.querySelectorAll('*:not(svg *)')].filter((element) => filled(element) && element.checkVisibility({ opacityProperty: true, visibilityProperty: true })).map((element) => ({ element, box: element.getBoundingClientRect() })));
        return { measures, ink, width: wide, height: high, outer: outerOf([{ x: 0, y: 0, width: wide, height: high }, ...ink, ...solid, ...measures.flatMap(({ areas }) => areas)]), room: (room - wide) / 2, narrow };
      };
      const drawn = lay();
      delete box.dataset.measuring;
      setDrawing(drawn);
      return drawn;
    };
    let [busy, again, gone] = [false, false, false];
    /** Kabına bakıp biçim değiştiren bileşen yeni enine birkaç karede oturur: iki ölçüm aynı çıkana kadar yeniden ölçülür. */
    const seek = async () => {
      again = true;
      if (busy) return;
      busy = true;
      while (again && !gone) {
        again = false;
        for (let turn = 0, last = look(); turn < 8; turn++) {
          await settled(frame);
          if (gone) return;
          const now = look();
          if (placesOf(now) === placesOf(last)) {
            const out = now.narrow ? Math.min(box.clientWidth / 8, Math.max(-now.outer.x, now.outer.x + now.outer.width - now.width) - spare) : 0;
            // Daralan bileşen geri açılmaz, yoksa iki biçim arasında gidip gelir.
            if (out <= hang + 1) break;
            hang = out;
          }
          last = now;
        }
      }
      busy = false;
    };
    let late: number[] = [];
    /** Belirme hareketi, çizimler, sonradan inen parçalar ve yeni enine geç oturan bileşen için bir kez daha ölçülür. */
    const seekLater = () => {
      for (const timer of late) window.clearTimeout(timer);
      late = [400, 1500].map((wait) => window.setTimeout(seek, wait));
    };
    void seek();
    seekLater();
    const observer = new ResizeObserver(() => {
      if (box.clientWidth === width) return;
      // Süren aramanın sıradaki bakışına kadar eski enin işaretleri kalmasın.
      if (busy) look();
      void seek();
      seekLater();
    });
    observer.observe(box);
    void document.fonts.ready.then(seek);
    const unseen = onSight(box, seek);
    frame.addEventListener('load', seek, true);
    return () => {
      gone = true;
      observer.disconnect();
      unseen();
      frame.removeEventListener('load', seek, true);
      for (const timer of late) window.clearTimeout(timer);
    };
  }, [name, id, doc, table, size, shape, globals]);

  // Etiketler önce görünmeden çizilir: boyları bilinince yerlerini alır.
  useLayoutEffect(() => {
    if (!drawing || drawing.narrow) return;
    const boxes = [...(list.current?.children ?? [])].map((item) => ({ width: (item as HTMLElement).offsetWidth, height: (item as HTMLElement).offsetHeight }));
    const marks = drawing.measures.map((measure) => markOf(measure, drawing));
    setLabels(placeLabels(marks.map(({ targets, sides }, index) => ({ targets, sides, size: boxes[index] ?? { width: 0, height: 0 } })), drawing.outer, drawing.ink, { left: -drawing.room, right: drawing.width + drawing.room }));
  }, [drawing]);

  const measures = drawing?.measures ?? [];
  const narrow = drawing?.narrow ?? false;
  const numbers = useMemo(() => (drawing?.narrow ? numbersOf(drawing) : []), [drawing]);
  const tags: (Tag | Spot | null)[] = narrow ? numbers : labels;
  const reach = (side: 'top' | 'bottom') => {
    const edges = tags.map((tag) => (!tag ? 0 : 'box' in tag && 'line' in tag ? (side === 'top' ? -tag.box.y : tag.box.y + tag.box.height - (drawing?.height ?? 0)) : side === 'top' ? dot - tag.at.y : tag.at.y + dot - (drawing?.height ?? 0)));
    const { y, height } = drawing?.outer ?? nothing;
    return Math.max(side === 'top' ? -y : y + height - (drawing?.height ?? 0), ...edges) + 24;
  };
  const item = (measure: Measure, index: number, children: ReactNode, style?: CSSProperties, flag?: string) => (
    <li key={`${measure.kind} ${measure.token.id}`} className={narrow ? 'doc-measure__item' : 'doc-measure__tag'} data-flag={flag} data-quiet={(active !== null && active !== index) || undefined} style={style} onPointerEnter={() => setActive(index)} onPointerLeave={() => setActive(null)} onFocus={() => setActive(index)} onBlur={() => setActive(null)}>
      {children}
      <span className="doc-measure__kind">{kindNames[measure.kind]}</span>
      <span className="doc-measure__value">
        <strong>{measure.text}</strong> <TokenLink id={measure.token.id}>{measure.name}</TokenLink>
      </span>
    </li>
  );
  return (
    <div className="doc-measure">
      <div className="doc-measure__stage" ref={stage} data-empty={drawing && !measures.length ? '' : undefined}>
        {(sizes.length > 0 || shaped) && (
          <div className="doc-measure__bar">
            {sizes.length > 0 && <SegmentedControl label="Boy" hideLabel size="sm" value={size} onChange={setSize} options={sizes.map((value) => ({ value, label: value }))} />}
            {shaped && <SegmentedControl label="Biçim" hideLabel size="sm" value={shape} onChange={(next) => setShape(next as ControlShape)} options={(['rounded', 'pill'] as const).map((value) => ({ value, label: shapeNames[value] }))} />}
          </div>
        )}
        <div className="doc-measure__body" style={{ inlineSize: drawing?.width, blockSize: drawing?.height, marginBlock: `${reach('top')}px ${reach('bottom')}px` }}>
          <div className="doc-measure__live" ref={live} inert>
            <Live bare bleed audience={kit}>
              <story.View {...doc.args} {...(size && { size })} {...(shaped && { shape })} />
            </Live>
          </div>
          <svg className="doc-measure__drawing" aria-hidden="true">
            {drawing &&
              measures.map((measure, index) => {
                const mark = markOf(measure, drawing);
                const tag = tags[index];
                const line = tag && ('line' in tag ? tag.line : ([tag.at, tag.to] as const));
                const way = !tag ? 'down' : 'line' in tag ? tag.way : wayOf[tag.side];
                const clip = `${drawingId}-${index}`;
                const { within } = measure;
                return (
                  <g key={`${measure.kind} ${measure.token.id}`} data-quiet={(active !== null && active !== index) || undefined}>
                    {mark.strips && within && (
                      <clipPath id={clip}>
                        <rect x={within.x} y={within.y} width={within.width} height={within.height} rx={within.radius} />
                      </clipPath>
                    )}
                    {mark.strips && (
                      <g clipPath={within && `url(#${clip})`}>
                        {mark.strips.map((area, at) => <rect key={at} className="doc-measure__strip" x={area.x} y={area.y} width={area.width} height={area.height} />)}
                      </g>
                    )}
                    {mark.frame && measure.areas.map((area, at) => <rect key={at} className="doc-measure__frame" data-dashed={mark.frame === 'dashed' || undefined} x={area.x} y={area.y} width={area.width} height={area.height} rx={6} />)}
                    {(['halo', 'line'] as const).map((layer) => (
                      <g key={layer} className={`doc-measure__${layer}`}>
                        {mark.path && <path d={mark.path(way)} />}
                        {line && <path d={`M${line[0].x} ${line[0].y}L${line[1].x} ${line[1].y}`} />}
                      </g>
                    ))}
                  </g>
                );
              })}
          </svg>
          {narrow &&
            tags.map((spot, index) => spot && 'at' in spot && (
              <span key={index} className="doc-anatomy__number doc-measure__number" aria-hidden="true" style={{ left: spot.at.x, top: spot.at.y }}>
                {index + 1}
              </span>
            ))}
          {!narrow && measures.length > 0 && (
            <ul className="doc-measure__tags" ref={list}>
              {measures.map((measure, index) => {
                const tag = tags[index];
                return item(measure, index, null, tag && 'line' in tag ? { left: tag.box.x, top: tag.box.y } : { visibility: 'hidden' }, tag && 'line' in tag ? (tag.way === 'left' ? 'end' : tag.way === 'right' ? 'start' : tag.flag) : undefined);
              })}
            </ul>
          )}
        </div>
      </div>
      {narrow && measures.length > 0 && (
        <ul className="doc-measure__list">
          {measures.map((measure, index) =>
            item(
              measure,
              index,
              <span className="doc-anatomy__number" aria-hidden="true">
                {index + 1}
              </span>,
            ),
          )}
        </ul>
      )}
    </div>
  );
}
