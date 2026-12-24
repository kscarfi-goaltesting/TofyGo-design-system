import { tagInputSizes } from '@tofygo/core';
import { Stack, TagInput } from '@tofygo/ui';
import type { Meta, StoryObj } from '../../story.ts';

const subjects = ['Animals', 'Art', 'Clothes', 'Colours', 'Family', 'Farm', 'Food', 'Music', 'School', 'Science', 'Sports', 'Weather'];

const meta = {
  id: 'tag-input',
  title: 'Bileşenler/Form/TagInput',
  component: TagInput,
  args: { label: 'Subjects', placeholder: 'Type a subject' },
  parameters: { audience: 'adult' },
} satisfies Meta<typeof TagInput>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Filled: Story = { args: { defaultValue: ['Animals', 'Food', 'Music'] } };
/** Yazdıkça öneri çıkar; listede olmayan da eklenebilir. */
export const Suggestions: Story = { args: { suggestions: subjects, defaultValue: ['Food'] } };
export const Max: Story = { args: { max: 3, description: 'Up to three subjects.', defaultValue: ['Animals', 'Food', 'Music'] } };
export const NotYet: Story = { args: { status: 'not-yet', message: 'Add at least one subject.' } };
export const ReadOnly: Story = { args: { readOnly: true, defaultValue: ['Animals', 'Food'] } };
export const Disabled: Story = { args: { disabled: true, defaultValue: ['Animals', 'Food'] } };

/** Boylar ve durumlar. */
export const Overview: Story = {
  render: () => (
    <Stack>
      {tagInputSizes.map((size) => (
        <TagInput key={size} size={size} label={`Size ${size}`} defaultValue={['Animals', 'Food']} />
      ))}
      <TagInput label="Empty" placeholder="Type a subject" />
      <TagInput label="Two lines" defaultValue={['Animals', 'Food', 'Music', 'Weather', 'Family', 'School']} />
      <TagInput label="Long tag" defaultValue={['Kahramanmaraş ile Diyarbakır arasındaki yol', 'Art']} />
      <TagInput label="Not yet" status="not-yet" message="Add at least one subject." />
      <TagInput label="Correct" status="correct" message="Your class is ready." defaultValue={['Colours']} />
      <TagInput label="Read only" readOnly defaultValue={['Animals', 'Food']} />
      <TagInput label="Disabled" disabled defaultValue={['Animals', 'Food']} />
    </Stack>
  ),
};
