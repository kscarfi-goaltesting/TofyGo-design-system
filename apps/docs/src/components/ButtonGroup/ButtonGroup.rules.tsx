import { EditIcon, ListenIcon, MinusIcon, PlusIcon, SettingsIcon, ShareIcon, TrashIcon } from '@ds/icons';
import { Button, ButtonGroup, SegmentedControl, Stack } from '@ds/ui';
import type { RuleExamples } from '../../doc.ts';

export default {
  'same-thing': {
    do: (
      <ButtonGroup label="Text size" size="md">
        <Button variant="secondary" icon={MinusIcon}>
          Smaller
        </Button>
        <Button variant="secondary" icon={PlusIcon}>
          Bigger
        </Button>
      </ButtonGroup>
    ),
    dont: (
      <ButtonGroup label="Story" size="md">
        <Button variant="secondary" icon={ListenIcon}>
          Listen
        </Button>
        <Button variant="secondary" icon={SettingsIcon}>
          Settings
        </Button>
      </ButtonGroup>
    ),
  },
  'one-main': {
    do: (
      <ButtonGroup label="Story" layout="spaced">
        <Button>Read</Button>
        <Button variant="secondary">Listen</Button>
      </ButtonGroup>
    ),
    dont: (
      <ButtonGroup label="Story" layout="spaced">
        <Button>Read</Button>
        <Button>Listen</Button>
      </ButtonGroup>
    ),
  },
  'not-a-choice': {
    do: (
      <SegmentedControl
        label="Speed"
        options={[
          { value: 'slow', label: 'Slow' },
          { value: 'normal', label: 'Normal' },
        ]}
      />
    ),
    dont: (
      <ButtonGroup label="Speed" size="md">
        <Button variant="secondary">Slow</Button>
        <Button variant="secondary">Normal</Button>
      </ButtonGroup>
    ),
  },
  'delete-apart': {
    do: (
      <Stack direction="horizontal" gap="md" wrap>
        <ButtonGroup label="Word list">
          <Button variant="secondary" icon={EditIcon}>
            Edit
          </Button>
          <Button variant="secondary" icon={ShareIcon}>
            Share
          </Button>
        </ButtonGroup>
        <Button variant="danger" icon={TrashIcon}>
          Delete list
        </Button>
      </Stack>
    ),
    dont: (
      <ButtonGroup label="Word list">
        <Button variant="secondary" icon={EditIcon}>
          Edit
        </Button>
        <Button variant="danger" icon={TrashIcon}>
          Delete list
        </Button>
      </ButtonGroup>
    ),
  },
} satisfies RuleExamples;
