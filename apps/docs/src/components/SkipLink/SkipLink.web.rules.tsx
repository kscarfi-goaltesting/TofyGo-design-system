import { Button, OverlayPreview, SkipLink, Stack, Text } from '@tofygo/ui';
import type { RuleExamples } from '../../doc.ts';

const menu = (
  <Stack direction="horizontal" gap="xs">
    <Button size="md" variant="quiet">
      Home
    </Button>
    <Button size="md" variant="quiet">
      Games
    </Button>
  </Stack>
);

export default {
  'first': {
    do: (
      <OverlayPreview>
        <Stack gap="xs" align="start">
          <SkipLink href="#content" />
          {menu}
        </Stack>
      </OverlayPreview>
    ),
    dont: (
      <OverlayPreview>
        <Stack gap="xs" align="start">
          {menu}
          <SkipLink href="#content" />
        </Stack>
      </OverlayPreview>
    ),
  },
  'visible': {
    do: (
      <OverlayPreview>
        <SkipLink href="#content" />
      </OverlayPreview>
    ),
    dont: <Text tone="soft">The focus is somewhere here.</Text>,
  },
  'where': {
    do: (
      <OverlayPreview>
        <SkipLink href="#content">Skip to the report</SkipLink>
      </OverlayPreview>
    ),
    dont: (
      <OverlayPreview>
        <SkipLink href="#content">Skip</SkipLink>
      </OverlayPreview>
    ),
  },
} satisfies RuleExamples;
