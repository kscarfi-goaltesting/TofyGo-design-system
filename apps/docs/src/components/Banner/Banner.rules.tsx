import { WifiOffIcon } from '@tofygo/icons';
import { Banner, Button, Heading, Stack, Surface } from '@tofygo/ui';
import type { ReactNode } from 'react';
import type { RuleExamples } from '../../doc.ts';

/** Şerit kendi başına değil, sayfanın üstünde görünür. */
const Page = ({ children }: { children: ReactNode }) => (
  <Surface rounded>
    {children}
    <Stack padding="md">
      <Heading level={3} size="card">
        Choose a city
      </Heading>
    </Stack>
  </Surface>
);

export default {
  'what-works': {
    do: (
      <Page>
        <Banner icon={WifiOffIcon} title="No internet right now" description="Lessons on this phone still work." />
      </Page>
    ),
    dont: (
      <Page>
        <Banner icon={WifiOffIcon} title="Connection failed" />
      </Page>
    ),
  },
  'no-selling': {
    do: (
      <Page>
        <Banner
          tone="not-yet"
          title="A new version is ready"
          action={
            <Button variant="quiet" size="sm">
              Update
            </Button>
          }
        />
      </Page>
    ),
    dont: (
      <Page>
        <Banner
          title="Get all 14 cities today"
          action={
            <Button variant="accent" size="sm">
              Upgrade
            </Button>
          }
        />
      </Page>
    ),
  },
  'one-at-a-time': {
    do: (
      <Page>
        <Banner icon={WifiOffIcon} title="No internet right now" onClose={() => {}} />
      </Page>
    ),
    dont: (
      <Page>
        <Banner icon={WifiOffIcon} title="No internet right now" onClose={() => {}} />
        <Banner tone="not-yet" title="A new version is ready" onClose={() => {}} />
      </Page>
    ),
  },
} satisfies RuleExamples;
