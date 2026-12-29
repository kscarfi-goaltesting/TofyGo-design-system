import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent, type ReactNode } from 'react';
import { SegmentedControl } from '@ds/react';
import { useDocGlobals, useOtherBrand, usePlatform, type DocGlobals } from './scope.tsx';
import { LiveView, type LiveStory } from './story.tsx';
import { previewFolder } from './preview-folder.ts';

const globalsText = (keys: readonly (keyof DocGlobals)[], globals: DocGlobals): string => keys.filter((key) => globals[key] !== undefined).map((key) => `${key}:${globals[key]}`).join(';');

/** Web hikâyesinin tek başına açılan adresi. Araç çubuğundaki bütün ayarları taşır. */
export const webUrl = (id: string, globals: DocGlobals, args: Record<string, unknown> = {}): string =>
  `${previewFolder('storybook', globals.brand ?? __BRAND__)}iframe.html?id=${id}&viewMode=story&example=1&globals=${globalsText(['theme', 'audience', 'contrast', 'motion', 'locale', 'sight', 'text', 'sound'], globals)}${argsText(args)}`;

const encode = (value: unknown) => (typeof value === 'boolean' ? `!${value}` : encodeURIComponent(String(value)));
function argsText(args: Record<string, unknown>): string {
  const pairs = Object.entries(args).filter(([, value]) => ['string', 'number', 'boolean'].includes(typeof value));
  return pairs.length ? `&args=${pairs.map(([key, value]) => `${key}:${encode(value)}`).join(';')}` : '';
}
export const nativeUrl = (id: string, globals: DocGlobals, args: Record<string, unknown> = {}): string =>
  `${previewFolder('native', globals.brand ?? __BRAND__)}iframe.html?id=${id}&viewMode=story&example=1&globals=${globalsText(['theme', 'audience', 'contrast', 'motion', 'locale', 'text', 'sound'], globals)}${argsText(args)}`;

/** Başka markanın canlı örneği: kendi derlemesinden gelir. Belgede boyu içeriğine uyar, tek başına açılan hikâyede (`whole`) pencereyi doldurur. */
export function OtherBrand({ id, args, theme, audience, title, whole }: { id: string; args?: Record<string, unknown> | undefined; theme?: DocGlobals['theme'] | undefined; audience?: DocGlobals['audience'] | undefined; title: string; whole?: boolean }) {
  const globals = useDocGlobals();
  const [height, setHeight] = useState(240);
  const [opened, setOpened] = useState(false);
  const watch = useRef<ResizeObserver>(undefined);
  const layers = useRef<MutationObserver>(undefined);
  useEffect(
    () => () => {
      watch.current?.disconnect();
      layers.current?.disconnect();
    },
    [],
  );
  const fit = (frame: HTMLIFrameElement) => {
    // Hikâye çerçeve yüklendikten sonra çizilir; boyu değiştikçe çerçeve de değişir.
    const root = frame.contentDocument?.querySelector('#storybook-root');
    if (!root || whole) return;
    // Ekranı dolduran örnek boyunu çerçeveden, çerçeve de örnekten alır: ekranın boyu verilmezse ikisi de kısa kalır.
    frame.contentDocument!.documentElement.style.setProperty('--ds-screen-height', getComputedStyle(frame).getPropertyValue('--ds-screen-height'));
    watch.current?.disconnect();
    watch.current = new ResizeObserver(() => setHeight(Math.ceil(root.getBoundingClientRect().height) || 240));
    watch.current.observe(root);
    // Açılan liste ve pencere boyunu çerçeveden alır, alçak çerçevede kesilir: ilk açılışta çerçeve uzar ve öyle kalır.
    layers.current?.disconnect();
    layers.current = new MutationObserver(() => frame.contentDocument?.querySelector('body > :not(#storybook-root) :is([role=dialog], [role=alertdialog], [role=listbox], [role=menu])') && setOpened(true));
    layers.current.observe(frame.contentDocument!.body, { childList: true, subtree: true });
  };
  if (import.meta.env.DEV)
    return (
      <p className="doc-brand-note">
        Geliştirirken her marka ayrı açılır: <code className="doc-code">BRAND={globals.brand} pnpm storybook</code>
      </p>
    );
  return <iframe className="doc-brand-frame" data-whole={whole || undefined} data-opened={opened || undefined} style={whole ? undefined : ({ blockSize: `${height}px` } as CSSProperties)} src={webUrl(id, { ...globals, theme: theme ?? globals.theme, audience: audience ?? globals.audience }, args)} title={title} loading="lazy" onLoad={(event) => fit(event.currentTarget)} />;
}

/** React Native bileşeninin önizlemesi, telefon genişliğinde. Görünüşü gösterir; kanıt cihaz görüntüsüdür. */
export function Phone({ id, args, theme, audience, title }: { id: string; args?: Record<string, unknown> | undefined; theme?: DocGlobals['theme'] | undefined; audience?: DocGlobals['audience'] | undefined; title: string }) {
  const globals = useDocGlobals();
  return (
    <div className="doc-phone">
      <iframe className="doc-phone__screen" src={nativeUrl(id, { ...globals, theme: theme ?? globals.theme, audience: audience ?? globals.audience }, args)} title={title} loading="lazy" />
    </div>
  );
}

/** Kural çizimi, telefon genişliğinde. Yalnızca native'de bulunan bileşenler için: web'de çizilemezler. */
export function PhoneRule({ component, rule, side, audience }: { component: string; rule: string; side: 'do' | 'dont'; audience: DocGlobals['audience'] }) {
  return <iframe className="doc-rule__phone" src={nativeUrl('kural--drawing', { ...useDocGlobals(), audience }, { component, rule, side })} title={`${component}: ${side === 'do' ? 'doğru' : 'yanlış'}`} loading="lazy" />;
}

const widths = [
  { value: '320', label: '320' },
  { value: '390', label: '390' },
  { value: '600', label: '600' },
  { value: '840', label: '840' },
  { value: 'full', label: 'Tam' },
];

export interface StageProps {
  story: LiveStory;
  args?: Record<string, unknown> | undefined;
  /** Native önizleme de gösterilebilsin mi? */
  native?: boolean | undefined;
  web?: boolean | undefined;
  /** Genişliği değiştirilebilen sahne: bileşenin kabına uyduğunu gösterir. */
  resizable?: boolean | undefined;
  audience?: DocGlobals['audience'] | undefined;
  /** Canlı örneğin üstünü örten katman: token izi. Yalnızca web örneğinde ve ilk temada durur. */
  cover?: ReactNode;
  /** Sahnenin altındaki parça: prop paneli. */
  children?: ReactNode;
  label: string;
}

/** Asılı katmanın altında kalan boşluk, px. */
const breath = 16;

/** Canlı örnek. Platform, tema ve genişlik buradan değişir; sayfanın geri kalanı değişmez. */
export function Stage({ story, args, native = true, web = true, resizable, audience, cover, children, label }: StageProps) {
  const globals = useDocGlobals();
  const [platform, setPlatform] = usePlatform({ web, native });
  const other = useOtherBrand();
  const [theme, setTheme] = useState<string>('');
  const [width, setWidth] = useState<number | null>(story.width ?? null);
  const shown = theme || globals.theme;
  const themes = shown === 'both' ? (['light', 'dark'] as const) : ([shown as DocGlobals['theme']] as const);
  const views = useRef<HTMLDivElement>(null);
  useEffect(() => {
    // Açık başlayan katman (tanıtım balonu) yer kaplamaz. Altındaki panelin üstüne binmesin diye sahne onun kadar uzar.
    const hold = () => {
      for (const live of views.current?.querySelectorAll<HTMLElement>('.doc-live') ?? []) {
        const held = parseFloat(live.style.getPropertyValue('--doc-hang')) || 0;
        const ends = [...live.querySelectorAll(':popover-open')].map((layer) => layer.getBoundingClientRect().bottom);
        const over = Math.ceil(Math.max(...ends) - live.getBoundingClientRect().bottom + held);
        if (over > held) live.style.setProperty('--doc-hang', `${over + breath}px`);
      }
    };
    const frame = requestAnimationFrame(hold);
    const late = [400, 1200].map((wait) => window.setTimeout(hold, wait));
    // Sonradan açılan katman da yer ister. `toggle` köpürmez, yakalanır.
    const stage = views.current;
    stage?.addEventListener('toggle', hold, true);
    return () => {
      stage?.removeEventListener('toggle', hold, true);
      cancelAnimationFrame(frame);
      late.forEach((timer) => window.clearTimeout(timer));
    };
  }, [shown, platform]);
  return (
    <figure className="doc-stage" aria-label={label}>
      <div ref={views} className="doc-stage__views" data-count={themes.length}>
        {themes.map((name, index) =>
          platform === 'native' ? (
            <Phone key={name} id={story.id} args={args} theme={name} audience={story.audience ?? audience} title={`${label}, native`} />
          ) : other ? (
            <OtherBrand key={name} id={story.id} args={args} theme={name} audience={story.audience ?? audience} title={`${label}, ${other.name}`} />
          ) : resizable ? (
            <Resizable key={name} width={width} onWidth={setWidth}>
              <LiveView story={story} args={args} theme={name} audience={audience} />
              {index === 0 && cover}
            </Resizable>
          ) : (
            <div key={name} className="doc-stage__view">
              <LiveView story={story} args={args} theme={name} audience={audience} />
              {index === 0 && cover}
            </div>
          ),
        )}
      </div>
      <div className="doc-stage__bar">
        {web && native && (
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
        )}
        {resizable && platform === 'web' && (
          <div className="doc-stage__widths">
            <SegmentedControl label="Kap genişliği" hideLabel size="sm" value={width === null ? 'full' : String(width)} onChange={(value) => setWidth(value === 'full' ? null : Number(value))} options={widths} />
          </div>
        )}
        <SegmentedControl
          label="Tema"
          hideLabel
          size="sm"
          value={shown}
          onChange={setTheme}
          options={[
            { value: 'light', label: 'Açık' },
            { value: 'dark', label: 'Koyu' },
            { value: 'both', label: 'İkisi' },
          ]}
        />
      </div>
      {children}
    </figure>
  );
}

const step = 40;
const smallest = 280;

/** Kenarından tutulup daraltılan kap. Tutamak klavyeyle de çalışır. */
function Resizable({ width, onWidth, children }: { width: number | null; onWidth: (width: number | null) => void; children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  const grip = useRef<HTMLDivElement>(null);
  const [room, setRoom] = useState(0);
  useEffect(() => {
    const parent = box.current?.parentElement;
    const handle = grip.current;
    if (!parent || !handle) return;
    // Tutamak örneğin yanındadır: "390" seçilince 390 piksel örneğindir. Sayfa değişirken gözlemci bir kez daha çalışabilir, `grip` o an boştur.
    const observer = new ResizeObserver(([entry]) => setRoom(Math.floor(entry!.contentRect.width) - handle.offsetWidth));
    observer.observe(parent);
    return () => observer.disconnect();
  }, []);
  const now = width === null ? room : Math.min(width, room);
  const set = (next: number) => onWidth(next >= room ? null : Math.max(smallest, Math.round(next)));
  const start = useRef({ x: 0, width: 0 });
  return (
    <div ref={box} className="doc-stage__view doc-resize" style={{ inlineSize: width === null ? '100%' : `calc(${width}px + var(--ds-space-md))` } as CSSProperties}>
      <div className="doc-resize__content">{children}</div>
      <div
        ref={grip}
        className="doc-resize__handle"
        role="slider"
        tabIndex={0}
        aria-label="Kap genişliği"
        aria-valuemin={smallest}
        aria-valuemax={room}
        aria-valuenow={now}
        aria-valuetext={`${now} piksel`}
        onKeyDown={(event: KeyboardEvent) => {
          const move = { ArrowLeft: -step, ArrowRight: step }[event.key];
          if (!move) return;
          event.preventDefault();
          set(now + move);
        }}
        onPointerDown={(event: PointerEvent<HTMLDivElement>) => {
          event.currentTarget.setPointerCapture(event.pointerId);
          start.current = { x: event.clientX, width: now };
        }}
        onPointerMove={(event: PointerEvent<HTMLDivElement>) => {
          // Kap ortada durur ve iki yandan birden daralır: tutamak imlecin altında kalır.
          if (event.currentTarget.hasPointerCapture(event.pointerId)) set(start.current.width + 2 * (event.clientX - start.current.x));
        }}
      >
        <span className="doc-resize__size">{now} px</span>
      </div>
    </div>
  );
}
