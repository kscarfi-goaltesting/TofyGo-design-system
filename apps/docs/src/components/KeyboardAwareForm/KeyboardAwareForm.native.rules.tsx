import type { ReactNode } from 'react';
import { AspectRatio, Button, KeyboardAwareForm, PageHeader, SafeAreaScreen, Surface, Text, TextField } from '@tofygo/ui';
import type { RuleExamples } from '../../doc.ts';

const Phone = ({ children }: { children: ReactNode }) => (
  <AspectRatio ratio="1:1">
    <SafeAreaScreen>{children}</SafeAreaScreen>
  </AspectRatio>
);
const Bar = ({ children }: { children: ReactNode }) => (
  <Surface tone="morning" padding="md">
    {children}
  </Surface>
);

export default {
  'button-in-footer': {
    do: (
      <Phone>
        <KeyboardAwareForm
          footer={
            <Bar>
              <Button fullWidth>Continue</Button>
            </Bar>
          }
        >
          <TextField label="Your name" />
        </KeyboardAwareForm>
      </Phone>
    ),
    dont: (
      <Phone>
        <KeyboardAwareForm>
          <TextField label="Your name" />
          <TextField label="City" />
          <Button fullWidth>Continue</Button>
        </KeyboardAwareForm>
      </Phone>
    ),
  },
  'title-outside': {
    do: (
      <Phone>
        <PageHeader title="New class" />
        <KeyboardAwareForm>
          <TextField label="Class name" />
        </KeyboardAwareForm>
      </Phone>
    ),
    dont: (
      <Phone>
        <KeyboardAwareForm>
          <TextField label="Class name" />
          <PageHeader title="New class" />
        </KeyboardAwareForm>
      </Phone>
    ),
  },
  'only-action-in-footer': {
    do: (
      <Phone>
        <KeyboardAwareForm
          footer={
            <Bar>
              <Button fullWidth>Save</Button>
            </Bar>
          }
        >
          <TextField label="Class name" description="Children see this name." />
        </KeyboardAwareForm>
      </Phone>
    ),
    dont: (
      <Phone>
        <KeyboardAwareForm
          footer={
            <Bar>
              <Text>Children see this name. You can change it later in settings.</Text>
              <Button fullWidth>Save</Button>
            </Bar>
          }
        >
          <TextField label="Class name" />
        </KeyboardAwareForm>
      </Phone>
    ),
  },
} satisfies RuleExamples;
