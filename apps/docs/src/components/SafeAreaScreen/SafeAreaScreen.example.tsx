import { Button, Card, PageHeader, SafeAreaScreen, Text } from '@tofygo/ui';

export default function Example() {
  return (
    <SafeAreaScreen paw="top-right" scroll>
      <PageHeader title="My passport" onBack={() => {}} />
      <Card>
        <Text>Three stamps so far.</Text>
      </Card>
      <Button>Next city</Button>
    </SafeAreaScreen>
  );
}
