import { Card, DescriptionList, Tabs, Text } from '@tofygo/ui';

export default function Example() {
  return (
    <Card>
      <Tabs
        label="My passport"
        tabs={[
          { id: 'stamps', label: 'Stamps', content: <Text>Istanbul and London are in your passport.</Text> },
          { id: 'words', label: 'Words', content: <Text>You know 12 words from Istanbul.</Text> },
          { id: 'days', label: 'Days', content: <DescriptionList items={[{ id: 'road', term: 'On the road', description: '23 days' }]} /> },
        ]}
      />
    </Card>
  );
}
