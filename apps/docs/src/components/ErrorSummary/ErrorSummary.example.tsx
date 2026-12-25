import { useRef, useState } from 'react';
import { Button, ErrorSummary, Stack, TextField, type TextFieldProps } from '@ds/ui';

/** Form bileşeni bunu kendisi yapar. Kendi form altyapın varsa listeyi böyle bağla. */
export default function Example() {
  const [values, setValues] = useState({ name: '', teacher: '' });
  const [asked, setAsked] = useState(false);
  const fields = { name: useRef<{ focus: () => void }>(null), teacher: useRef<{ focus: () => void }>(null) };

  const errors = [
    { name: 'name', label: 'Class name', message: values.name ? '' : 'Write a name.' },
    { name: 'teacher', label: 'Second teacher', message: values.teacher ? '' : 'Write one name.' },
  ].filter(({ message }) => asked && message);
  const field = (name: keyof typeof values): Partial<TextFieldProps> => {
    const error = errors.find((problem) => problem.name === name);
    return {
      ref: fields[name] as never,
      value: values[name],
      onChange: (value: string) => setValues((all) => ({ ...all, [name]: value })),
      ...(error && { status: 'danger', message: error.message }),
    };
  };
  return (
    <Stack align="stretch">
      <ErrorSummary errors={errors} onSelect={(name) => fields[name as keyof typeof fields].current?.focus()} />
      <TextField label="Class name" {...field('name')} />
      <TextField label="Second teacher" {...field('teacher')} />
      <Button onPress={() => setAsked(true)}>Save</Button>
    </Stack>
  );
}
