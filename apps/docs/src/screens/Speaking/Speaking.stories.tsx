import { AppProvider } from '@ds/ui';
import { pretendSpeechAfter, silentAudio } from '../../media/demo-sound.ts';
import type { Meta, StoryObj } from '../../story.ts';
import { Speaking } from './Speaking.tsx';

const talk = silentAudio(1.2);
/** Örnek mikrofon ilk iki denemede duymaz: yardımın basamakları böyle görünür. */
const createSpeech = /* @__PURE__ */ pretendSpeechAfter(2);

const meta = {
  id: 'ekranlar-konusma',
  title: 'Ekranlar/Konuşma',
  component: Speaking,
  args: {
    words: [
      { id: 'umbrella', text: 'umbrella', picture: 'umbrella', audio: 'umbrella.mp3', parts: ['um', 'brel', 'la'] },
      { id: 'suitcase', text: 'suitcase', picture: 'suitcase', audio: 'suitcase.mp3', parts: ['suit', 'case'] },
      { id: 'camera', text: 'camera', picture: 'camera', audio: 'camera.mp3', parts: ['cam', 'er', 'a'] },
    ],
    createSpeech,
    onDone: () => {},
    onClose: () => {},
  },
  parameters: { bleed: true, screen: 'Speaking' },
  decorators: [
    (Story) => (
      <AppProvider createAudio={talk}>
        <Story />
      </AppProvider>
    ),
  ],
} satisfies Meta<typeof Speaking>;
export default meta;

export const Default: StoryObj<typeof meta> = {};
