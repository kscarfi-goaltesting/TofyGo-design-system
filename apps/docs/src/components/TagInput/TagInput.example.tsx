import { useState } from 'react';
import { TagInput } from '@tofygo/ui';

export default function Example() {
  const [subjects, setSubjects] = useState(['Animals', 'Food']);
  return (
    <TagInput
      label="Subjects"
      description="Children see games about these."
      placeholder="Type a subject"
      suggestions={['Animals', 'Colours', 'Family', 'Food', 'Music', 'Sports', 'Weather']}
      max={5}
      value={subjects}
      onChange={setSubjects}
    />
  );
}
