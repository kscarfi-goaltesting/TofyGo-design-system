import { useState } from 'react';
import { Button, Card, Form, Grid, Stack, TextField } from '@ds/ui';
import type { Meta, StoryObj } from '../../story.ts';
import { ClassForm } from './ClassForm.tsx';

const meta = {
  id: 'form',
  title: 'Bileşenler/Form/Form',
  component: Form,
  parameters: { audience: 'adult' },
  args: {
    label: 'New class',
    children: <TextField label="Class name" name="name" />,
    onSubmit: () => {},
    actions: <Button submit>Save the class</Button>,
  },
} satisfies Meta<typeof Form>;
export default meta;
type Story = StoryObj<typeof meta>;

const later = (after: number) => new Promise<void>((resolve) => setTimeout(resolve, after));
const errors = { name: 'Write a name.', level: 'Pick a level.' };

/** Boşken bas: iki alan da ne istediğini söyler, odak listeye gider. */
export const Default: Story = { render: (args) => <ClassForm {...args} /> };
/** Sayfa sunucunun cevabıyla açılmış: hatalar yerinde, odak oynamaz. Alanı doldurunca hatası kalkar. */
export const Danger: Story = { render: () => <ClassForm errors={errors} phase="failed" failedMessage="Not saved. Fix two things and try again." /> };
/** Kayıt sürüyor: buton bekler, alanlar açık kalır. */
export const Loading: Story = { render: () => <ClassForm name="Blue Whales" level="movers" phase="saving" /> };
/** Kaydedildi. */
export const Done: Story = { render: () => <ClassForm name="Blue Whales" level="movers" phase="saved" /> };

/** Kaydet: bir süre sürer, ilkinde olmaz, ikincisinde kaydeder. Sonra bir şey yaz: söz kalkar. */
export const Saving: Story = {
  render: function Render() {
    const [tries, setTries] = useState(0);
    const save = async () => {
      await later(1200);
      setTries(tries + 1);
      if (tries === 0) return { name: 'You already have a class with this name.' };
      return undefined;
    };
    return <ClassForm name="Blue Whales" level="movers" onSubmit={save} />;
  },
};

/** Boş, hatalı, kaydedilen form; yanında vazgeçme butonu. */
export const Overview: Story = {
  render: () => (
    <Grid itemWidth="md" gap="lg">
      <Card>
        <ClassForm
          actions={
            <>
              <Button submit>Save the class</Button>
              <Button variant="quiet">Not now</Button>
            </>
          }
        />
      </Card>
      <Card>
        <ClassForm errors={errors} />
      </Card>
      <Card>
        <Stack align="stretch">
          <ClassForm name="Blue Whales" level="movers" phase="saved" />
        </Stack>
      </Card>
    </Grid>
  ),
};
