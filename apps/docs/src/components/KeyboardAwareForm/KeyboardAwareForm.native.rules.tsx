import type { ReactNode } from 'react';
import { ActionBar, AspectRatio, Button, KeyboardAwareForm, PageHeader, SafeAreaScreen, Surface, Text, TextField } from '@tofygo/ui';
import type { RuleExamples } from '../../doc.ts';

const Phone = ({ children }: { children: ReactNode }) => (
  <AspectRatio ratio="1:1">
    <SafeAreaScreen>{children}</SafeAreaScreen>
  </AspectRatio>
);

export default {
  'button-in-footer': {
    do: (
      <Phone>
        <KeyboardAwareForm
          footer={
            <ActionBar>
              <Button fullWidth>Continue</Button>
            </ActionBar>
          }
        >
          <TextField label="Write the word" />
        </KeyboardAwareForm>
      </Phone>
    ),
    dont: (
      <Phone>
        <KeyboardAwareForm>
          <TextField label="Write the word" />
          <TextField label="Write one more" />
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
            <ActionBar>
              <Button fullWidth>Save</Button>
            </ActionBar>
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
            <Surface tone="morning" padding="md">
              <Text>Children see this name. You can change it later in settings.</Text>
              <Button fullWidth>Save</Button>
            </Surface>
          }
        >
          <TextField label="Class name" />
        </KeyboardAwareForm>
      </Phone>
    ),
  },
} satisfies RuleExamples;
