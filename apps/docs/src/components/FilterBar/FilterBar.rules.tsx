import { FilterBar } from '@ds/ui';
import type { RuleExamples } from '../../doc.ts';
import { byClass, bySkill, byWeek, chosen, filters } from './filters.ts';

const more = ['Teacher', 'Unit', 'City', 'Score', 'Lesson', 'School year', 'Country'].map((label) => ({ id: label, label, options: byWeek.options }));

export default {
  'say-what-is-left': {
    do: <FilterBar label="Filter reports" filters={filters} defaultValue={chosen} result="4 reports" />,
    dont: <FilterBar label="Filter reports" filters={filters} defaultValue={chosen} />,
  },
  'few-filters': {
    do: <FilterBar label="Filter reports" filters={filters} result="12 reports" />,
    dont: <FilterBar label="Filter reports" filters={[...filters, ...more]} result="12 reports" />,
  },
  'plain-names': {
    do: <FilterBar label="Filter reports" filters={[byClass, bySkill]} defaultValue={{ class: ['3A'] }} result="4 reports" />,
    dont: (
      <FilterBar
        label="Filter reports"
        filters={[
          { ...byClass, label: 'Select a class from the list' },
          { ...bySkill, label: 'Select a skill from the list' },
        ]}
        defaultValue={{ class: ['3A'] }}
        result="4 reports"
      />
    ),
  },
} satisfies RuleExamples;
