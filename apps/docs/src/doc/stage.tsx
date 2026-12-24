import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent, type ReactNode } from 'react';
import { SegmentedControl } from '@tofygo/react';
import { useDocGlobals, usePlatform, type DocGlobals } from './scope.tsx';
import { LiveView, type LiveStory } from './story.tsx';

/** Native önizleme yayında aynı adresin `native/` klasöründedir; geliştirirken kendi sunucusundadır. */
const nativeBase = import.meta.env.DEV ? 'http://127.0.0.1:6007/' : '../native/';

/** Web hikâyesinin tek başına açılan adresi. Araç çubuğundaki bütün ayarları taşır. */
export const webUrl = (id: string, globals: DocGlobals): string =>
  `./iframe.html?id=${id}&viewMode=story&example=1&globals=${(['theme', 'audience', 'contrast', 'motion', 'locale', 'sight', 'text'] as const).map((key) => `${key}:${globals[key]}`).join(';')}`;

const encode = (value: unknown) => (typeof value === 'boolean' ? `!${value}` : encodeURIComponent(String(value)));
export function nativeUrl(id: string, globals: DocGlobals, args: Record<string, unknown> = {}): string {
  const pairs = Object.entries(args).filter(([, value]) => ['string', 'number', 'boolean'].includes(typeof value));
  const settings = Object.entries(globals).filter(([key]) => ['theme', 'audience', 'contrast', 'motion', 'locale'].includes(key));
  return `${nativeBase}iframe.html?id=${id}&viewMode=story&example=1&globals=${settings.map(([key, value]) => `${key}:${value}`).join(';')}${pairs.length ? `&args=${pairs.map(([key, value]) => `${key}:${encode(value)}`).join(';')}` : ''}`;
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
  /** Sahnenin altındaki parça: prop paneli. */
  children?: ReactNode;
  label: string;
}

/** Canlı örnek. Platform, tema ve genişlik buradan değişir; sayfanın geri kalanı değişmez. */
export function Stage({ story, args, native = true, web = true, resizable, audience, children, label }: StageProps) {
  const globals = useDocGlobals();
  const [platform, setPlatform] = usePlatform({ web, native });
  const [theme, setTheme] = useState<string>('');
  const [width, setWidth] = useState<number | null>(null);
  const shown = theme || globals.theme;
  const themes = shown === 'both' ? (['light', 'dark'] as const) : ([shown as DocGlobals['theme']] as const);
  return (
    <figure className="doc-stage" aria-label={label}>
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
      <div className="doc-stage__views" data-count={themes.length}>
        {themes.map((name) =>
          platform === 'native' ? (
            <Phone key={name} id={story.id} args={args} theme={name} audience={story.audience ?? audience} title={`${label}, native`} />
          ) : resizable ? (
            <Resizable key={name} width={width} onWidth={setWidth}>
              <LiveView story={story} args={args} theme={name} audience={audience} />
            </Resizable>
          ) : (
            <div key={name} className="doc-stage__view">
              <LiveView story={story} args={args} theme={name} audience={audience} />
            </div>
          ),
        )}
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
  const [room, setRoom] = useState(0);
  useEffect(() => {
    const parent = box.current?.parentElement;
    if (!parent) return;
    const observer = new ResizeObserver(([entry]) => setRoom(Math.floor(entry!.contentRect.width)));
    observer.observe(parent);
    return () => observer.disconnect();
  }, []);
  const now = width === null ? room : Math.min(width, room);
  const set = (next: number) => onWidth(next >= room ? null : Math.max(smallest, Math.round(next)));
  const start = useRef({ x: 0, width: 0 });
  return (
    <div ref={box} className="doc-stage__view doc-resize" style={{ inlineSize: width === null ? '100%' : `${width}px` } as CSSProperties}>
      <div className="doc-resize__content">{children}</div>
      <div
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
          if (event.currentTarget.hasPointerCapture(event.pointerId)) set(start.current.width + event.clientX - start.current.x);
        }}
      >
        <span className="doc-resize__size">{now} px</span>
      </div>
    </div>
  );
}
