import { useState } from 'react';
import { ListenIcon, PassportIcon, PlayIcon, SettingsIcon } from '@ds/icons';
import { Button, CoachMark, Grid, IconButton, OverlayPreview, Stack } from '@ds/ui';
import type { Meta, StoryObj } from '../../story.ts';

const none = () => {};

const meta = {
  id: 'coach-mark',
  title: 'Bileşenler/Açılır katman/CoachMark',
  component: CoachMark,
  args: {
    open: true,
    onOpenChange: none,
    message: 'Tap here to listen.',
    children: (
      <Button size="lg" icon={ListenIcon}>
        Listen
      </Button>
    ),
  },
  parameters: { center: true },
} satisfies Meta<typeof CoachMark>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Butona, dışarı ya da "Got it" yazısına dokun: balon butona doğru kapanır. */
export const Default: Story = {
  render: function Render(args) {
    const [open, setOpen] = useState(args.open);
    return (
      <Stack gap="md" align="center">
        <CoachMark {...args} open={open} onOpenChange={setOpen} />
        {!open && (
          <Button variant="quiet" onPress={() => setOpen(true)}>
            Show the tip again
          </Button>
        )}
      </Stack>
    );
  },
};
/** Yanda yer varsa karakter öğeye bitişik durur ve eli ona uzanır. */
export const HandPoints: Story = {
  args: { placement: 'start', message: 'See your stamps.', children: <IconButton icon={PassportIcon} label="Passport" variant="secondary" size="lg" /> },
  render: (args) => (
    <Stack direction="horizontal" justify="end">
      <CoachMark {...args} />
    </Stack>
  ),
};
/** Köşedeki öğe: balon ekranda kalır, kuyruğu yine öğenin ortasına bakar. */
export const InCorner: Story = {
  args: { message: 'Hear the word again here.', children: <IconButton icon={ListenIcon} label="Listen" /> },
  render: (args) => (
    <Stack direction="horizontal" justify="end">
      <CoachMark {...args} />
    </Stack>
  ),
};
/** Üç adımlık gezi. "Next" sıradaki balonu açar, ekranda hep bir tane durur. */
export const Steps: Story = {
  render: function Render() {
    const [step, setStep] = useState(1);
    const mark = (index: number) => ({ step: { index, count: 3 }, open: step === index, onOpenChange: () => setStep(0) });
    return (
      <Stack gap="lg" align="center">
        <Stack direction="horizontal" gap="lg" align="center">
          <CoachMark {...mark(1)} message="Your stamps live here." onNext={() => setStep(2)}>
            <IconButton icon={PassportIcon} label="Passport" variant="secondary" />
          </CoachMark>
          <CoachMark {...mark(2)} message="Hear the word again here." onNext={() => setStep(3)}>
            <IconButton icon={ListenIcon} label="Listen" variant="secondary" />
          </CoachMark>
          <CoachMark {...mark(3)} message="Your task starts here.">
            <IconButton icon={PlayIcon} label="Start" variant="primary" />
          </CoachMark>
        </Stack>
        {step === 0 && (
          <Button variant="quiet" onPress={() => setStep(1)}>
            Start the tour again
          </Button>
        )}
      </Stack>
    );
  },
};
/** Yetişkin ekranında karakter yoktur, balon sözüyle durur. Uzun cümle alt satıra iner. */
export const LongText: Story = {
  args: { message: 'Sınıfının değerlendirme raporlarını bu butondan indirebilirsin.', step: { index: 1, count: 2 }, onNext: none },
  parameters: { audience: 'adult' },
};

/** Dört yön, adım sayısı ve tek butonlu hâl. */
export const Overview: Story = {
  render: (args) => (
    <OverlayPreview>
      <Grid itemWidth="lg" gap="xl">
        <CoachMark {...args} />
        <CoachMark {...args} placement="top" message="Your task starts here." step={{ index: 2, count: 3 }} onNext={none}>
          <IconButton icon={PlayIcon} label="Start" variant="primary" size="lg" />
        </CoachMark>
        <CoachMark {...args} placement="start" message="Your stamps live here.">
          <IconButton icon={PassportIcon} label="Passport" variant="secondary" />
        </CoachMark>
        <CoachMark {...args} placement="end" message="Turn sounds off here." step={{ index: 3, count: 3 }}>
          <IconButton icon={SettingsIcon} label="Settings" />
        </CoachMark>
      </Grid>
    </OverlayPreview>
  ),
};
