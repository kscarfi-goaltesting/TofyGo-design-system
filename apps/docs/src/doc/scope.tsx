import { createContext, use, useEffect, useState, type ReactNode } from 'react';
import { DocsContext } from '@storybook/addon-docs/blocks';
import { addons } from 'storybook/preview-api';
import { TofyProvider } from '@tofygo/react';
import { VisionFilters } from './vision.tsx';

export interface DocGlobals {
  platform: 'web' | 'native';
  theme: 'light' | 'dark';
  audience: 'child' | 'adult';
  contrast: 'normal' | 'high';
  motion: 'auto' | 'reduce';
  locale: 'en' | 'tr';
  /** Renk görüşü. Storybook'un kendi `vision` ayarıyla karışmasın diye adı ayrıdır. */
  sight?: string;
  text?: string;
}

const GlobalsContext = createContext<DocGlobals>({ platform: 'web', theme: 'light', audience: 'child', contrast: 'normal', motion: 'auto', locale: 'en' });
/** Araç çubuğunda seçilenler. Canlı örnekler bunu izler. */
export const useDocGlobals = () => use(GlobalsContext);

/** Araç çubuğundaki platform. Sayfadaki sekme onu yalnızca kendi örneğinde değiştirir. */
export function usePlatform({ web = true, native = true, first }: { web?: boolean | undefined; native?: boolean | undefined; first?: string | undefined } = {}) {
  const asked = useDocGlobals().platform;
  const [own, setOwn] = useState<{ platform: string; asked: string }>({ platform: first ?? asked, asked });
  const platform = !native ? 'web' : !web ? 'native' : own.asked === asked ? own.platform : asked;
  return [platform, (next: string) => setOwn({ platform: next, asked })] as const;
}

type ContainerContext = React.ContextType<typeof DocsContext>;
const globalsOf = (context: ContainerContext) => (context as unknown as { store: { userGlobals: { globals: DocGlobals } } }).store.userGlobals.globals;

/** Bütün belge sayfalarının kabı: TofyGo'nun kendi teması. Storybook'un varsayılan belge görünümü kullanılmaz. */
export function DocContainer({ context, children }: { context: ContainerContext; children: ReactNode }) {
  const [globals, setGlobals] = useState(() => globalsOf(context));
  useEffect(() => {
    // Sayfadaki telefon önizlemeleri de birer Storybook'tur ve aynı olayı yollar. Bu yüzden olayın içeriğine değil,
    // sayfanın kendi deposuna bakılır.
    const update = () => setGlobals(globalsOf(context));
    const channel = addons.getChannel();
    channel.on('globalsUpdated', update);
    return () => channel.off('globalsUpdated', update);
  }, [context]);
  useEffect(() => {
    document.documentElement.dataset.vision = globals.sight ?? 'none';
    document.documentElement.style.fontSize = globals.text && globals.text !== '100' ? `${globals.text}%` : '';
  }, [globals.sight, globals.text]);
  return (
    <DocsContext.Provider value={context}>
      <GlobalsContext value={globals}>
        <TofyProvider theme={globals.theme} contrast={globals.contrast} motion={globals.motion} audience="adult" locale="tr">
          <VisionFilters />
          <div className="doc" lang="tr">
            {children}
          </div>
        </TofyProvider>
      </GlobalsContext>
    </DocsContext.Provider>
  );
}
