import { useEffect, useId, useRef, useState, type ReactNode, type RefObject } from 'react';
import { controlShapes, type ControlShape } from '@ds/core';
import { shownOf } from './anatomy.tsx';
import type { TypeApi } from './data.ts';
import { isAdultOnly, looksOf, type Look } from './looks.ts';
import { ShapeRule, shapeNames } from './shape.tsx';
import { defaultText, sizeText, type SizeTable } from './sizes.ts';
import { cellOf, StateView, statesOf } from './state-row.tsx';
import { stateNames, stateRows, type StateName, type StateRow } from './states.ts';
import { LiveView, type LiveStory } from './story.tsx';
import { Dotted } from './tables.tsx';
import './glance.css';

type Audience = 'child' | 'adult';
type Args = Record<string, unknown>;
interface Column { key: string; name: string; args: Args; state?: StateName; adult?: boolean; code?: boolean }

/** Kabını dolduran bileşenin bir hücrede düzgün durduğu en dar yer. */
const wide = 232;
/** Daha yüksek örnek her çeşit için her hâlde çizilmez: çeşitler bir sıra, hâller bir sıra olur. */
const tall = 128;
/** Bundan yüksek örnek tabloya girmez, genel görünümde durur. */
const huge = 300;
/** Dar kartın eni. Bundan sonra pay ve hücre arası büyür: `glance.css` ile aynıdır. */
const narrow = 600;
const gapOf = (room: number) => (room < narrow - 32 ? 8 : 16);
/** Kod yazısında bir harfin eni. Ad kelimenin ortasından bölünmez, sütunu ona göre açılır. */
const letter = 9.2;
/** Kalın yardımcı yazıda bir harfin eni. */
const strong = 8.2;
const long = (names: string[]) => Math.ceil(Math.max(0, ...names.map((name) => name.length)) * letter);
/** Boy tablosunda satır adının sütunu. */
const sizeName = 96;
/** Bir ölçünün sütunu, başlığından ve token adının en uzun parçasından dar olmaz: ad yalnızca noktalarından bölünür, sondaki yıldız tek başına alt satıra inmez. */
const measureOf = ({ label, token }: SizeTable['columns'][number]) => Math.max(88, Math.ceil(label.length * strong), long(token.split(/(?<=\.)(?!\*)/)));
/** Satırda duran boy örneğinin en yüksek hâli. */
const sampled = 96;

/** `bleed`: bileşenin kutusundan yana taştığı pay. Satırın yazısı sayfayla hizalansın diye zemini dışarı açılır (ListItem, Checkbox); yan yana hücrelerde komşusuna biner. */
interface Natural { width: number; height: number; still: boolean; bleed: number }

interface View { args: Args; audience: Audience }

/** İçindekinin bütünü görünsün diye parçaya eklenecek en: alanda yazı ya da örnek yazı kesilmez, sekme şeridi yana kaymaz. */
function shortOf(part: Element): number {
  const { fontWeight, fontSize, fontFamily, paddingLeft, paddingRight, overflowX } = getComputedStyle(part);
  if (!(part instanceof HTMLInputElement)) return /auto|scroll/.test(overflowX) ? part.scrollWidth - part.clientWidth : 0;
  if (!/^(text|email|search|password)$/.test(part.type)) return 0;
  const pen = document.createElement('canvas').getContext('2d')!;
  pen.font = `${fontWeight} ${fontSize} ${fontFamily}`;
  return Math.max(0, Math.ceil(pen.measureText(part.value || part.placeholder).width + parseFloat(paddingLeft) + parseFloat(paddingRight)) - part.clientWidth);
}

/** Sahnenin dışında, ölçülmek için duran kopyalar. Hücrelerin eni en genişinden gelir: bileşen ezilmez, kelimesi bölünmez. */
function Probe({ story, views, onSize }: { story: LiveStory; views: View[]; onSize: (size: Natural) => void }) {
  const box = useRef<HTMLDivElement>(null);
  const shown = views.map(({ args, audience }) => [audience, ...Object.keys(args)].join(' ')).join();
  useEffect(() => {
    const lives = [...box.current!.querySelectorAll<HTMLElement>('.doc-live')];
    const measure = () => {
      const sizes = lives.flatMap((live) => {
        // Kapsam kutusu bir şey çizmez ve kabını doldurur: ölçüye girerse küçük butonun hücresi açılır, hâller düğmenin arkasında kalır.
        const parts = [...live.querySelectorAll('*:not(.ds-scope)')].map((part) => shownOf(part, live)).filter(({ width }) => width > 3);
        if (!parts.length) return [];
        const [left, right] = [Math.min(...parts.map((part) => part.left)), Math.max(...parts.map((part) => part.right))];
        const [own, root] = [live, live.firstElementChild!].map((element) => element.getBoundingClientRect());
        const short = Math.max(...[...live.querySelectorAll('*')].map(shortOf));
        return [{ width: Math.ceil(right - left), height: Math.ceil(own!.height), bleed: Math.max(0, Math.ceil(own!.left - left), Math.ceil(root!.left - left)), needed: short && Math.ceil(own!.width) + short }];
      });
      if (!sizes.length) return;
      const most = (key: 'width' | 'height' | 'bleed' | 'needed') => Math.max(...sizes.map((size) => size[key]));
      onSize({ width: story.small ? most('width') : Math.max(wide + 2 * most('bleed'), most('needed')), height: most('height'), still: !box.current!.querySelector('.ds-character'), bleed: most('bleed') });
    };
    measure();
    const observer = new ResizeObserver(measure);
    for (const live of lives) for (const part of [live, ...live.children]) observer.observe(part);
    return () => observer.disconnect();
  }, [story, shown, onSize]);
  return (
    <div className="doc-glance__probe" data-small={story.small || undefined} ref={box} inert aria-hidden="true">
      {views.map((view, index) => (
        <LiveView key={index} story={story} {...view} />
      ))}
    </div>
  );
}

function useNatural(): [Natural | undefined, (size: Natural) => void] {
  const [size, setSize] = useState<Natural>();
  // Aynı ölçü yeniden çizdirmez.
  const [keep] = useState(() => (next: Natural) => setSize((now) => (now && now.width === next.width && now.height === next.height && now.still === next.still && now.bleed === next.bleed ? now : next)));
  return [size, keep];
}

function useRoom(box: RefObject<HTMLElement | null>): number {
  const [room, setRoom] = useState(0);
  useEffect(() => {
    // Bölümün iki yanındaki pay `glance.css` ile aynıdır.
    const observer = new ResizeObserver(([entry]) => setRoom(Math.floor(entry!.contentRect.width) - 2 * (entry!.contentRect.width < narrow ? 16 : 24)));
    observer.observe(box.current!);
    return () => observer.disconnect();
  }, [box]);
  return room;
}

/** Yan yana kaç hücre sığar, satırın adı yanında mı üstünde mi durur. Sığmayan sütunlar eşit sayılı bölümlere ayrılır. `label`: satır adının eni, adı yoksa 0. */
export function fit(count: number, cell: number, room: number, label: number): { across: number; beside: boolean } {
  const gap = gapOf(room);
  const holds = (space: number) => Math.max(0, Math.floor((space + gap) / (cell + gap)));
  const [beside, above] = [label ? holds(room - label - gap) : 0, holds(room)];
  // Adlar üste çıkınca bütün sütunlar yan yana sığıyorsa tablo bölünmez.
  const near = beside > 0 && (beside >= count || above < count) && (beside >= Math.min(count, 2) || beside >= above);
  const most = Math.max(1, near ? beside : above);
  return { across: Math.ceil(count / Math.ceil(count / most)), beside: near };
}

/** Satır adının eni. Tek satırlı tablonun adı yoktur. */
const labelOf = (lines: Look[], room: number) => (lines.length > 1 ? Math.max(room >= 720 ? 112 : 0, long(lines.map(({ name }) => name))) : 0);
/** Sütun başlığından dar olmaz: "Üzerinde" ortasından bölünmez. */
const headed = (columns: Column[], cell: number) => Math.max(cell, long(columns.filter(({ code }) => code).map(({ name }) => name)), Math.ceil(Math.max(0, ...columns.filter(({ code }) => !code).map(({ name }) => name.length)) * strong));

/** Dokunmatik ekranda fare yoktur; üzerinde hâli de çizilmez. */
const touch = window.matchMedia('(hover: none)').matches;

const Name = ({ text, code = true }: { text: string; code?: boolean | undefined }) => (code ? <code>{text}</code> : <>{text}</>);

/** Çeşitler satır, hâller sütun. Yer yetmezse sütunlar iki bölüme ayrılır. O da yetmezse hâl düğmeyle seçilir, duran hâl kıyas için yanında kalır. Geniş bileşenin (tablo, süzgeç) hâlleri geniş kartta alt alta dizilir. */
function Looks({ caption, lines, columns, cell, room, row, story, audience, quiet }: { caption: string; lines: (Look & { code?: boolean })[]; columns: Column[]; cell: number; room: number; row?: StateRow | undefined; story: LiveStory; audience: Audience; quiet: Args }) {
  const named = lines.length > 1;
  const label = labelOf(lines, room);
  const { across, beside } = fit(columns.length, headed(columns, cell), room, label);
  const count = Math.ceil(columns.length / across);
  const stacked = across === 1 && Boolean(row?.close) && room >= narrow - 32;
  const choose = columns[0]!.state !== undefined && !stacked && (across === 1 ? columns.length > 1 : named && count > 2);
  const paired = across > 1;
  const [chosen, setChosen] = useState<number>();
  // Yan yana iki hücre varken ilki zaten duran hâldir; hücrelerin eni ölçülünce tek hücreden ikiye geçilebilir.
  const picked = paired ? Math.max(1, chosen ?? 1) : (chosen ?? 0);
  const parts = choose ? [[...(paired ? [columns[0]!] : []), columns[picked]!]] : Array.from({ length: count }, (_, index) => columns.slice(index * across, (index + 1) * across));
  const box = useRef<HTMLTableElement>(null);
  const group = useId();
  // Basılmayan çeşidin (verilmiş cevap) her hâli aynıdır: bir kez çizilir, yanında nedeni yazar.
  const [still, setStill] = useState<ReadonlySet<string>>(new Set());
  const target = row?.target ?? '.ds-press';
  useEffect(() => {
    if (!row || !named) return;
    const fixed = [...box.current!.querySelectorAll<HTMLElement>('tbody:first-of-type > tr[data-line]')].filter((line) => {
      const part = [...line.querySelectorAll(target)].find((element) => element.getClientRects().length > 0);
      return line.querySelector('.doc-live')?.childElementCount && (!part || part.matches(':disabled, [aria-disabled="true"]'));
    });
    setStill(new Set(fixed.map((line) => line.dataset.line!)));
  }, [row, named, target]);
  return (
    <div className="doc-glance__part">
      {choose && (
        <fieldset className="doc-chips">
          <legend>Hâl</legend>
          {columns.map(
            ({ key, name }, index) =>
              !(paired && index === 0) && (
                <label key={key}>
                  <input type="radio" name={group} checked={picked === index} onChange={() => setChosen(index)} />
                  <span>{name}</span>
                </label>
              ),
          )}
        </fieldset>
      )}
      <table className="doc-glance__table" ref={box} data-beside={beside || undefined} data-named={named || undefined} data-stacked={stacked || undefined} style={{ '--_across': choose ? parts[0]!.length : across, '--_name': `${label}px` } as React.CSSProperties}>
        <caption className="ds-hidden">{caption}</caption>
        {parts.map((part, index) => (
          <tbody key={part[0]!.key}>
            {!(choose && !paired) && (
              <tr className="doc-glance__head">
                {named && <td />}
                {part.map(({ key, name, code }) => (
                  <th key={key} scope="col">
                    <Name text={name} code={code ?? false} />
                  </th>
                ))}
              </tr>
            )}
            {lines.map((line) => {
              const alone = still.has(line.name);
              if (alone && index > 0) return null;
              const shown = alone ? part.slice(0, 1) : part;
              return (
                <tr key={line.name} data-line={line.name}>
                  {named && (
                    <th scope="row">
                      <Name text={line.name} code={line.code} />
                      {line.adult && audience === 'child' && <span>yetişkin</span>}
                    </th>
                  )}
                  {shown.map((column) => (
                    <td key={column.key}>
                      <Sample story={story} args={{ ...quiet, ...line.args, ...column.args }} audience={line.adult || column.adult ? 'adult' : audience} state={column.state} row={row} />
                    </td>
                  ))}
                  {alone && part.length > 1 && (
                    <td colSpan={part.length - 1} className="doc-glance__still">
                      Basılmaz, hâli değişmez.
                    </td>
                  )}
                </tr>
              );
            })}
          </tbody>
        ))}
      </table>
    </div>
  );
}

function Sample({ story, args, audience, state, row }: { story: LiveStory; args: Args; audience: Audience; state?: StateName | undefined; row?: StateRow | undefined }) {
  const view = <LiveView story={story} args={args} audience={audience} />;
  return state && row ? (
    <StateView state={state} row={row}>
      {view}
    </StateView>
  ) : (
    <div className="doc-state" inert>
      {view}
    </div>
  );
}

/** Boylar satır; biçimin iki örneği ve token'dan okunan ölçüler sütun. Dar yerde ölçüler örneğin altına iner. */
function Sizes({ name, table, audiences, audience, story, cell, room, shapes, live, quiet }: { name: string; table: SizeTable; audiences: Audience[]; audience: Audience; story: LiveStory; cell: number; room: number; shapes: boolean; live: boolean; quiet: Args }) {
  const [picked, setPicked] = useState<ControlShape>('rounded');
  const group = useId();
  const all: (ControlShape | undefined)[] = !live ? [] : shapes ? [...controlShapes] : [undefined];
  const gap = gapOf(room);
  const measures = table.columns.map(measureOf);
  const flat = sizeName + all.length * (cell + gap) + measures.reduce((sum, width) => sum + width + gap, 0) <= room;
  const choose = !flat && all.length > 1 && 2 * cell + gap > room;
  const samples = choose ? [picked] : all;
  const beside = samples.length === 1 && sizeName + gap + cell <= room;
  return (
    <div className="doc-glance__part">
      {choose && (
        <fieldset className="doc-chips">
          <legend>Biçim</legend>
          {controlShapes.map((shape) => (
            <label key={shape}>
              <input type="radio" name={group} checked={picked === shape} onChange={() => setPicked(shape)} />
              <span>{shapeNames[shape]}</span>
            </label>
          ))}
        </fieldset>
      )}
      <table className="doc-glance__table doc-glance__sizes" data-flat={flat || undefined} data-beside={beside || undefined} data-paired={(!flat && samples.length > 1) || undefined} style={{ '--_across': samples.length || 1, '--_flat': [...samples.map(() => cell), ...measures].map((width) => `minmax(${width}px, 1fr)`).join(' ') } as React.CSSProperties}>
        <caption className="ds-hidden">{name} boyları</caption>
        <thead>
          <tr className="doc-glance__head">
            <th scope="col">Boy</th>
            {samples.map((shape) => (
              <th key={shape ?? 'tek'} scope="col">
                {shape ? shapeNames[shape] : 'Örnek'}
              </th>
            ))}
            {table.columns.map(({ label, token }) => (
              <th key={label} scope="col" className="doc-glance__measure" data-any={token.endsWith('.*') || undefined}>
                {label}
                <Dotted id={token} />
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map(({ size, defaults, cells }) => (
            <tr key={size}>
              <th scope="row">
                <code>{size}</code>
                {defaults.length > 0 ? <span>{defaultText(defaults, audiences)}</span> : isAdultOnly(size) && audiences.includes('child') && <span>yetişkin</span>}
              </th>
              {samples.map((shape) => (
                <td key={shape ?? 'tek'}>
                  <Sample story={story} args={{ ...quiet, size, ...(shape && { shape }) }} audience={isAdultOnly(size) ? 'adult' : audience} />
                </td>
              ))}
              {cells.map((token, index) => (
                <td key={table.columns[index]!.label} className="doc-glance__measure" data-label={table.columns[index]!.label}>
                  {token && sizeText(token)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/**
 * Tek bakışta: bütün çeşitler, hâller, boylar ve biçimler bir kartta, gerçek bileşenle.
 * Eksenler API'den ve `states.ts` içinden gelir; yeni bir çeşit eklenince tabloya kendiliğinden girer.
 * `children`: tablonun göstermediği karışık örnekler (genel görünüm hikâyesi).
 */
export function Glance({ name, part, stories, audience, audiences, sizes, shapes, web, children }: { name: string; part: TypeApi; stories: LiveStory[]; audience: Audience; audiences: Audience[]; sizes: SizeTable | null; shapes: boolean; web: boolean; children: (covered: boolean) => ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  const room = useRoom(box);
  const primary = stories[0]!;
  const row = web ? stateRows[name] : undefined;
  const acting = stories.find(({ key }) => key === row?.story) ?? primary;
  const [one, setOne] = useNatural();
  const [many, setMany] = useNatural();
  const [big, setBig] = useNatural();
  const { main, second } = looksOf(part);
  const looks = web && !primary.fixed && !primary.bleed ? main : [];
  const known = one && many && big && room > 0;
  const cell = (natural: Natural | undefined) => (natural ? Math.min(natural.width, room) : wide);
  const states: Column[] = row ? statesOf(row, (prop) => part.props.some((one) => one.name === prop)).filter((state) => !(touch && state === 'hover')).map((state) => ({ key: state, name: stateNames[state], state, args: { ...((state === 'disabled' || state === 'loading') && { [state]: true }), ...(state === 'loading' && row.waiting) } })) : [];
  const small = (natural: Natural | undefined) => natural && natural.still && natural.height <= huge;
  const drawn = known && small(one) ? looks : [];
  // Çeşitlerin hepsi aynı hikâyeden ve alçaksa her çeşit her hâlde durur.
  const crossed = known && drawn.length > 1 && drawn.length <= 8 && states.length > 0 && acting === primary && !cellOf(row!) && one.height <= tall;
  const asColumns = (list: Look[]): Column[] => list.map((look) => ({ key: look.name, name: look.name, args: look.args, adult: look.adult, code: look.name !== 'varsayılan' }));
  const lead = sizes ? sizes.columns.findIndex(({ label }) => ['Yükseklik', 'Ölçü', 'Satır yüksekliği', 'Kutu', 'Daire', 'Pati'].includes(label)) : -1;
  const live = Boolean(web && sizes && lead >= 0 && !primary.fixed && !primary.bleed && sizes.rows.every(({ cells }) => Number.parseFloat(String(cells[lead]?.value)) <= sampled));
  const covered = crossed || drawn.length > 1 || live;
  // Açıklama cümlesi her hücrede yinelenmez.
  const quiet: Args = { ...(part.props.some((prop) => prop.name === 'description') && { description: undefined }), ...row?.args };
  // Zemini olmayan çeşitte (IconButton) boy da köşe de görünmez: boylar ilk, dolu çeşitle çizilir.
  const solid = looks.find(({ args }) => 'variant' in args)?.args;
  // İkonuyla çizilen çeşit (silme) öbürlerinden geniştir.
  const withIcon: View[] = primary.small ? looks.filter(({ args }) => 'icon' in args).map((look) => ({ args: { ...quiet, ...look.args }, audience: look.adult ? 'adult' : audience })) : [];
  const plain: Look[] = [{ name: '', args: {}, adult: false }];
  // İki eksenli çeşitte (ton × dolgu) hangi yön daha alçaksa o çizilir: genişte tonlar yan yana, darda alt alta.
  const height = (lines: Look[], columns: Look[]) => Math.ceil(columns.length / fit(columns.length, headed(asColumns(columns), cell(one)), room, labelOf(lines, room)).across) * (2 + lines.length);
  const turned = second.length > 0 && height(drawn, second) < height(second, drawn);
  return (
    <>
      <div className="doc-glance" ref={box} style={{ '--_bleed': `${Math.max(one?.bleed ?? 0, many?.bleed ?? 0)}px` } as React.CSSProperties}>
        {web && (
          <>
            <Probe story={primary} views={[{ args: quiet, audience }, ...withIcon]} onSize={setOne} />
            <Probe story={acting} views={[{ args: quiet, audience }]} onSize={setMany} />
            <Probe story={primary} views={[{ args: sizes && !primary.fixed ? { ...quiet, size: sizes.rows.at(-1)!.size, ...(shapes && { shape: 'pill' }) } : {}, audience }]} onSize={setBig} />
          </>
        )}
        {crossed && <Looks caption={`${name}: çeşitler ve hâller`} lines={drawn} columns={states} cell={cell(one)} room={room} row={row} story={primary} audience={audience} quiet={quiet} />}
        {!crossed && drawn.length > 1 && <Looks caption={`${name}: çeşitler`} {...(turned ? { lines: drawn, columns: asColumns(second) } : { lines: second.length ? second : plain, columns: asColumns(drawn) })} cell={cell(one)} room={room} story={primary} audience={audience} quiet={quiet} />}
        {!crossed && known && states.length > 0 && <Looks caption={`${name}: hâller`} lines={plain} columns={states} cell={Math.min(cellOf(row!) ?? many.width, room)} room={room} row={row} story={acting} audience={audience} quiet={quiet} />}
        {sizes && (!web || known) && <Sizes name={name} table={sizes} audiences={audiences} audience={audience} story={primary} cell={cell(big)} room={room} shapes={shapes} live={live} quiet={{ ...quiet, ...solid }} />}
        {shapes && <ShapeRule />}
      </div>
      {children(covered)}
    </>
  );
}
