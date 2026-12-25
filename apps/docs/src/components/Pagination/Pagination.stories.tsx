import { paginationSizes, type PaginationProps } from '@ds/core';
import { Fieldset, Pagination, Stack } from '@ds/ui';
import { useState } from 'react';
import { inPill } from '../../pill.tsx';
import type { Meta, StoryObj } from '../../story.ts';

const Working = ({ page: start, ...props }: PaginationProps) => {
  const [page, setPage] = useState(start);
  return <Pagination {...props} page={page} onChange={setPage} />;
};

const meta = {
  id: 'pagination',
  title: 'Bileşenler/Gezinme/Pagination',
  component: Pagination,
  args: { label: 'Reports', page: 3, pageCount: 12, onChange: () => {} },
  render: (args) => <Working key={args.page} {...args} />,
  parameters: { audience: 'adult' },
} satisfies Meta<typeof Pagination>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
/** İlk sayfada geri oku kapalıdır. Yedi sayfaya kadar hiçbir numara atlanmaz. */
export const FirstPage: Story = { args: { page: 1, pageCount: 5 } };

/** Boylar, sınırlar ve kapalı hâl. */
export const Overview: Story = {
  render: () => (
    <Stack gap="lg">
      {paginationSizes.map((size) => (
        <Fieldset key={size} legend={`Size ${size}`}>
          <Working label={`Reports ${size}`} size={size} page={6} pageCount={12} onChange={() => {}} />
        </Fieldset>
      ))}
      <Fieldset legend="Last page">
        <Working label="Word lists" page={12} pageCount={12} onChange={() => {}} />
      </Fieldset>
      <Fieldset legend="Loading a page">
        <Working label="Classes" page={3} pageCount={5} disabled onChange={() => {}} />
      </Fieldset>
    </Stack>
  ),
};

/** Genel bakışın tamamı hap biçimde. */
export const Pill: Story = { ...Overview, decorators: inPill };
