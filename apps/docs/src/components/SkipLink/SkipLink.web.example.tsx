import { Heading, SkipLink, Stack, Text } from '@tofygo/ui';

export default function Example() {
  return (
    <>
      <SkipLink href="#content" />
      <Stack as="main" id="content" gap="sm">
        <Heading level={1}>My passport</Heading>
        <Text>Press Tab to see the link.</Text>
      </Stack>
    </>
  );
}
