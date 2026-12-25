import { useState } from 'react';
import { filterBarSizes, type FilterValue } from '@ds/core';
import { FilterBar, List, ListItem, OverlayPreview, Stack, Surface, Text } from '@ds/ui';
import type { Meta, StoryObj } from '../../story.ts';
import { byClass, bySkill, byWeek, chosen, filters } from './filters.ts';

const meta = {
  id: 'filter-bar',
  title: 'Bileşenler/Form/FilterBar',
  component: FilterBar,
  args: { label: 'Filter reports', filters, result: '12 reports' },
  parameters: { audience: 'adult' },
} satisfies Meta<typeof FilterBar>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Süzgeci aç, seç: seçim butonun üstüne yazılır, "Clear all" gelir. */
export const Default: Story = {};
/** Seçimi olan süzgeç, seçili Chip’in renklerini taşır. */
export const Selected: Story = { args: { defaultValue: chosen, result: '4 reports' } };
/** Tablo üstünde duran küçük boy. */
export const Small: Story = { args: { size: 'sm', defaultValue: chosen, result: '4 reports' } };
/** Açık liste: çok seçilen süzgeçte her satırın başında kutu vardır. */
export const Open: Story = {
  render: (args) => (
    <OverlayPreview>
      <FilterBar {...args} filters={[bySkill, byClass]} defaultValue={chosen} />
    </OverlayPreview>
  ),
};

const reports = [
  { id: 1, title: 'Reading, Unit 3', class: '4B', skill: 'reading', week: 'this' },
  { id: 2, title: 'Listening, Unit 3', class: '4B', skill: 'listening', week: 'this' },
  { id: 3, title: 'Speaking, Unit 2', class: '4A', skill: 'speaking', week: 'last' },
  { id: 4, title: 'Reading, Unit 2', class: '3A', skill: 'reading', week: 'last' },
  { id: 5, title: 'Writing, Unit 1', class: '4A', skill: 'writing', week: 'before' },
] as const;
const matches = (value: FilterValue) => reports.filter((report) => Object.entries(value).every(([id, picked]) => picked.includes(report[id as 'class'])));

/** Listenin üstünde: seçince liste daralır, kalan sayı ekran okuyucuya söylenir. Örnek kayıtlardır. */
export const OnReports: Story = {
  render: function Render(args) {
    const [value, setValue] = useState<FilterValue>({});
    const left = matches(value);
    return (
      <Stack align="stretch">
        <FilterBar {...args} value={value} onChange={setValue} result={left.length === 1 ? '1 report' : `${left.length} reports`} />
        {left.length > 0 ? (
          <List label="Reports" divided>
            {left.map((report) => (
              <ListItem key={report.id} title={report.title} description={`Class ${report.class}`} />
            ))}
          </List>
        ) : (
          <Text tone="soft">No report has all of these. Take one filter out.</Text>
        )}
      </Stack>
    );
  },
};

/** İki boy, seçimsiz ve seçimli; uzun ad kısalır, sayı görünür kalır. */
export const Overview: Story = {
  render: () => (
    <Stack gap="lg" align="stretch">
      {filterBarSizes.map((size) => (
        <Stack key={size} align="stretch">
          <FilterBar label={`Filter reports, ${size}`} size={size} filters={filters} result="12 reports" />
          <FilterBar label={`Filter chosen reports, ${size}`} size={size} filters={filters} defaultValue={chosen} result="4 reports" />
        </Stack>
      ))}
      <Surface padding="md">
        <FilterBar
          label="Filter students"
          filters={[
            {
              id: 'school',
              label: 'School',
              multiple: true,
              options: [
                { value: 'one', label: 'Primary School of the Old Harbour and the Lighthouse' },
                { value: 'two', label: 'Hill School' },
              ],
            },
            byWeek,
          ]}
          defaultValue={{ school: ['one', 'two'] }}
        />
      </Surface>
    </Stack>
  ),
};
