import { useState } from 'react';
import { ChartIcon, ClassIcon, PrinterIcon } from '@tofygo/icons';
import { Heading, Logo, SideNavigation, Stack, Surface } from '@tofygo/ui';

const pages = [
  { id: 'class', label: 'Class 4B', icon: ClassIcon },
  { id: 'reports', label: 'Reports', icon: ChartIcon, notice: 'New report' },
  { id: 'print', label: 'To print', icon: PrinterIcon },
];

export default function Example() {
  const [page, setPage] = useState('class');
  const [collapsed, setCollapsed] = useState(false);
  return (
    <Stack direction="horizontal" align="stretch" gap="none">
      <SideNavigation header={<Logo size="sm" />} items={pages} value={page} onChange={setPage} collapsed={collapsed} onCollapsedChange={setCollapsed} />
      <Stack grow gap="none">
        <Surface fill>
          <Heading level={1}>{pages.find((item) => item.id === page)?.label}</Heading>
        </Surface>
      </Stack>
    </Stack>
  );
}
