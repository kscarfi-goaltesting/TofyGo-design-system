import { Textarea, TextField } from '@tofygo/ui';
import type { RuleExamples } from '../../doc.ts';

export default {
  'concrete-prompt': {
    do: <Textarea label="What did you see?" placeholder="I saw a…" />,
    dont: <Textarea label="Write something" />,
  },
  'room-for-answer': {
    do: <TextField label="Class name" defaultValue="Blue Whales" />,
    dont: <Textarea label="Class name" defaultValue="Blue Whales" />,
  },
  'limit-first': {
    do: <Textarea label="Note to the class" maxLength={80} defaultValue="Bring your passport on Friday." />,
    dont: <Textarea label="Note to the class" status="not-yet" message="Delete 8 characters." defaultValue="Bring your passport on Friday. We will visit the tower together and draw the old bridge." />,
  },
  'label-stays': {
    do: <Textarea label="What did you see?" defaultValue="A white cat" />,
    dont: <Textarea label="What did you see?" hideLabel defaultValue="A white cat" />,
  },
} satisfies RuleExamples;
