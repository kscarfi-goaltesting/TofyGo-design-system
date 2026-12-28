import { Button, Form, Grid, TextField } from '@ds/ui';
import type { RuleExamples } from '../../doc.ts';
import { ClassForm } from './ClassForm.tsx';

const none = () => {};
const name = <TextField label="Class name" name="name" defaultValue="Blue Whales" />;

export default {
  'button-open': {
    do: <ClassForm errors={{ name: 'Write a name.', level: 'Pick a level.' }} />,
    dont: <ClassForm actions={<Button disabled>Save the class</Button>} />,
  },
  'one-column': {
    do: (
      <Form label="New class" onSubmit={none} actions={<Button submit>Save the class</Button>}>
        {name}
        <TextField label="Room" />
      </Form>
    ),
    dont: (
      <Form label="New class" onSubmit={none} actions={<Button submit>Save the class</Button>}>
        <Grid itemWidth="xs" gap="xs">
          {name}
          <TextField label="Room" />
        </Grid>
      </Form>
    ),
  },
  'short-button': {
    do: (
      <Form label="New class" onSubmit={none} actions={<Button submit>Save the class</Button>}>
        {name}
      </Form>
    ),
    dont: (
      <Form label="New class" onSubmit={none} actions={<Button submit>Submit</Button>}>
        {name}
      </Form>
    ),
  },
  'mark-optional': {
    do: (
      <Form label="New class" onSubmit={none} actions={<Button submit>Save the class</Button>}>
        {name}
        <TextField label="Room" optional />
      </Form>
    ),
    dont: (
      <Form label="New class" onSubmit={none} actions={<Button submit>Save the class</Button>}>
        <TextField label="Class name *" defaultValue="Blue Whales" />
        <TextField label="Room" />
      </Form>
    ),
  },
} satisfies RuleExamples;
