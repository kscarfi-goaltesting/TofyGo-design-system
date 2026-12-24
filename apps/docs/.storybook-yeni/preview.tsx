import type { Preview } from '@storybook/react-vite';
import { TofyProvider } from '@tofygo/react';
import { audienceFor } from '../src/audience.ts';
import { DocContainer } from '../src/doc/scope.tsx';
import { ComponentPage } from '../src/doc/page.tsx';
import { Phone } from '../src/doc/stage.tsx';
import { visionModes, VisionFilters } from '../src/doc/vision.tsx';
import '@tofygo/art/fonts.css';
import '@tofygo/react/styles.css';
import './preview.css';
import '../src/doc/doc.css';
import '../src/doc/pages.css';

/** Sayfanın kökündeki ayarlar: benzetim ve yazı boyu bütün örnekleri birlikte etkiler. */
function applyToPage({ vision, text }: { vision?: string; text?: string }): void {
  const root = document.documentElement;
  root.dataset.vision = vision ?? 'none';
  root.style.fontSize = text && text !== '100' ? `${text}%` : '';
}

const preview: Preview = {
  tags: ['autodocs'],
  globalTypes: {
    platform: {
      description: 'Platform',
      toolbar: { title: 'Platform', icon: 'browser', items: [{ value: 'web', title: 'Web' }, { value: 'native', title: 'Native' }], dynamicTitle: true },
    },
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
      toolbar: { title: 'Kontrast', icon: 'contrast', items: [{ value: 'normal', title: 'Normal kontrast' }, { value: 'high', title: 'Yüksek kontrast' }], dynamicTitle: true },
    },
    vision: {
      description: 'Renk görüşü',
      toolbar: { title: 'Renk görüşü', icon: 'eye', items: visionModes.map(({ value, title }) => ({ value, title })), dynamicTitle: true },
    },
    motion: {
      description: 'Hareket',
      toolbar: { title: 'Hareket', icon: 'play', items: [{ value: 'auto', title: 'Hareket açık' }, { value: 'reduce', title: 'Azaltılmış hareket' }], dynamicTitle: true },
    },
    text: {
      description: 'Yazı boyu',
      toolbar: { title: 'Yazı boyu', icon: 'zoom', items: ['100', '125', '150', '200'].map((value) => ({ value, title: `Yazı %${value}` })), dynamicTitle: true },
    },
    locale: {
      description: 'Dil',
      toolbar: { title: 'Dil', icon: 'globe', items: [{ value: 'en', title: 'English' }, { value: 'tr', title: 'Türkçe' }], dynamicTitle: true },
    },
  },
  initialGlobals: { platform: 'web', theme: 'light', audience: 'child', contrast: 'normal', vision: 'none', motion: 'auto', text: '100', locale: 'en' },
  parameters: {
    layout: 'fullscreen',
    controls: { expanded: true },
    a11y: { test: 'error' },
    docs: { container: DocContainer, page: ComponentPage },
    options: {
      storySort: {
        method: 'alphabetical',
        order: [
          'Başlangıç',
          'Temeller',
          ['İlkeler', 'Renk', 'Koyu mod', 'Yazı', 'Boşluk ve boyut', 'Hareket', 'Tofy', 'İkonlar', 'Ses', 'Dil', 'Erişilebilirlik', 'Tokenlar'],
          'Bileşenler',
          ['Yazı ve düzen', 'Eylem', 'Form', 'Gezinme', 'Açılır katman', 'Veri ve içerik', 'Soru', 'Ses ve konuşma', 'Oyun', 'Yolculuk', 'Tofy', 'Durum', 'Rapor'],
          'Ekranlar',
          'Katkı',
        ],
      },
    },
  },
  decorators: [
    (Story, { id, globals, parameters }) => {
      applyToPage(globals);
      const audience = parameters.audience ?? audienceFor(id, globals.audience);
      if (globals.platform === 'native' && parameters.platforms !== 'web')
        return (
          <TofyProvider theme={globals.theme} audience="adult" contrast={globals.contrast}>
            <Phone id={id} audience={audience} title="Native önizleme" />
          </TofyProvider>
        );
      return (
        <TofyProvider theme={globals.theme} audience={audience} contrast={globals.contrast} motion={globals.motion} locale={globals.locale}>
          <VisionFilters />
          {parameters.bleed ? (
            <Story />
          ) : (
            <div className="story-frame">
              <Story />
            </div>
          )}
        </TofyProvider>
      );
    },
  ],
};
export default preview;
