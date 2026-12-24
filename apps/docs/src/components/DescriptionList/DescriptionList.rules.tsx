import { DescriptionList } from '@tofygo/ui';
import type { RuleExamples } from '../../doc.ts';

export default {
  'empty': {
    do: <DescriptionList items={[{ id: '1', term: 'Class', description: 'Class 4A' }, { id: '2', term: 'School', description: null }]} />,
    dont: <DescriptionList items={[{ id: '1', term: 'Class', description: 'Class 4A' }, { id: '2', term: 'School', description: '-' }]} />,
  },
  'short-term': {
    do: <DescriptionList items={[{ id: '1', term: 'Daily limit', description: '20 minutes' }]} />,
    dont: <DescriptionList items={[{ id: '1', term: 'The longest time your child can stay in the app every day', description: '20 minutes' }]} />,
  },
  'order': {
    do: (
      <DescriptionList
        items={[
          { id: '1', term: 'Class', description: 'Class 4A' },
          { id: '2', term: 'Teacher', description: 'Ms. Ada' },
          { id: '3', term: 'Record', description: 'Example 0001' },
        ]}
      />
    ),
    dont: (
      <DescriptionList
        items={[
          { id: '1', term: 'Record', description: 'Example 0001' },
          { id: '2', term: 'Created', description: '3 September, 09:12' },
          { id: '3', term: 'Class', description: 'Class 4A' },
        ]}
      />
    ),
  },
} satisfies RuleExamples;
