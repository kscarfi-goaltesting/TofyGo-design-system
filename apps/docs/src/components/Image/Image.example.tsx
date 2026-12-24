import { Card, Heading, Image, Stack, Text } from '@tofygo/ui';

/** Görselin adresi uygulamanızdan gelir. */
const picture = 'https://cdn.example.com/greenhouse.webp';

export default function Example() {
  return (
    <Card>
      <Stack gap="sm">
        <Image source={picture} alt="Two children in a greenhouse" />
        <Heading level={3}>In the greenhouse</Heading>
        <Text>Read a short story about plants.</Text>
      </Stack>
    </Card>
  );
}
