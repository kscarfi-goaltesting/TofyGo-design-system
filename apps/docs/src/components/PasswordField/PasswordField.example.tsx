import { useState } from 'react';
import { Button, PasswordField, Stack } from '@tofygo/ui';

export default function Example({ onSave }: { onSave?: (password: string) => void }) {
  const [text, setText] = useState('');
  const rules = [
    { id: 'length', label: 'At least 10 letters', met: text.length >= 10 },
    { id: 'number', label: 'One number', met: /\d/.test(text) },
  ];
  const ready = rules.every((rule) => rule.met);
  const save = () => ready && onSave?.(text);
  return (
    <Stack gap="md" align="stretch">
      <PasswordField label="New password" purpose="new" value={text} onChange={setText} rules={rules} onSubmit={save} />
      <Button disabled={!ready} onPress={save}>
        Save password
      </Button>
    </Stack>
  );
}
