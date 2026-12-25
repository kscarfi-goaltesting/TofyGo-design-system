import type { Preview } from '@storybook/react-native-web-vite';
import { View } from 'react-native';
import { AppProvider } from '@ds/react-native';
import { fontSources } from '@ds/art/native';
import { getTokens } from '@ds/tokens/native';
import { argTypesFromApi } from '../../docs/src/arg-types.ts';
import { audienceFor } from '../../docs/src/audience.ts';
import { pretendVideo } from '../../docs/src/media/demo-video.tsx';
import '../../docs/src/quiet-focus.ts';
import './frame.css';
import './yoga.css';

const { space } = getTokens();

/** Cihazdaki font adlarıyla: her ağırlık ayrı dosyadır. Bazı bileşenler yazının enini ölçer; uygulama gibi burası da fontlar yüklenmeden çizmez. */
const loaded = Promise.all(Object.entries(fontSources).map(async ([name, file]) => document.fonts.add(await new FontFace(name, `url(${String(file)})`).load())));
const fonts = () => loaded;

/** Seçenekler web Storybook'un araç çubuğundan gelir; ikisi aynı adları kullanır. */
const preview: Preview = {
  initialGlobals: { theme: 'light', audience: 'child', contrast: 'normal', motion: 'auto', locale: 'en' },
  argTypesEnhancers: [argTypesFromApi as NonNullable<Preview['argTypesEnhancers']>[number]],
  parameters: { layout: 'fullscreen' },
  loaders: [fonts],
  decorators: [
    (Story, { id, globals, parameters }) => (
      <AppProvider theme={globals.theme} audience={parameters.audience ?? audienceFor(id, globals.audience)} contrast={globals.contrast} motion={globals.motion} locale={globals.locale} createVideo={pretendVideo}>
        {parameters.bleed ? (
          <Story />
        ) : (
          <View style={{ padding: space.md }}>
            <Story />
          </View>
        )}
      </AppProvider>
    ),
  ],
};
export default preview;
