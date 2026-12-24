import type { Preview } from '@storybook/react-native-web-vite';
import { View } from 'react-native';
import { TofyProvider } from '@tofygo/react-native';
import './fonts.css';

/** Seçenekler web Storybook'un araç çubuğundan gelir; ikisi aynı adları kullanır. */
const preview: Preview = {
  initialGlobals: { theme: 'light', audience: 'child', contrast: 'normal', motion: 'auto', locale: 'en' },
  parameters: { layout: 'fullscreen' },
  decorators: [
    (Story, { globals, parameters }) => (
      <TofyProvider theme={globals.theme} audience={parameters.audience ?? globals.audience} contrast={globals.contrast} motion={globals.motion} locale={globals.locale}>
        {parameters.bleed ? (
          <Story />
        ) : (
          <View style={{ padding: 24 }}>
            <Story />
          </View>
        )}
      </TofyProvider>
    ),
  ],
};
export default preview;
