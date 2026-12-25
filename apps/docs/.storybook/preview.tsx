import type { ComponentProps } from 'react';
import type { Preview } from '@storybook/react-vite';
import { PlayerContext } from '@ds/core';
import { AppProvider } from '@ds/react';
import { argTypesFromApi } from '../src/arg-types.ts';
import { audienceFor } from '../src/audience.ts';
import { nestedModes } from '../src/nested.ts';
import { previewPlayer, Sound } from '../src/preview-player.tsx';
import { DocContainer, Globals, useDocGlobals, type DocGlobals } from '../src/doc/scope.tsx';
import { AutoPage } from '../src/doc/page.tsx';
import { OtherBrand, Phone } from '../src/doc/stage.tsx';
import { visionModes, VisionFilters } from '../src/doc/vision.tsx';
import { choice, shared, sharedValues } from './toolbar.ts';
import '../src/quiet-focus.ts';
import '@ds/art/fonts.css';
import '@ds/react/styles.css';
import './preview.css';
import '../src/doc/doc.css';
import '../src/doc/pages.css';

/** Sayfanın kökündeki ayarlar: benzetim ve yazı boyu bütün örnekleri birlikte etkiler. */
function applyToPage({ sight, text }: { sight?: string; text?: string }): void {
  const root = document.documentElement;
  root.dataset.vision = sight ?? 'none';
  root.style.fontSize = text && text !== '100' ? `${text}%` : '';
}

const PageSound = () => <Sound value={useDocGlobals().sound} />;

/** Belge sayfası: canlı örneklerin sağlayıcıları oynatıcıyı buradan alır. */
const Page = ({ context, children }: ComponentProps<typeof DocContainer>) => (
  <PlayerContext value={previewPlayer}>
    <DocContainer context={context}>
      <PageSound />
      {children}
    </DocContainer>
  </PlayerContext>
);

const preview: Preview = {
  // Storybook bu satırı çalıştırmadan okur: koşul yazılırsa bütün belge sayfaları sessizce kaybolur. Öbür markalar `main.ts` içinde ayrılır.
  tags: ['autodocs'],
  argTypesEnhancers: [argTypesFromApi as NonNullable<Preview['argTypesEnhancers']>[number]],
  globalTypes: {
    brand: shared.brand,
    platform: choice('Platform', 'browser', { web: 'Web', native: 'Native' }),
    theme: shared.theme,
    audience: shared.audience,
    contrast: shared.contrast,
    sight: choice('Renk görüşü', 'eye', Object.fromEntries(visionModes.map(({ value, title }) => [value, value === 'none' ? 'Tam renk' : title]))),
    motion: shared.motion,
    text: choice('Yazı boyu', 'zoom', { 100: '%100', 125: '%125', 150: '%150', 200: '%200' }),
    locale: shared.locale,
    sound: shared.sound,
  },
  initialGlobals: { ...sharedValues, platform: 'web', sight: 'none', text: '100' },
  parameters: {
    layout: 'fullscreen',
    controls: { expanded: true },
    a11y: { test: 'error' },
    docs: { container: Page, page: AutoPage },
  },
  decorators: [
    (Story, { id, globals, parameters }) => {
      applyToPage(globals);
      const audience = parameters.audience ?? audienceFor(id, globals.audience);
      if (globals.platform === 'native' && parameters.platforms !== 'web')
        return (
          <Globals value={globals as DocGlobals}>
            <AppProvider theme={globals.theme} audience="adult" contrast={globals.contrast}>
              <Phone id={id} audience={audience} title="Native önizleme" />
            </AppProvider>
          </Globals>
        );
      if (globals.brand !== __BRAND__)
        return (
          <Globals value={globals as DocGlobals}>
            <OtherBrand id={id} audience={audience} title="Başka markayla" />
          </Globals>
        );
      const { outer, inner } = nestedModes(globals.nested, { theme: globals.theme, audience, contrast: globals.contrast, motion: globals.motion });
      const shown = (
        <AppProvider {...inner} locale={globals.locale} player={previewPlayer}>
          <Sound value={globals.sound} />
          <VisionFilters />
          {parameters.bleed ? (
            <Story />
          ) : (
            <div className="story-frame">
              <Story />
            </div>
          )}
        </AppProvider>
      );
      return outer ? <AppProvider {...outer}>{shown}</AppProvider> : shown;
    },
  ],
};
export default preview;
