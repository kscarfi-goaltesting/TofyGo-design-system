import { useState } from 'react';
import { Button, ErrorSummary, Form, Grid, Stack, TextField } from '@ds/ui';
import type { Meta, StoryObj } from '../../story.ts';
import { errors } from './errors.ts';

const meta = {
  id: 'error-summary',
  title: 'Bileşenler/Form/ErrorSummary',
  component: ErrorSummary,
  parameters: { audience: 'adult' },
  args: { errors: errors.slice(0, 2), onSelect: () => {} },
} satisfies Meta<typeof ErrorSummary>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
/** Sınıf dolu: düzeltilecek bir alan yok. O satır başta durur ve basılmaz. */
export const WithoutField: Story = {
  args: { errors: [{ name: 'seats', message: 'This class is full. Ask your school for more seats.', hasField: false }, ...errors.slice(0, 2)] },
};
/** Satıra bas, alanı doldur: satır yerinde yeşile döner, sayı azalır. Kaydedince liste kalkar. */
export const Fixing: Story = {
  render: function Render() {
    const [name, setName] = useState('');
    const [teacher, setTeacher] = useState('');
    const missing = () => ({ name: name ? undefined : 'Write a name.', teacher: teacher ? undefined : 'Write one name.' });
    return (
      <Form label="New class" validate={missing} onSubmit={() => {}} actions={<Button submit>Save</Button>}>
        <TextField label="Class name" name="name" value={name} onChange={setName} />
        <TextField label="Second teacher" name="teacher" value={teacher} onChange={setTeacher} />
      </Form>
    );
  },
};

/** Kısa ve uzun cümle, düzelen satır, hepsi düzelen liste, alanı olmayan satır, uygulamanın kendi başlığı. */
export const Overview: Story = {
  render: () => (
    <Grid itemWidth="md" gap="lg">
      <Stack align="stretch">
        <ErrorSummary errors={errors.map((error, index) => ({ ...error, fixed: index === 0 }))} onSelect={() => {}} />
      </Stack>
      <Stack align="stretch">
        <ErrorSummary errors={errors.slice(0, 2).map((error) => ({ ...error, fixed: true }))} onSelect={() => {}} />
      </Stack>
      <Stack align="stretch">
        <ErrorSummary
          title="Two rows of the list need another look"
          errors={[
            { name: 'row-4', label: 'Row 4', message: 'The email address has a space in it. Write it again without the space.' },
            { name: 'row-9', label: 'Row 9', message: 'Two students have the same class number.' },
          ]}
          onSelect={() => {}}
        />
      </Stack>
      <Stack align="stretch">
        <ErrorSummary errors={[{ name: 'seats', message: 'This class is full. Ask your school for more seats.' }]} />
      </Stack>
    </Grid>
  ),
};
