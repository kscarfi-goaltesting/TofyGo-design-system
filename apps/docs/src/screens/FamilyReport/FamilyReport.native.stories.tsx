import { useEffect, useState, type ReactNode } from 'react';
import { PullToRefresh, Stack } from '@ds/ui';
import type { Meta, StoryObj } from '../../story.ts';
import screen from './FamilyReport.stories.tsx';
import { FamilyReport } from './FamilyReport.tsx';

/** Örnek yenileme iki saniye sürer. */
function Refresh({ children }: { children: ReactNode }) {
  const [refreshing, setRefreshing] = useState(false);
  useEffect(() => {
    if (!refreshing) return;
    const timer = setTimeout(() => setRefreshing(false), 2000);
    return () => clearTimeout(timer);
  }, [refreshing]);
  return (
    <PullToRefresh refreshing={refreshing} onRefresh={() => setRefreshing(true)}>
      <Stack gap="md" align="stretch">
        {children}
      </Stack>
    </PullToRefresh>
  );
}

const meta = {
  id: 'ekranlar-ebeveyn-raporu',
  title: 'Ekranlar/Ebeveyn raporu',
  component: FamilyReport,
  args: { ...screen.args, body: Refresh },
  parameters: screen.parameters,
} satisfies Meta<typeof FamilyReport>;
export default meta;

/** Telefon uygulamasında rapor aşağı çekilince ya da butonuyla yenilenir. */
export const Refreshed: StoryObj<typeof meta> = {};
