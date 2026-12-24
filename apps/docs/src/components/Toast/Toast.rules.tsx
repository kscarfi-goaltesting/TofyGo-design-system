import { FeedbackBar, Stack, TextField, Toast } from '@tofygo/ui';
import type { RuleExamples } from '../../doc.ts';

const close = () => {};

export default {
  'short': {
    do: <Toast tone="correct" title="Report saved" onClose={close} />,
    dont: <Toast tone="correct" title="Your report was saved successfully" description="You can now find it in the list of reports on the page of your class. Open the page and choose the week." onClose={close} />,
  },
  'not-an-error': {
    do: <TextField label="Class name" status="not-yet" message="Write a name first" />,
    dont: (
      <Stack>
        <Toast tone="not-yet" title="The form is not ready" onClose={close} />
        <TextField label="Class name" />
      </Stack>
    ),
  },
  'not-for-answers': {
    do: <FeedbackBar kind="correct" onAction={close} />,
    dont: <Toast tone="correct" title="Correct!" onClose={close} />,
  },
} satisfies RuleExamples;
