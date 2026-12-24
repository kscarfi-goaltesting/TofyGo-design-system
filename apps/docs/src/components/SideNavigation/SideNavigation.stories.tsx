import { useState } from 'react';
import { navigationBarSizes } from '@tofygo/core';
import { ChartIcon, ClassIcon, GamepadIcon, HomeIcon, MyJourneyIcon, PassportIcon, PrinterIcon, SettingsIcon } from '@tofygo/icons';
import { Avatar, Card, Heading, ListItem, Logo, SideNavigation, Stack, Surface, Text, type SideNavigationProps } from '@tofygo/ui';
import type { Meta, StoryObj } from '../../story.ts';

const items = [
  { id: 'home', label: 'Home', icon: HomeIcon },
  { id: 'journey', label: 'Journey', icon: MyJourneyIcon },
  { id: 'games', label: 'Games', icon: GamepadIcon },
  { id: 'passport', label: 'Passport', icon: PassportIcon, notice: 'New stamp' },
];
const teacher = [
  { id: 'class', label: 'Class 4B', icon: ClassIcon },
  { id: 'reports', label: 'Reports', icon: ChartIcon, notice: 'New report' },
  { id: 'print', label: 'To print', icon: PrinterIcon },
  { id: 'settings', label: 'Settings', icon: SettingsIcon },
];

/** Dokununca gerçekten geçen menü. */
function Live({ value: first, ...props }: SideNavigationProps) {
  const [value, setValue] = useState(first);
  return <SideNavigation {...props} value={value} onChange={setValue} />;
}

const meta = {
  id: 'side-navigation',
  title: 'Bileşenler/Gezinme/SideNavigation',
  component: SideNavigation,
  args: { items, value: 'home', header: <Logo size="sm" />, onCollapsedChange: () => {} },
  render: (args) => (
    <Stack direction="horizontal" align="stretch">
      <Live {...args} />
    </Stack>
  ),
} satisfies Meta<typeof SideNavigation>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
/** Yalnızca ikonlar kalır. Kelime, üzerine gelince ya da odakla açılır; dokunmatik ekranda basılı tutulur. */
export const Collapsed: Story = { args: { defaultCollapsed: true } };
/** Öğretmen ekranı: altta kimin adına bakıldığı yazar. */
export const Adult: Story = {
  args: { items: teacher, value: 'reports', footer: <ListItem title="Class 4B" description="24 children" leading={<Avatar name="Class 4B" size="sm" />} /> },
  parameters: { audience: 'adult' },
};
/** Geniş ekranda sayfanın yanında durur. */
export const InScreen: Story = {
  render: (args) => (
    <Stack direction="horizontal" align="stretch" gap="none">
      <Live {...args} />
      <Stack grow gap="none">
        <Surface tone="morning" paw="bottom-right" fill>
          <Stack gap="lg">
            <Heading level={1}>Hi, Deniz!</Heading>
            <Card>
              <Stack gap="xs">
                <Heading level={2} size="card">
                  Istanbul
                </Heading>
                <Text>Four words are waiting for you.</Text>
              </Stack>
            </Card>
          </Stack>
        </Surface>
      </Stack>
    </Stack>
  ),
  args: { defaultCollapsed: true },
  parameters: { bleed: true },
};

/** İki boy, geniş ve dar hâli. */
export const Overview: Story = {
  render: () => (
    <Stack direction="horizontal" align="stretch" gap="lg" wrap>
      {navigationBarSizes.map((size) => (
        <Stack key={size} direction="horizontal" align="stretch">
          <Live label={`Main, ${size}`} size={size} items={items} value="journey" header={<Logo size="sm" />} onCollapsedChange={() => {}} />
        </Stack>
      ))}
      <Stack direction="horizontal" align="stretch">
        <Live label="Main, narrow" items={items} value="journey" header={<Logo size="sm" />} defaultCollapsed onCollapsedChange={() => {}} />
      </Stack>
    </Stack>
  ),
};
