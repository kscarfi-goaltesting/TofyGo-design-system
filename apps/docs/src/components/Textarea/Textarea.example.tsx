import { useState } from 'react';
import { Button, Stack, Textarea } from '@tofygo/ui';

const sentences = (text: string) => text.split(/[.!?]+/).filter((part) => part.trim() !== '').length;

export default function Example() {
  const [story, setStory] = useState('');
  const [checked, setChecked] = useState(false);
  const enough = sentences(story) >= 2;

  return (
    <Stack gap="md">
      <Textarea
        label="What did you see?"
        description="Two sentences are enough."
        placeholder="I saw a…"
        lang="en"
        maxLength={200}
        value={story}
        onChange={(text) => {
          setStory(text);
          setChecked(false);
        }}
        status={checked ? (enough ? 'correct' : 'not-yet') : 'default'}
        message={checked ? (enough ? 'Your story has two sentences.' : 'Add one more sentence.') : undefined}
      />
      <Button onPress={() => setChecked(true)} fullWidth>
        Check
      </Button>
    </Stack>
  );
}
