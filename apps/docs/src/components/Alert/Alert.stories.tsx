import { useState } from 'react';
import { MicrophoneOffIcon } from '@tofygo/icons';
import { Alert, Button, Card, Heading, Stack, Text } from '@tofygo/ui';
import type { Meta, StoryObj } from '../../story.ts';

const meta = {
  id: 'alert',
  title: 'Bileşenler/Açılır katman/Alert',
  component: Alert,
  args: { title: 'New words are ready', children: 'Open your notebook to see them.' },
} satisfies Meta<typeof Alert>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Correct: Story = { args: { tone: 'correct', title: 'Saved to your notebook', children: 'Find it on the passport page.' } };
export const NotYet: Story = { args: { tone: 'not-yet', title: 'One word to go', children: 'Pick one more word first.' } };
/** Yalnızca yetişkin ekranında. Kırmızı yoktur, önemi koyu yastık ve ikon anlatır. */
export const Critical: Story = {
  args: { tone: 'critical', title: 'Deleting is permanent', children: 'All stamps and reports are removed with the account.' },
  parameters: { audience: 'adult' },
};
export const TitleOnly: Story = { args: { title: 'Lessons work without internet', children: undefined } };
export const CustomIcon: Story = { args: { icon: MicrophoneOffIcon, title: 'Your microphone is off', children: 'You can still listen and read.' } };
export const WithAction: Story = {
  args: {
    icon: MicrophoneOffIcon,
    title: 'Your microphone is off',
    children: 'You can still listen and read.',
    action: (
      <Button variant="quiet" size="sm">
        Try again
      </Button>
    ),
  },
};
export const InCard: Story = {
  render: (args) => (
    <Card>
      <Stack>
        <Heading level={3}>Speaking</Heading>
        <Text>Say the word out loud.</Text>
        <Alert {...args} icon={MicrophoneOffIcon} title="Your microphone is off">
          You can still listen and read.
        </Alert>
      </Stack>
    </Card>
  ),
};
/** Sonradan gelen bilgi `live` alır, ekran okuyucu onu söyler. */
export const Live: Story = {
  render: function Render(args) {
    const [saved, setSaved] = useState(false);
    return (
      <Stack>
        <Button variant="secondary" onPress={() => setSaved(true)}>
          Save the word
        </Button>
        {saved && (
          <Alert {...args} live tone="correct" title="Saved to your notebook">
            Find it on the passport page.
          </Alert>
        )}
      </Stack>
    );
  },
};

/** Bütün tonlar, eylem, tek satır, uzun metin ve kart içi. */
export const Overview: Story = {
  render: () => (
    <Stack gap="lg">
      <Stack horizontalFrom="lg">
        <Stack grow>
          <Alert title="New words are ready">Open your notebook to see them.</Alert>
          <Alert tone="correct" title="Saved to your notebook">
            Find it on the passport page.
          </Alert>
        </Stack>
        <Stack grow>
          <Alert tone="not-yet" title="One word to go">
            Pick one more word first.
          </Alert>
          <Alert tone="critical" title="Deleting is permanent">
            All stamps and reports are removed with the account.
          </Alert>
        </Stack>
      </Stack>
      <Alert
        icon={MicrophoneOffIcon}
        title="Your microphone is off"
        action={
          <Button variant="quiet" size="sm">
            Try again
          </Button>
        }
      >
        You can still listen and read.
      </Alert>
      <Alert title="Lessons work without internet" />
      <Card>
        <Stack>
          <Heading level={3}>Weekly report</Heading>
          <Alert tone="not-yet" title="This report covers three days, because the class started on Wednesday">
            The first full report comes next Monday. You can open the daily list until then.
          </Alert>
        </Stack>
      </Card>
    </Stack>
  ),
};
