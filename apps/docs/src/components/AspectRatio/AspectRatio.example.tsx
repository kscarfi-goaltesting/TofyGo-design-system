import { AspectRatio, Stack, Surface, Text } from '@ds/ui';

export default function Example() {
  return (
    <Stack gap="xs">
      <AspectRatio ratio="16:9">
        <Surface tone="calm" emblem="bottom-right" rounded>
          <Text size="word">Istanbul</Text>
        </Surface>
      </AspectRatio>
      <Text tone="soft">Two stops from here.</Text>
    </Stack>
  );
}
