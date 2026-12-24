import { Button, OverlayPreview, Popover, Text } from '@tofygo/ui';
import type { RuleExamples } from '../../doc.ts';

const trigger = <Button variant="secondary">Suitcase</Button>;

export default {
  'little': {
    do: (
      <OverlayPreview>
        <Popover open trigger={trigger} title="Suitcase">
          <Text>You put your clothes in it.</Text>
        </Popover>
      </OverlayPreview>
    ),
    dont: (
      <OverlayPreview>
        <Popover open trigger={trigger} title="Suitcase">
          <Text>A suitcase is a kind of bag. It has a handle and four sides. People take it on long trips. Some have wheels, and some do not.</Text>
        </Popover>
      </OverlayPreview>
    ),
  },
  'title': {
    do: (
      <OverlayPreview>
        <Popover open trigger={trigger} title="Suitcase">
          <Text>You put your clothes in it.</Text>
        </Popover>
      </OverlayPreview>
    ),
    dont: (
      <OverlayPreview>
        <Popover open trigger={trigger} title="Info">
          <Text>You put your clothes in it.</Text>
        </Popover>
      </OverlayPreview>
    ),
  },
  'no-second': {
    do: (
      <OverlayPreview>
        <Popover open trigger={trigger} title="Suitcase">
          <Text>You put your clothes in it.</Text>
        </Popover>
      </OverlayPreview>
    ),
    dont: (
      <OverlayPreview>
        <Popover open trigger={trigger} title="Suitcase">
          <Text>You put your clothes in it.</Text>
          <Button variant="secondary" size="md">
            More words
          </Button>
        </Popover>
      </OverlayPreview>
    ),
  },
} satisfies RuleExamples;
