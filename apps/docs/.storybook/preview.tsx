import type { Preview } from '@storybook/react-vite';
import { TofyProvider } from '@tofygo/react';
import { audienceFor } from '../src/audience.ts';
import '@tofygo/art/fonts.css';
import '@tofygo/react/styles.css';
import './preview.css';

const preview: Preview = {
  globalTypes: {
    theme: {
      description: 'Tema',
      toolbar: { title: 'Tema', icon: 'circlehollow', items: [{ value: 'light', title: 'Açık' }, { value: 'dark', title: 'Koyu' }], dynamicTitle: true },
    },
    audience: {
      description: 'Kitle',
      toolbar: { title: 'Kitle', icon: 'user', items: [{ value: 'child', title: 'Çocuk' }, { value: 'adult', title: 'Yetişkin' }], dynamicTitle: true },
    },
    contrast: {
      description: 'Kontrast',
      toolbar: { title: 'Kontrast', icon: 'contrast', items: [{ value: 'normal', title: 'Normal' }, { value: 'high', title: 'Yüksek' }], dynamicTitle: true },
    },
    motion: {
      description: 'Hareket',
      toolbar: { title: 'Hareket', icon: 'play', items: [{ value: 'auto', title: 'Açık' }, { value: 'reduce', title: 'Azaltılmış' }], dynamicTitle: true },
    },
    locale: {
      description: 'Dil',
      toolbar: { title: 'Dil', icon: 'globe', items: [{ value: 'en', title: 'English' }, { value: 'tr', title: 'Türkçe' }], dynamicTitle: true },
    },
  },
  initialGlobals: { theme: 'light', audience: 'child', contrast: 'normal', motion: 'auto', locale: 'en' },
  parameters: {
    layout: 'fullscreen',
    controls: { expanded: true },
    a11y: { test: 'error' },
  },
  decorators: [
    (Story, { id, globals, parameters }) => (
      <TofyProvider theme={globals.theme} audience={parameters.audience ?? audienceFor(id, globals.audience)} contrast={globals.contrast} motion={globals.motion} locale={globals.locale}>
        {parameters.bleed ? (
          <Story />
        ) : (
          <div className="story-frame">
            <Story />
          </div>
        )}
      </TofyProvider>
    ),
  ],
};
export default preview;
