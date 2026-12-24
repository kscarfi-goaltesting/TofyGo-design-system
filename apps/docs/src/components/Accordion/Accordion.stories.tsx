import { accordionSizes } from '@tofygo/core';
import { BookIcon, ClockIcon, LockIcon, MicrophoneIcon } from '@tofygo/icons';
import { Accordion, Card, Grid } from '@tofygo/ui';
import type { Meta, StoryObj } from '../../story.ts';

const items = [
  { id: 'task', title: 'What is a task?', content: 'One small job. You read, listen, speak or write.' },
  { id: 'stamp', title: 'How do I get a stamp?', content: 'Fill the paw. Each city gives one stamp.' },
  { id: 'day', title: 'Can I stop early?', content: 'Yes. Tofy keeps your place.' },
];
const adult = [
  { id: 'time', title: 'Bir gün ne kadar sürer?', icon: ClockIcon, content: 'Dört kısa görev, yaklaşık on dakika.' },
  { id: 'voice', title: 'Ses kaydı nerede durur?', icon: MicrophoneIcon, content: 'Cihazda. Hiçbir yere gönderilmez.' },
  { id: 'words', title: 'Kelimeler nasıl seçilir?', icon: BookIcon, content: 'Her şehrin kendi kelimeleri vardır. Yeni kelime önce duyulur, sonra okunur.' },
];

const meta = {
  id: 'accordion',
  title: 'Bileşenler/Veri ve içerik/Accordion',
  component: Accordion,
  args: { items, defaultValue: ['stamp'] },
} satisfies Meta<typeof Accordion>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const AllClosed: Story = { args: { defaultValue: [] } };
/** Birden çok bölüm açık kalabilir: karşılaştırılan ya da yazdırılan içerik. */
export const Multiple: Story = { args: { multiple: true, defaultValue: ['task', 'stamp'] } };
export const WithIcons: Story = { args: { items: adult, defaultValue: ['voice'] }, parameters: { audience: 'adult' } };
/** Kapalı bölümün adı okunur, içi açılmaz. Nedeni ekranda yazar. */
export const DisabledItem: Story = {
  args: { items: [...adult, { id: 'more', title: 'Sınıf ayarları (yalnızca öğretmen)', icon: LockIcon, content: '', disabled: true }] },
  parameters: { audience: 'adult' },
};
export const InCard: Story = {
  render: (args) => (
    <Card>
      <Accordion {...args} />
    </Card>
  ),
};

/** İki boy, ikonlu ve ikonsuz. */
export const Overview: Story = {
  render: () => (
    <Grid itemWidth="md" gap="lg">
      {accordionSizes.map((size) => (
        <Accordion key={size} size={size} items={items} defaultValue={['stamp']} />
      ))}
      <Card>
        <Accordion items={adult.map(({ content, ...item }, index) => ({ ...item, title: ['How long is a day?', 'Is my voice kept?', 'Where do words come from?'][index]!, content: 'About ten minutes.', disabled: index === 2 }))} defaultValue={['time']} />
      </Card>
    </Grid>
  ),
};
