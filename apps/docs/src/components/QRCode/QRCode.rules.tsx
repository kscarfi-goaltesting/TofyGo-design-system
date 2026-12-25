import { Button, Card, Heading, QRCode, Stack, Text } from '@ds/ui';
import type { RuleExamples } from '../../doc.ts';

const link = 'https://example.com/join/4A';
const label = 'Scan to join class 4A';

export default {
  'short-link': {
    do: <QRCode value={link} label={label} caption="RIVER 27" />,
    dont: <QRCode value={`${link}?source=poster&medium=print&campaign=autumn-week-one&school=example-primary-school&teacher=example&class=4A&code=RIVER27&return=https://example.com/home`} label={label} caption="RIVER 27" />,
  },
  'with-caption': {
    do: <QRCode value={link} label={label} caption="RIVER 27" size="sm" />,
    dont: <QRCode value={link} label={label} size="sm" />,
  },
  'say-what': {
    do: (
      <Card>
        <Stack gap="sm" align="center">
          <Heading level={3} align="center">
            Join class 4A
          </Heading>
          <QRCode value={link} label={label} caption="RIVER 27" size="sm" />
          <Text size="helper" align="center">
            Open the camera and point it at the code.
          </Text>
        </Stack>
      </Card>
    ),
    dont: (
      <Card>
        <Stack gap="sm" align="center">
          <QRCode value={link} label={label} caption="RIVER 27" size="sm" />
        </Stack>
      </Card>
    ),
  },
  'same-phone': {
    do: (
      <Card>
        <Stack gap="sm">
          <Heading level={3}>Read the report in the app</Heading>
          <Button>Open the app</Button>
        </Stack>
      </Card>
    ),
    dont: (
      <Card>
        <Stack gap="sm">
          <Heading level={3}>Read the report in the app</Heading>
          <QRCode value="https://example.com/app" label="Scan to get the app" size="sm" />
        </Stack>
      </Card>
    ),
  },
} satisfies RuleExamples;
