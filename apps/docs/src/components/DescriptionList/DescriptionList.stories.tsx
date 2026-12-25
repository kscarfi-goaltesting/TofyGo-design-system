import { Badge, Card, DescriptionList, Heading, Link, Stack } from '@ds/ui';
import type { Meta, StoryObj } from '../../story.ts';

const items = [
  { id: 'class', term: 'Class', description: 'Class 4A' },
  { id: 'teacher', term: 'Teacher', description: 'Ms. Ada' },
  { id: 'reminder', term: 'Reminder', description: 'Weekdays at 17:30' },
  { id: 'school', term: 'School', description: null },
];

const meta = {
  id: 'description-list',
  title: 'Bileşenler/Veri ve içerik/DescriptionList',
  component: DescriptionList,
  args: { items },
  parameters: { audience: 'adult' },
} satisfies Meta<typeof DescriptionList>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Small: Story = { args: { size: 'sm' } };
/** İki boy, boş değer, içinde etiket ve bağlantı. */
export const Overview: Story = {
  parameters: { audit: { ignore: ['word'], why: 'E-posta adresi tek kelimedir, telefonda iki kat yazıyla bölünmeden sığmaz.' } },
  render: () => (
    <Stack gap="lg">
      <Card>
        <Stack gap="xs">
          <Heading level={3}>Profile</Heading>
          <DescriptionList
            items={[
              ...items,
              { id: 'plan', term: 'Plan', description: <Badge tone="primary">Family</Badge> },
              { id: 'mail', term: 'Reports go to', description: <Link href="mailto:name@example.com" standalone>name@example.com</Link> },
            ]}
          />
        </Stack>
      </Card>
      <DescriptionList size="sm" items={items} emptyText="Ask the school" />
    </Stack>
  ),
};
