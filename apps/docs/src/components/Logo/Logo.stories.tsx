import { logoKinds, logoSizes } from '@tofygo/core';
import { Logo, Stack, Surface } from '@tofygo/ui';
import type { Meta, StoryObj } from '../../story.ts';

const meta = {
  id: 'logo',
  title: 'Bileşenler/Yazı ve düzen/Logo',
  component: Logo,
  parameters: { center: true },
} satisfies Meta<typeof Logo>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Horizontal: Story = { args: { kind: 'horizontal' } };
/** Yalnızca renkli logonun basılamadığı yerde. */
export const Mono: Story = { args: { mono: true } };
/** Rengi yüzey seçer: açıkta iki renk, dolu renkte tek renk, gecede açık renk. */
export const OnSurfaces: Story = {
  render: () => (
    <Stack gap="sm">
      {(['morning', 'paper', 'dusk', 'street-light', 'passport', 'night'] as const).map((tone) => (
        <Surface key={tone} tone={tone} rounded>
          <Logo kind="horizontal" size="sm" />
        </Surface>
      ))}
    </Stack>
  ),
};
/** Dört biçim ve üç boy. */
export const Overview: Story = {
  render: () => (
    <Stack gap="lg">
      {logoKinds.map((kind) => (
        <Stack key={kind} direction="horizontal" gap="lg" align="center" wrap>
          {logoSizes.map((size) => (
            <Logo key={size} kind={kind} size={size} />
          ))}
        </Stack>
      ))}
    </Stack>
  ),
};
