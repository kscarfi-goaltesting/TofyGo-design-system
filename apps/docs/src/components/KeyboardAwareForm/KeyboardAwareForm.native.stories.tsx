import { ActionBar, Button, KeyboardAwareForm, PageHeader, PasswordField, SafeAreaScreen, TextField } from '@tofygo/ui';
import type { Meta, StoryObj } from '../../story.ts';

const save = (label: string) => (
  <ActionBar testID="footer">
    <Button fullWidth>{label}</Button>
  </ActionBar>
);

const meta = {
  id: 'keyboard-aware-form',
  title: 'Bileşenler/Form/KeyboardAwareForm',
  component: KeyboardAwareForm,
  args: { children: <TextField label="Write the word" lang="en" />, footer: save('Continue') },
  render: (args) => (
    <SafeAreaScreen>
      <PageHeader title="Listen and write" onBack={() => {}} />
      <KeyboardAwareForm {...args} />
    </SafeAreaScreen>
  ),
  parameters: { bleed: true },
} satisfies Meta<typeof KeyboardAwareForm>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
/** Uzun formda odaktaki alan klavyenin ve butonun üstüne kayar. */
export const Overview: Story = {
  render: () => (
    <SafeAreaScreen>
      <PageHeader title="New class" onBack={() => {}} />
      <KeyboardAwareForm footer={save('Create class')}>
        <TextField label="Class name" description="Children see this name." />
        <TextField label="School" />
        <TextField label="City" />
        <TextField label="Teacher" />
        <TextField label="Email" />
        <PasswordField label="Password" />
      </KeyboardAwareForm>
    </SafeAreaScreen>
  ),
  parameters: { audience: 'adult' },
};
export const WithoutFooter: Story = { args: { footer: undefined } };
