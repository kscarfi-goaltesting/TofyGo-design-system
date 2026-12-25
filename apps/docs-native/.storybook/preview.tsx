import type { Preview } from '@storybook/react-native-web-vite';
import { View } from 'react-native';
import { AppProvider } from '@ds/react-native';
import { fontSources } from '@ds/art/native';
import { getTokens } from '@ds/tokens/native';
import { argTypesFromApi } from '../../docs/src/arg-types.ts';
import { audienceFor } from '../../docs/src/audience.ts';
import { nestedModes } from '../../docs/src/nested.ts';
import { pretendVideo } from '../../docs/src/media/demo-video.tsx';
import { previewPlayer, Sound } from '../../docs/src/preview-player.tsx';
import { applyText, shared, sharedValues } from '../../docs/.storybook/toolbar.ts';
import { OtherBrand } from './OtherBrand.tsx';
import '../../docs/src/quiet-focus.ts';
import './frame.css';
import './yoga.css';

const { space } = getTokens();

/**
 * Reanimated'ın web taklidi çıkan parçayı bitiş haberiyle siler. Haber iç içe parçalardan da kabarır ve yeni gelen parçayı siliyordu.
 * Telefonda bu yol yoktur; burada haber yalnızca çıkan parçanın kendisine gider.
 */
for (const type of ['animationend', 'animationcancel'] as const)
  window.addEventListener(
    type,
    (event) => {
      const { style } = event.target as HTMLElement;
      if (style.animationName.startsWith('REA-EXITING')) return;
      event.stopPropagation();
      if (type === 'animationend' && style.animationName === event.animationName && event.animationName.startsWith('REA-LAYOUT')) style.animationName = '';
    },
    true,
  );

/** Cihazdaki font adlarıyla: her ağırlık ayrı dosyadır. Bazı bileşenler yazının enini ölçer; uygulama gibi burası da fontlar yüklenmeden çizmez. */
const loaded = Promise.all(Object.entries(fontSources).map(async ([name, file]) => document.fonts.add(await new FontFace(name, `url(${String(file)})`).load())));
const fonts = () => loaded;

const preview: Preview = {
  globalTypes: shared,
  initialGlobals: sharedValues,
  argTypesEnhancers: [argTypesFromApi as NonNullable<Preview['argTypesEnhancers']>[number]],
  parameters: { layout: 'fullscreen', controls: { expanded: true } },
  loaders: [fonts],
  decorators: [
    (Story, { id, globals, parameters }) => {
      applyText(globals.text);
      if (globals.brand !== __BRAND__) return <OtherBrand id={id} globals={globals} />;
      const { outer, inner } = nestedModes(globals.nested, { theme: globals.theme, audience: parameters.audience ?? audienceFor(id, globals.audience), contrast: globals.contrast, motion: globals.motion });
      const shown = (
        <AppProvider {...inner} locale={globals.locale} createVideo={pretendVideo} player={previewPlayer}>
          <Sound value={globals.sound} />
          {parameters.bleed ? (
            <Story />
          ) : (
            <View style={{ padding: space.md }}>
              <Story />
            </View>
          )}
        </AppProvider>
      );
      return outer ? <AppProvider {...outer}>{shown}</AppProvider> : shown;
    },
  ],
};
export default preview;
