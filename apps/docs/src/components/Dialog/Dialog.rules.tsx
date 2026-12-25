import type { ReactNode } from 'react';
import { CloseIcon } from '@ds/icons';
import { Button, Dialog, Heading, IconButton, OverlayPreview, Stack, Surface, Text, TextField } from '@ds/ui';
import type { RuleExamples } from '../../doc.ts';

const draw = (title: string, actions: ReactNode, description?: string) => (
  <OverlayPreview>
    <Dialog open size="sm" onOpenChange={() => {}} title={title} description={description} actions={actions}>
      {!description && <TextField label="Class name" defaultValue="Class 4B" />}
    </Dialog>
  </OverlayPreview>
);
const cancel = (
  <Button key="cancel" variant="secondary" size="md">
    Cancel
  </Button>
);
const save = (
  <Button key="save" size="md">
    Save name
  </Button>
);

export default {
  'say-what': {
    do: draw('New name for Class 4B', [cancel, save]),
    dont: draw(
      'Edit',
      <Button size="md">OK</Button>,
    ),
  },
  'two-actions': {
    do: draw('New name for Class 4B', [cancel, save]),
    dont: draw('What to do with Class 4B?', [
      <Button key="hide" variant="secondary" size="md">
        Hide
      </Button>,
      <Button key="move" variant="secondary" size="md">
        Move
      </Button>,
      <Button key="copy" variant="secondary" size="md">
        Copy
      </Button>,
      <Button key="print" variant="secondary" size="md">
        Print
      </Button>,
    ], 'Choose one.'),
  },
  'child-leaves': {
    do: (
      <Surface tone="record" padding="md" rounded>
        <Stack gap="md">
          <IconButton icon={CloseIcon} label="Back to the map" />
          <Heading level={3} size="card">
            Istanbul is waiting here.
          </Heading>
          <Text>Your steps stay on the map.</Text>
        </Stack>
      </Surface>
    ),
    dont: draw('Are you sure you want to leave?', [
      <Button key="leave" variant="secondary" size="md">
        Leave
      </Button>,
      <Button key="stay" size="md">
        Stay
      </Button>,
    ], 'You did not finish.'),
  },
} satisfies RuleExamples;
