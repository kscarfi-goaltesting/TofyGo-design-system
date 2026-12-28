import { ArchiveIcon, DocumentIcon, ListIcon, SendIcon } from '@ds/icons';
import { AlertDialog, List, ListItem, OverlayPreview, Toast, type AlertDialogProps } from '@ds/ui';
import type { RuleExamples } from '../../doc.ts';

const none = () => {};
const draw = (props: Partial<AlertDialogProps>) => (
  <OverlayPreview>
    <AlertDialog open onOpenChange={none} onConfirm={none} title="Delete Class 4B?" description="Its reports are deleted too." confirmLabel="Delete class" cancelLabel="Keep class" {...props} />
  </OverlayPreview>
);
const send = { title: 'Send the report now?', description: 'Parents get it today. You cannot take it back.', confirmLabel: 'Send report', confirmIcon: SendIcon, cancelLabel: 'Not now' };

export default {
  'say-what': {
    do: draw({}),
    dont: draw({ title: 'Are you sure?', description: 'Please confirm.', confirmLabel: 'Yes', cancelLabel: 'Cancel' }),
  },
  'name-the-loss': {
    do: draw({
      description: 'These go with it. They cannot come back.',
      children: (
        <List label="What is deleted">
          <ListItem title="12 reports" icon={DocumentIcon} />
          <ListItem title="3 word lists" icon={ListIcon} />
        </List>
      ),
    }),
    dont: draw({ description: 'This action cannot be undone.' }),
  },
  'red-means-gone': {
    do: draw({ ...send, tone: 'default' }),
    dont: draw(send),
  },
  'undo-first': {
    do: <Toast title="Class 4B is archived" action={{ label: 'Bring it back', onPress: none }} onClose={none} />,
    dont: draw({ tone: 'default', title: 'Archive Class 4B?', description: 'You can bring it back later.', confirmLabel: 'Archive class', confirmIcon: ArchiveIcon, cancelLabel: 'Cancel' }),
  },
} satisfies RuleExamples;
