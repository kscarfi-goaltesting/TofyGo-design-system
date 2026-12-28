import { pagePreviewSizes } from '@ds/core';
import { PagePreview, Stack } from '@ds/ui';
import type { Meta, StoryObj } from '../../story.ts';

const cards = [{ text: 'ticket', word: 'ticket' }, { text: 'letter', word: 'letter' }, { text: 'suitcase', word: 'suitcase' }, { text: 'map', word: 'map' }, { text: 'seagull' }, { text: 'harbour' }] as const;
const letters = ['Aa', 'Bb', 'Cc', 'Dd', 'Ee'];

const meta = {
  id: 'page-preview',
  title: 'Bileşenler/Veri ve içerik/PagePreview',
  component: PagePreview,
  args: { label: 'Cards to cut out: ticket, letter, suitcase, map, seagull and harbour.', face: { kind: 'cards', cards } },
  parameters: { audience: 'adult', audit: { ignore: ['small-text'], why: 'Kâğıdın küçük resmidir: içindeki yazı basılacak kâğıdın yazısıdır, bilgi `label` ve kartın yazısındadır' } },
} satisfies Meta<typeof PagePreview>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Kesilecek altı kart. Çizimi olmayan kelimenin kartında yalnızca yazı durur. */
export const Default: Story = {};
/** Birden çok sayfada arkadaki kâğıdın kenarı görünür. */
export const ManyPages: Story = { args: { pages: 3 } };
/** Harf yazma çizgileri: ilk harf örnektir, öbürlerinin üstünden gidilir. */
export const Lines: Story = { args: { label: 'Letters A to E, three times on lines to trace.', face: { kind: 'lines', letters } } };
/** Boyanacak damga yerleri, altlarında yazı çizgisi. */
export const Rounds: Story = { args: { label: 'Four empty stamps, each with a line for the city.', face: { kind: 'rounds', title: 'My passport' } } };
/** Boş kâğıt da altıya kesilir: kartların yeri görünür. */
export const Empty: Story = { args: { label: 'Six empty cards to cut out.', face: { kind: 'cards', cards: [] } } };

/** İki boy, üç yüz ve birden çok sayfa. */
export const Overview: Story = {
  render: (args) => (
    <Stack gap="lg">
      {[...pagePreviewSizes].reverse().map((size) => (
        <Stack key={size} direction="horizontal" gap="lg" align="start" wrap>
          <PagePreview {...args} pages={3} size={size} />
          <PagePreview label="Letters A to E, three times on lines to trace." face={{ kind: 'lines', letters }} size={size} />
          <PagePreview label="Four empty stamps, each with a line for the city." face={{ kind: 'rounds', title: 'My passport' }} size={size} />
        </Stack>
      ))}
    </Stack>
  ),
};
