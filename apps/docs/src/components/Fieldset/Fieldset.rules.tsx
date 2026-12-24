import { Fieldset, TextField } from '@tofygo/ui';
import type { RuleExamples } from '../../doc.ts';

export default {
  'short-legend': {
    do: (
      <Fieldset legend="Your child">
        <TextField label="First name" />
        <TextField label="School" />
      </Fieldset>
    ),
    dont: (
      <Fieldset legend="Information about your child">
        <TextField label="Your child's first name" />
        <TextField label="Your child's school" />
      </Fieldset>
    ),
  },
  'one-topic': {
    do: (
      <Fieldset legend="Your child">
        <TextField label="First name" />
      </Fieldset>
    ),
    dont: (
      <Fieldset legend="Details">
        <TextField label="First name" />
        <TextField label="Card number" />
      </Fieldset>
    ),
  },
  'say-why-closed': {
    do: (
      <Fieldset legend="Class" description="Your school fills this in." disabled>
        <TextField label="Class name" defaultValue="Class 4A" />
      </Fieldset>
    ),
    dont: (
      <Fieldset legend="Class" disabled>
        <TextField label="Class name" defaultValue="Class 4A" />
      </Fieldset>
    ),
  },
} satisfies RuleExamples;
