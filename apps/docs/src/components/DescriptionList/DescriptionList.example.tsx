import { Card, DescriptionList, Heading, Stack } from '@tofygo/ui';

export default function Example() {
  return (
    <Card>
      <Stack gap="xs">
        <Heading level={2}>Deniz</Heading>
        <DescriptionList
          items={[
            { id: 'class', term: 'Class', description: 'Class 4A' },
            { id: 'teacher', term: 'Teacher', description: 'Ms. Ada' },
            { id: 'school', term: 'School', description: null },
          ]}
        />
      </Stack>
    </Card>
  );
}
