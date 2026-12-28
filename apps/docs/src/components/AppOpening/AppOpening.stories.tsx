import { useState } from 'react';
import { AppOpening, AppProvider, Button, Heading, SafeAreaScreen, Stack } from '@ds/ui';
import type { Meta, StoryObj } from '../../story.ts';

const meta = {
  id: 'app-opening',
  title: 'Bileşenler/Durum/AppOpening',
  component: AppOpening,
  args: { onFinish: () => {} },
  parameters: { bleed: true },
} satisfies Meta<typeof AppOpening>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Bir kez oynar, son karesinde durur. Yeniden görmek için hikâyeyi yenile. */
export const Default: Story = {};
/** Uygulama hazır değil: son karede beklenir, bir saniye sonra bekleme işareti gelir. */
export const Waiting: Story = { args: { ready: false } };
/** Açılış biter, ilk ekran gelir. Dokununca atlanır. */
export const Ended: Story = {
  render: function Render(args) {
    const [open, setOpen] = useState(false);
    const [turn, setTurn] = useState(0);
    if (!open) return <AppOpening {...args} key={turn} onFinish={() => setOpen(true)} />;
    return (
      <SafeAreaScreen>
        <Stack align="center" justify="center" grow>
          <Heading level={1} align="center">
            Where to today?
          </Heading>
          <Button
            onPress={() => {
              setTurn(turn + 1);
              setOpen(false);
            }}
          >
            Play it again
          </Button>
        </Stack>
      </SafeAreaScreen>
    );
  },
};
/** Azaltılmış harekette parçalar oynamaz: son kare belirir. */
export const Still: Story = {
  render: (args) => (
    <AppProvider motion="reduce">
      <AppOpening {...args} />
    </AppProvider>
  ),
};
export const Overview: Story = {};
