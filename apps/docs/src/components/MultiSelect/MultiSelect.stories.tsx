import { controlSizes, type ChoiceOption } from '@ds/core';
import { ListeningIcon, ReadingIcon, SpeakingIcon, WritingIcon } from '@ds/icons';
import { Button, Card, Grid, MultiSelect, OverlayPreview, Stack, Text } from '@ds/ui';
import { AdultOnly } from '../../adult-only.tsx';
import { inPill } from '../../pill.tsx';
import type { Meta, StoryObj } from '../../story.ts';

const days: ChoiceOption[] = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map((label) => ({ value: label, label }));
const skills: ChoiceOption[] = [
  { value: 'reading', label: 'Reading', icon: ReadingIcon },
  { value: 'listening', label: 'Listening', icon: ListeningIcon },
  { value: 'speaking', label: 'Speaking', icon: SpeakingIcon },
  { value: 'writing', label: 'Writing', icon: WritingIcon },
];
const classes: ChoiceOption[] = [
  { value: '3a', label: 'Class 3A', description: 'Monday and Thursday' },
  { value: '3b', label: 'Class 3B', description: 'Tuesday and Friday' },
  { value: '4a', label: 'Class 4A', description: 'Monday and Wednesday' },
  { value: '4b', label: 'Class 4B', description: 'Wednesday and Friday' },
  { value: '5a', label: 'Class 5A', description: 'Opens next term', disabled: true },
  { value: 'club', label: 'Reading club', description: 'Saturday' },
];
/** On ikiden çok seçenek: arama kendiliğinden gelir. */
const provinces: ChoiceOption[] = ['Adana', 'Ankara', 'Çanakkale', 'Diyarbakır', 'Eskişehir', 'Gaziantep', 'Iğdır', 'Isparta', 'İstanbul', 'İzmir', 'Kahramanmaraş', 'Muğla', 'Nevşehir', 'Rize', 'Sivas', 'Şanlıurfa', 'Trabzon', 'Van'].map((label) => ({ value: label, label }));

const meta = {
  id: 'multi-select',
  title: 'Bileşenler/Form/MultiSelect',
  component: MultiSelect,
  args: { label: 'Listening days', options: days },
} satisfies Meta<typeof MultiSelect>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Chosen: Story = { args: { defaultValue: ['Monday', 'Wednesday', 'Friday'] } };
export const WithIcons: Story = { args: { label: 'Skills', options: skills, defaultValue: ['listening', 'speaking'] } };
export const WithDescriptions: Story = { args: { label: 'Classes', options: classes, defaultValue: ['4a', 'club'] }, parameters: { audience: 'adult' } };
/** Sınır listenin altında baştan yazar. Dolunca kalanlar kapanır, seçilenler yine bırakılır. */
export const Limit: Story = { args: { max: 3, defaultValue: ['Monday', 'Wednesday'], description: 'Pick the days that suit you.' } };
/** Yazınca liste süzülür. Ok tuşları listede gezerken imleç aramada kalır. */
export const Searchable: Story = { args: { label: 'İller', placeholder: 'İl seç', options: provinces, defaultValue: ['İstanbul', 'Şanlıurfa'] }, parameters: { audience: 'adult' } };
export const NotYet: Story = { args: { status: 'not-yet', message: 'Pick a day to go on.' } };
export const Danger: Story = { args: { label: 'Classes', options: classes, status: 'danger', message: 'Pick a class to send the homework.' }, parameters: { audience: 'adult' } };
export const Correct: Story = { args: { status: 'correct', message: 'Your days are ready.', defaultValue: ['Tuesday', 'Thursday'] } };
/** Seçimlerin hepsi yan yana yazılır. */
export const ReadOnly: Story = { args: { readOnly: true, defaultValue: ['Monday', 'Wednesday', 'Friday'] } };
export const Disabled: Story = { args: { disabled: true, defaultValue: ['Monday', 'Wednesday'] } };
/** Seçeneği olmayan alan açılmaz. Neden boş olduğunu açıklama söyler. */
export const Empty: Story = { args: { label: 'Classes', options: [], description: 'Add a class first, then come back.' }, parameters: { audience: 'adult' } };

/** Açık liste, bulunduğu yerde çizilir: seçilenler, ikonlar, dolan sınır ve arama. */
export const Open: Story = {
  render: () => (
    <OverlayPreview>
      <Grid itemWidth="md" gap="lg">
        <Stack gap="xs">
          <MultiSelect label="Skills" options={skills} defaultValue={['listening', 'speaking']} />
        </Stack>
        <Stack gap="xs">
          <MultiSelect label="Classes" options={classes} defaultValue={['3a', '4b']} max={2} size="sm" />
        </Stack>
        <Stack gap="xs">
          <MultiSelect label="Listening days" options={days} searchable size="lg" />
        </Stack>
      </Grid>
    </OverlayPreview>
  ),
  parameters: { audience: 'adult' },
};
/** Öğretmen ödevi birden çok sınıfa aynı anda verir. */
export const InCard: Story = {
  render: () => (
    <Card>
      <Stack>
        <MultiSelect label="Classes" options={classes} description="Every class gets the same homework." defaultValue={['3a', '3b']} />
        <Button>Send homework</Button>
      </Stack>
    </Card>
  ),
  parameters: { audience: 'adult' },
};
export const LongText: Story = {
  args: {
    label: 'Kahramanmaraş öğretmenlerinin ödev göndereceği sınıflar',
    options: ['Çekoslovakyalılaştıramadıklarımızdanmısınız', 'Pazartesi ve perşembe günleri okuldan sonra toplanan okuma kulübü', '5'].map((label) => ({ value: label, label })),
    defaultValue: ['Çekoslovakyalılaştıramadıklarımızdanmısınız', '5'],
  },
  parameters: { audience: 'adult' },
};

/** Boylar ve durumlar. */
export const Overview: Story = {
  render: () => (
    <Stack gap="lg">
      <Grid itemWidth="md" gap="lg">
        {controlSizes.filter((size) => size !== 'xs').map((size) => (
          <MultiSelect key={size} size={size} label={`Size ${size}`} options={skills} defaultValue={['reading', 'speaking', 'writing']} />
        ))}
        <MultiSelect label="Nothing picked yet" options={days} />
        <MultiSelect label="One picked" options={days} defaultValue={['Sunday']} />
        <MultiSelect label="Quiet days" optional description="We send no reminders on these days." options={days} />
        <Stack gap="xs">
          <Text size="helper" tone="soft">
            The label is hidden
          </Text>
          <MultiSelect label="Hidden label" hideLabel options={days} defaultValue={['Friday', 'Sunday']} />
        </Stack>
        <MultiSelect label="Not yet" status="not-yet" message="Pick a day to go on." options={days} />
        <MultiSelect label="Correct" status="correct" message="Your days are ready." options={days} defaultValue={['Monday']} />
        <MultiSelect label="Read only" readOnly options={days} defaultValue={['Monday', 'Tuesday']} />
        <MultiSelect label="Disabled" disabled options={days} defaultValue={['Monday', 'Tuesday']} />
        <MultiSelect label="Long value" options={[{ value: 'long', label: 'Kahramanmaraş ile Diyarbakır arasındaki bütün duraklar ve öğrencileri' }, ...days]} defaultValue={['long', 'Monday']} />
      </Grid>
      <AdultOnly>
        <Grid itemWidth="md" gap="lg">
          <MultiSelect size="xs" label="Size xs" options={skills} defaultValue={['reading', 'writing']} />
          <MultiSelect label="Classes" status="danger" message="Pick a class to send the homework." options={classes} />
        </Grid>
      </AdultOnly>
    </Stack>
  ),
};

/** Genel bakışın tamamı hap biçimde. */
export const Pill: Story = { ...Overview, decorators: inPill };
