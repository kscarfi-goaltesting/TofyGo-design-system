import { useState } from 'react';
import { Breadcrumbs, Button, PageHeader, Stack } from '@tofygo/ui';

const pages = [
  { id: 'reports', label: 'Reports' },
  { id: 'class', label: 'Class 4B' },
  { id: 'deniz', label: 'Deniz' },
];

export default function Example() {
  const [page, setPage] = useState('deniz');
  const at = pages.findIndex((item) => item.id === page);
  const next = pages[at + 1];
  return (
    <Stack align="stretch">
      {at > 0 && <Breadcrumbs items={pages.slice(0, at + 1)} onPress={setPage} />}
      <PageHeader title={pages[at]?.label ?? ''} />
      {next && (
        <Button variant="secondary" onPress={() => setPage(next.id)}>
          {next.label}
        </Button>
      )}
    </Stack>
  );
}
