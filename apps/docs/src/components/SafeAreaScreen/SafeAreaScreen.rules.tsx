import type { ReactNode } from 'react';
import { AspectRatio, Button, Card, Heading, PageHeader, SafeAreaScreen, Surface, Text } from '@ds/ui';
import type { RuleExamples } from '../../doc.ts';

const Phone = ({ children }: { children: ReactNode }) => <AspectRatio ratio="1:1">{children}</AspectRatio>;

export default {
  'one-screen': {
    do: (
      <Phone>
        <SafeAreaScreen>
          <PageHeader title="My passport" onBack={() => {}} />
          <Card>
            <Text>Three stamps.</Text>
          </Card>
        </SafeAreaScreen>
      </Phone>
    ),
    dont: (
      <Phone>
        <SafeAreaScreen>
          <PageHeader title="My passport" onBack={() => {}} />
          <SafeAreaScreen>
            <Card>
              <Text>Three stamps.</Text>
            </Card>
          </SafeAreaScreen>
        </SafeAreaScreen>
      </Phone>
    ),
  },
  'color-to-the-edge': {
    do: (
      <Phone>
        <SafeAreaScreen tone="brand" emblem="bottom-right">
          <Heading level={1} size="title">Istanbul</Heading>
          <Button>Start</Button>
        </SafeAreaScreen>
      </Phone>
    ),
    dont: (
      <Phone>
        <SafeAreaScreen>
          <Surface tone="brand" rounded>
            <Heading level={1} size="title">Istanbul</Heading>
            <Button>Start</Button>
          </Surface>
        </SafeAreaScreen>
      </Phone>
    ),
  },
  'one-emblem': {
    do: (
      <Phone>
        <SafeAreaScreen emblem="top-right">
          <PageHeader title="Hi, Deniz!" />
        </SafeAreaScreen>
      </Phone>
    ),
    dont: (
      <Phone>
        <SafeAreaScreen emblem="top-right">
          <PageHeader title="Hi, Deniz!" />
          <Surface tone="calm" emblem="bottom-right" rounded>
            <Text>Four words.</Text>
          </Surface>
        </SafeAreaScreen>
      </Phone>
    ),
  },
} satisfies RuleExamples;
