import { useState } from 'react';
import { ActionBar, Button, KeyboardAwareForm, PageHeader, SafeAreaScreen, TextField } from '@tofygo/ui';

export default function Example() {
  const [name, setName] = useState('');
  return (
    <SafeAreaScreen>
      <PageHeader title="New class" onBack={() => {}} />
      <KeyboardAwareForm
        footer={
          <ActionBar>
            <Button fullWidth onPress={() => setName('')}>
              Create class
            </Button>
          </ActionBar>
        }
      >
        <TextField label="Class name" value={name} onChange={setName} />
        <TextField label="School" />
      </KeyboardAwareForm>
    </SafeAreaScreen>
  );
}
