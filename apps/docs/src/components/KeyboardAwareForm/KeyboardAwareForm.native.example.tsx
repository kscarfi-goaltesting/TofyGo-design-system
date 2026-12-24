import { useState } from 'react';
import { Button, KeyboardAwareForm, PageHeader, SafeAreaScreen, Surface, TextField } from '@tofygo/ui';

export default function Example() {
  const [name, setName] = useState('');
  return (
    <SafeAreaScreen>
      <PageHeader title="New class" onBack={() => {}} />
      <KeyboardAwareForm
        footer={
          <Surface padding="md">
            <Button fullWidth onPress={() => setName('')}>
              Create class
            </Button>
          </Surface>
        }
      >
        <TextField label="Class name" value={name} onChange={setName} />
        <TextField label="School" />
      </KeyboardAwareForm>
    </SafeAreaScreen>
  );
}
