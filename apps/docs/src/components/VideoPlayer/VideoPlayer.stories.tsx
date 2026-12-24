import { videoPlayerSizes } from '@tofygo/core';
import { Stack, VideoPlayer } from '@tofygo/ui';
import type { ReactNode } from 'react';
import { demoCaptions } from '../../media/demo-video.tsx';
import { scenes } from '../../media/index.ts';
import type { Meta, StoryObj } from '../../story.ts';

const meta = {
  id: 'video-player',
  title: 'Bileşenler/Veri ve içerik/VideoPlayer',
  component: VideoPlayer,
  args: { title: 'A morning in Istanbul', source: 'a-morning-in-istanbul.mp4', captions: demoCaptions, poster: scenes.istanbul },
} satisfies Meta<typeof VideoPlayer>;
export default meta;
type Story = StoryObj<typeof meta>;

/** `full` kabını doldurur. Telefonda kap ekranın kendisidir; tarayıcıda onun yerine sabit yükseklikli bir kutu geçer. */
const Room = ({ children }: { children: ReactNode }) =>
  typeof document === 'undefined' ? (
    <Stack grow align="stretch">
      {children}
    </Stack>
  ) : (
    // eslint-disable-next-line no-restricted-syntax -- token-dışı: yalnızca tarayıcıda, telefon ekranının yerine geçer
    <div style={{ display: 'flex', flexDirection: 'column', height: 560 }}>{children}</div>
  );

/** Depoda örnek video yoktur: web'de oynatınca "video yok" cümlesi görünür, native önizlemesi tek kareyle ilerler. */
export const Default: Story = {};
/** Kapak görseli yoksa gece zemini ve dev pati izi. */
export const NoPoster: Story = { args: { poster: undefined } };
/** Bulunduğu kabı doldurur: kendi ekranı olan video. */
export const Full: Story = {
  args: { size: 'full' },
  parameters: { bleed: true },
  decorators: [
    (Story) => (
      <Room>
        <Story />
      </Room>
    ),
  ],
};
/** İki boy ve kapaksız hâl. */
export const Overview: Story = {
  render: () => (
    <Stack gap="lg" align="stretch">
      {videoPlayerSizes.map((size) => {
        const video = <VideoPlayer key={size} size={size} title={`Size ${size}`} source={`${size}.mp4`} captions={demoCaptions} poster={scenes[size === 'full' ? 'london' : 'istanbul']} />;
        return size === 'full' ? <Room key={size}>{video}</Room> : video;
      })}
      <VideoPlayer title="No poster" source="ants.mp4" captions={demoCaptions} />
    </Stack>
  ),
};
