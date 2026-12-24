import { waveformSizes } from '@tofygo/core';
import { Card, Stack, Surface, Text, Waveform } from '@tofygo/ui';
import type { Meta, StoryObj } from '../../story.ts';

const meta = {
  id: 'waveform',
  title: 'Bileşenler/Ses ve konuşma/Waveform',
  component: Waveform,
  args: { size: 'lg' },
  parameters: { center: true },
} satisfies Meta<typeof Waveform>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Playing: Story = { args: { state: 'playing' } };
export const Listening: Story = { args: { state: 'listening', level: 0.5 } };
export const Progress: Story = { args: { progress: 0.4 } };
/** Boylar, durumlar ve ses yükseklikleri. */
export const Overview: Story = {
  render: () => (
    <Stack gap="md">
      <Card>
        <Stack gap="md">
          {waveformSizes.map((size) => (
            <Stack key={size} gap="xs">
              <Text size="label">{size}</Text>
              <Waveform size={size} />
            </Stack>
          ))}
        </Stack>
      </Card>
      <Card>
        <Stack gap="md">
          {[0, 0.25, 0.6, 1].map((level) => (
            <Stack key={level} direction="horizontal" gap="md" align="center">
              <Waveform state="listening" level={level} />
              <Text>{level === 0 ? 'Quiet' : level === 1 ? 'Loud' : 'Speaking'}</Text>
            </Stack>
          ))}
        </Stack>
      </Card>
      <Card>
        <Stack gap="md">
          <Text size="label">Playing</Text>
          <Waveform state="playing" size="lg" />
          <Text size="label">Half way</Text>
          <Waveform progress={0.5} size="lg" />
        </Stack>
      </Card>
      <Surface tone="passport" rounded padding="md">
        <Waveform size="lg" tone="inherit" />
      </Surface>
    </Stack>
  ),
};
