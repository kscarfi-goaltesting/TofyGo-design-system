import { useEffect, useState, type ReactNode } from 'react';
import { ActivityRow, List, ListItem, PageHeader, PullToRefresh, SafeAreaScreen, Stack, type PullToRefreshProps } from '@ds/ui';
import type { Meta, StoryObj } from '../../story.ts';

const reports = [
  { id: 'deniz', title: 'Deniz', description: '12 words this week' },
  { id: 'ada', title: 'Ada', description: '9 words this week' },
  { id: 'can', title: 'Can', description: '15 words this week' },
  { id: 'elif', title: 'Elif', description: '7 words this week' },
];
const rows = (
  <List label="Children">
    {reports.map(({ id, ...row }) => (
      <ListItem key={id} {...row} onPress={() => {}} />
    ))}
  </List>
);

/** Yenileme iki saniye sürer. */
function Live({ start = false, children = rows, ...props }: Partial<PullToRefreshProps> & { start?: boolean; children?: ReactNode }) {
  const [refreshing, setRefreshing] = useState(start);
  useEffect(() => {
    if (!refreshing || start) return;
    const timer = setTimeout(() => setRefreshing(false), 2000);
    return () => clearTimeout(timer);
  }, [refreshing, start]);
  return (
    <SafeAreaScreen>
      <PageHeader title="Class 4B" />
      <PullToRefresh {...props} refreshing={refreshing} onRefresh={() => setRefreshing(true)}>
        {children}
      </PullToRefresh>
    </SafeAreaScreen>
  );
}

const meta = {
  id: 'pull-to-refresh',
  title: 'Bileşenler/Eylem/PullToRefresh',
  component: PullToRefresh,
  args: { children: rows, onRefresh: () => {}, refreshing: false },
  render: (args) => <Live {...args} />,
  parameters: { bleed: true },
} satisfies Meta<typeof PullToRefresh>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Listeyi aşağı çek ya da butona bas. */
export const Default: Story = {};
export const Refreshing: Story = { render: () => <Live start /> };
export const Overview: Story = {
  render: () => (
    <Live>
      <Stack gap="md" align="stretch">
        <ActivityRow title="Deniz finished Istanbul" time="10:24" />
        {rows}
      </Stack>
    </Live>
  ),
};
