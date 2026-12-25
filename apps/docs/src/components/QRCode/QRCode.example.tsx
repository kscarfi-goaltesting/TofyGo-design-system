import { Card, CopyButton, Heading, QRCode, Stack, Text } from '@ds/ui';

export default function Example() {
  const code = 'RIVER 27';

  return (
    <Card>
      <Stack gap="sm" align="center">
        <Heading level={2} align="center">
          Join class 4A
        </Heading>
        <Text align="center">Open the camera and point it at the code.</Text>
        <QRCode value="https://example.com/join/4A" label="Scan to join class 4A" caption={code} size="lg" />
        <CopyButton value={code} label="Copy class code" />
      </Stack>
    </Card>
  );
}
