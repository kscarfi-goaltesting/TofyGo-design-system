import type { ReactNode } from 'react';
import { CloseIcon, TrashIcon } from '@tofygo/icons';
import { Button, Dialog, Heading, IconButton, OverlayPreview, Stack, Surface, Text } from '@tofygo/ui';
import type { RuleExamples } from '../../doc.ts';

const draw = (title: string, description: string, actions: ReactNode) => (
  <OverlayPreview>
    <Dialog open size="sm" onOpenChange={() => {}} title={title} description={description} actions={actions} />
  </OverlayPreview>
);
const keep = (
  <Button key="keep" variant="secondary" size="md">
    Keep class
  </Button>
);
const remove = (
  <Button key="remove" variant="critical" size="md" icon={TrashIcon}>
    Delete class
  </Button>
);

export default {
  'say-what': {
    do: draw('Delete Class 4B?', 'Its reports are deleted too.', [keep, remove]),
    dont: draw('Are you sure?', 'This action cannot be undone.', [
      <Button key="no" variant="secondary" size="md">
        No
      </Button>,
      <Button key="yes" size="md">
        Yes
      </Button>,
    ]),
  },
  'two-actions': {
    do: draw('Delete Class 4B?', 'Its reports are deleted too.', [keep, remove]),
    dont: draw('What to do with Class 4B?', 'Choose one.', [
      <Button key="hide" variant="secondary" size="md">
        Hide
      </Button>,
      <Button key="move" variant="secondary" size="md">
        Move
      </Button>,
      <Button key="copy" variant="secondary" size="md">
        Copy
      </Button>,
      <Button key="delete" variant="critical" size="md">
        Delete
      </Button>,
    ]),
  },
  'child-leaves': {
    do: (
      <Surface tone="paper" padding="md" rounded>
        <Stack gap="md">
          <IconButton icon={CloseIcon} label="Back to the map" />
          <Heading level={3} size="card">
            Istanbul is waiting here.
          </Heading>
          <Text>Your steps stay on the map.</Text>
        </Stack>
      </Surface>
    ),
    dont: draw('Are you sure you want to leave?', 'You did not finish.', [
      <Button key="leave" variant="secondary" size="md">
        Leave
      </Button>,
      <Button key="stay" size="md">
        Stay
      </Button>,
    ]),
  },
} satisfies RuleExamples;
