import { CopyButton, Stack, Text } from '@ds/ui';

export default function Example() {
  const code = 'RIVER 27';

  return (
    <Stack gap="md">
      <Stack gap="xs">
        <Text tone="soft">Class code</Text>
        <Stack direction="horizontal" gap="xs" align="center">
          <Text size="question">{code}</Text>
          <CopyButton iconOnly value={code} label="Copy class code" />
        </Stack>
      </Stack>
      <CopyButton value="https://example.com/join/4A" label="Copy invite link" />
    </Stack>
  );
}
