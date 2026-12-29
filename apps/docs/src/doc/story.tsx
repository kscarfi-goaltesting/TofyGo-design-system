import { useLayoutEffect, useRef, type ComponentType, type ReactNode } from 'react';
import { composeStory } from '@storybook/react-vite';
import { AppProvider } from '@ds/react';
import { kebab } from '../kebab.ts';
import { useDocGlobals, type DocGlobals } from './scope.tsx';
import { isFluid } from './wide.ts';
import './still.ts';

type Args = Record<string, unknown>;

/** Bir hikâyenin sayfada çizilebilir hâli. Kap sorguları çalışsın diye çerçeve (iframe) kullanılmaz. */
export interface LiveStory {
  id: string;
  /** Dışa aktarım adı: `Overview`. */
  key: string;
  args: Args;
  /** Kendi çizimi varsa prop değiştirmek onu değiştirmez. `reads`: çizimin yine de okuduğu prop'lar (`parameters.controls.include`). */
  fixed: boolean;
  reads: readonly string[];
  /** Örneğin açıldığı en, px: `parameters.width`. Verilmezse sahneninki. */
  width: number | undefined;
  bleed: boolean;
  /** Küçük bileşen: sahnenin ortasında durur. Kabını dolduran bileşende verilmez. */
  center: boolean;
  /** Bileşenin kendisi küçük: kural çizimlerinde de ortada durur. */
  small: boolean;
  audience: 'child' | 'adult' | undefined;
  View: ComponentType<Args>;
}

/** Yalnızca native'de bulunan bileşenin hikâyesi: burada çizilmez, telefon çerçevesinde açılır. */
export const phoneStory = (component: string, key: string): LiveStory => ({
  id: `${component}--${kebab(key)}`,
  key,
  args: {},
  fixed: true,
  reads: [],
  width: undefined,
  bleed: true,
  center: false,
  small: false,
  audience: undefined,
  View: () => null,
});

interface CsfFile {
  moduleExports: Record<string, unknown> & { default: { args?: Args; parameters?: Args } };
  stories: Record<string, { id: string; moduleExport: { args?: Args; render?: unknown; parameters?: Args } }>;
}

const cache = new WeakMap<object, LiveStory[]>();
/** `order`: hikâyelerin dosyada yazıldığı sıra. Modülün kendisi adları alfabetik verir. */
export function readStories(csf: unknown, order: string[]): LiveStory[] {
  const { moduleExports, stories } = csf as CsfFile;
  const known = cache.get(moduleExports);
  if (known) return known;
  const meta = moduleExports.default;
  const sorted = Object.values(stories).sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id));
  const live = sorted.map(({ id, moduleExport: story }): LiveStory => {
    const parameters = { ...meta.parameters, ...story.parameters };
    return {
      id,
      key: Object.keys(moduleExports).find((name) => moduleExports[name] === story) ?? id,
      args: { ...meta.args, ...story.args },
      fixed: Boolean(story.render),
      reads: (parameters.controls as { include?: string[] } | undefined)?.include ?? [],
      width: parameters.width as number | undefined,
      bleed: Boolean(parameters.bleed),
      // Kendi çizimi olan hikâye yerleşimini kendi kurar.
      center: Boolean(parameters.center) && !story.render,
      small: Boolean(meta.parameters?.center),
      audience: parameters.audience as LiveStory['audience'],
      View: composeStory(story as never, meta as never) as unknown as ComponentType<Args>,
    };
  });
  cache.set(moduleExports, live);
  return live;
}

export interface LiveProps {
  children: ReactNode;
  theme?: DocGlobals['theme'] | undefined;
  audience?: DocGlobals['audience'] | undefined;
  /** Kenardan kenara duran örnek: iç boşluk yok. */
  bleed?: boolean | undefined;
  /** Örnek kendi genişliğinde, ortada durur. */
  center?: boolean | undefined;
  /** Zemini çevresinden alır. */
  bare?: boolean | undefined;
}

/** Canlı örneğin kapsamı: araç çubuğundaki ayarlar, istenirse başka tema. */
export function Live({ theme, audience, bleed, center, bare, children }: LiveProps) {
  const globals = useDocGlobals();
  const box = useRef<HTMLDivElement>(null);
  // Eni kabından gelen bileşenin kendi genişliği yoktur: ortalanan bir satırın içinde sıfıra büzülür. O satır sahnenin enini alır.
  useLayoutEffect(() => {
    const row = center && box.current!.querySelector<HTMLElement>(':scope > .ds-stack[data-direction="horizontal"]');
    if (row) box.current!.toggleAttribute('data-fluid', isFluid(row));
  }, [center]);
  return (
    <AppProvider theme={theme ?? globals.theme} audience={audience ?? globals.audience} contrast={globals.contrast} motion={globals.motion} locale={globals.locale}>
      <div className="doc-live" ref={box} data-bleed={bleed || undefined} data-center={center || undefined} data-bare={bare || undefined} lang={globals.locale}>
        {children}
      </div>
    </AppProvider>
  );
}

export function LiveView({ story, args, theme, audience }: { story: LiveStory; args?: Args | undefined; theme?: DocGlobals['theme'] | undefined; audience?: DocGlobals['audience'] | undefined }) {
  return (
    <Live theme={theme} audience={story.audience ?? audience} bleed={story.bleed} center={story.center}>
      <story.View {...args} />
    </Live>
  );
}
