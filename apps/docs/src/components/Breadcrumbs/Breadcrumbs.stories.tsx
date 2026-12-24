import { breadcrumbsSizes } from '@tofygo/core';
import { Breadcrumbs, PageHeader, Stack } from '@tofygo/ui';
import type { Meta, StoryObj } from '../../story.ts';

const items = [
  { id: 'reports', label: 'Reports' },
  { id: 'class', label: 'Class 4B' },
  { id: 'deniz', label: 'Deniz' },
];
const long = [
  { id: 'school', label: 'Schools' },
  { id: 'grade', label: 'Grade 4' },
  { id: 'class', label: 'Class 4B' },
  { id: 'reports', label: 'Reports' },
  { id: 'deniz', label: 'Deniz' },
  { id: 'reading', label: 'Reading' },
];
const go = () => {};

const meta = {
  id: 'breadcrumbs',
  title: 'Bileşenler/Gezinme/Breadcrumbs',
  component: Breadcrumbs,
  args: { items, onPress: go },
  parameters: { center: true },
} satisfies Meta<typeof Breadcrumbs>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
/** Dörtten uzun yolda aradaki sayfalar bir butonun arkasındadır. Telefonda yalnızca bir üst sayfa görünür. */
export const LongPath: Story = { args: { items: long } };
export const WithHeader: Story = {
  render: () => (
    <Stack gap="xs" align="stretch">
      <Breadcrumbs size="sm" items={items} onPress={go} />
      <PageHeader title="Deniz" description="Eight weeks on the road." />
    </Stack>
  ),
};

/** İki boy, uzun yol ve Türkçe adlar. */
export const Overview: Story = {
  render: () => (
    <Stack gap="lg" align="stretch">
      {breadcrumbsSizes.map((size) => (
        <Breadcrumbs key={size} size={size} items={items} onPress={go} />
      ))}
      <Breadcrumbs items={long} onPress={go} />
      <Breadcrumbs
        items={[
          { id: 'reports', label: 'Raporlar' },
          { id: 'class', label: '4B sınıfının okuma ve dinleme raporları' },
          { id: 'deniz', label: 'Deniz’in bu haftası' },
        ]}
        onPress={go}
      />
    </Stack>
  ),
  // Aynı sayfada dört yol var; bir ekranda yalnızca bir tane olur.
  parameters: { audit: { ignore: ['landmark-unique'], why: 'Örnek sayfasında birden çok yol yan yana duruyor.' } },
};
