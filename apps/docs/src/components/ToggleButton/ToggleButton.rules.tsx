import { RetryIcon, SlowIcon, SpeedIcon, SubtitlesIcon } from '@ds/icons';
import { Button, SegmentedControl, Stack, ToggleButton } from '@ds/ui';
import type { RuleExamples } from '../../doc.ts';

export default {
  'name-stays': {
    do: (
      <ToggleButton icon={SubtitlesIcon} defaultSelected>
        Captions
      </ToggleButton>
    ),
    dont: (
      <ToggleButton icon={SubtitlesIcon} defaultSelected>
        Hide captions
      </ToggleButton>
    ),
  },
  'icon-changes': {
    do: (
      <Stack direction="horizontal" gap="xs" wrap>
        <ToggleButton size="md" icon={SlowIcon}>
          Slow
        </ToggleButton>
        <ToggleButton size="md" icon={SlowIcon} defaultSelected>
          Slow
        </ToggleButton>
      </Stack>
    ),
    dont: (
      <Stack direction="horizontal" gap="xs" wrap>
        <ToggleButton size="md" icon={SlowIcon}>
          Slow
        </ToggleButton>
        <ToggleButton size="md" icon={SlowIcon} selectedIcon={SlowIcon} defaultSelected>
          Slow
        </ToggleButton>
      </Stack>
    ),
  },
  'one-of-many': {
    do: (
      <SegmentedControl
        label="Speed"
        options={[
          { value: 'slow', label: 'Slow' },
          { value: 'fast', label: 'Fast' },
        ]}
      />
    ),
    dont: (
      <Stack direction="horizontal" gap="xs" wrap>
        <ToggleButton size="md" icon={SlowIcon} defaultSelected>
          Slow
        </ToggleButton>
        <ToggleButton size="md" icon={SpeedIcon} defaultSelected>
          Fast
        </ToggleButton>
      </Stack>
    ),
  },
  'not-an-action': {
    do: (
      <Button variant="secondary" icon={RetryIcon}>
        Start again
      </Button>
    ),
    dont: (
      <ToggleButton icon={RetryIcon} defaultSelected>
        Start again
      </ToggleButton>
    ),
  },
} satisfies RuleExamples;
