import type { Preview } from '@storybook/react-native-web-vite';
import { View } from 'react-native';
import { TofyProvider } from '@tofygo/react-native';
import { getTokens } from '@tofygo/tokens/native';
import { argTypesFromApi } from '../../docs/src/arg-types.ts';
import { audienceFor } from '../../docs/src/audience.ts';
import { pretendVideo } from '../../docs/src/media/demo-video.tsx';
import '../../docs/src/quiet-focus.ts';
import './fonts.css';
import './yoga.css';

const { space } = getTokens();

/** Bazı bileşenler yazının enini ölçer. Uygulama gibi burası da fontlar yüklenmeden çizmez. */
const fonts = () => Promise.all(['Baloo2-Bold', 'AtkinsonNext-Regular', 'AtkinsonNext-Bold'].map((name) => document.fonts.load(`16px ${name}`)));

/** Seçenekler web Storybook'un araç çubuğundan gelir; ikisi aynı adları kullanır. */
const preview: Preview = {
  initialGlobals: { theme: 'light', audience: 'child', contrast: 'normal', motion: 'auto', locale: 'en' },
  argTypesEnhancers: [argTypesFromApi as NonNullable<Preview['argTypesEnhancers']>[number]],
  parameters: { layout: 'fullscreen' },
  loaders: [fonts],
  decorators: [
    (Story, { id, globals, parameters }) => (
      <TofyProvider theme={globals.theme} audience={parameters.audience ?? audienceFor(id, globals.audience)} contrast={globals.contrast} motion={globals.motion} locale={globals.locale} createVideo={pretendVideo}>
        {parameters.bleed ? (
          <Story />
        ) : (
          <View style={{ padding: space.md }}>
            <Story />
          </View>
        )}
      </TofyProvider>
    ),
  ],
};
export default preview;
