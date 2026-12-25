import { AppProvider, Button, Heading, Stack } from '@ds/ui';

export function ParentArea() {
  return (
    <AppProvider theme="dark" audience="adult">
      <Stack>
        <Heading level={2}>This week</Heading>
        <Button>See the report</Button>
      </Stack>
    </AppProvider>
  );
}
