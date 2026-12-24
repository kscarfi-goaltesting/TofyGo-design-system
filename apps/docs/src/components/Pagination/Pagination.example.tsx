import { useState } from 'react';
import { Card, Heading, Pagination, Stack, Text } from '@tofygo/ui';

const weeks = ['December 14 to 20', 'December 7 to 13', 'November 30 to December 6', 'November 23 to 29'];

export default function Example() {
  const [page, setPage] = useState(1);
  return (
    <Card>
      <Stack gap="md">
        <Heading level={2} size="card">
          Weekly report
        </Heading>
        <Text>{weeks[page - 1]}</Text>
        <Pagination label="Weekly reports" page={page} pageCount={weeks.length} onChange={setPage} />
      </Stack>
    </Card>
  );
}
