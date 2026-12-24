import { Button, Card, DescriptionList, Pagination, Stack } from '@tofygo/ui';
import type { RuleExamples } from '../../doc.ts';

const none = () => {};
const week = (name: string) => <DescriptionList items={[{ id: 'week', term: 'Report', description: name }]} />;

export default {
  'after-list': {
    do: (
      <Card>
        <Stack gap="md">
          {week('December 14 to 20')}
          <Pagination label="Reports" page={2} pageCount={9} onChange={none} />
        </Stack>
      </Card>
    ),
    dont: (
      <Card>
        <Stack gap="md">
          <Pagination label="Reports" page={2} pageCount={9} onChange={none} />
          {week('December 14 to 20')}
        </Stack>
      </Card>
    ),
  },
  'not-steps': {
    do: <Button>Continue</Button>,
    dont: <Pagination label="Set up the class" page={2} pageCount={4} onChange={none} />,
  },
  'one-only': {
    do: (
      <Stack gap="md">
        {week('December 14 to 20')}
        <Pagination label="Reports" page={2} pageCount={9} onChange={none} />
      </Stack>
    ),
    dont: (
      <Stack gap="md">
        <Pagination label="Reports, top" page={2} pageCount={9} onChange={none} />
        {week('December 14 to 20')}
        <Pagination label="Reports, bottom" page={2} pageCount={9} onChange={none} />
      </Stack>
    ),
  },
} satisfies RuleExamples;
