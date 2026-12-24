import { Breadcrumbs, PageHeader, Stack, Text } from '@tofygo/ui';
import type { RuleExamples } from '../../doc.ts';

const go = () => {};
const path = (...labels: string[]) => labels.map((label) => ({ id: label, label }));

export default {
  'place-not-history': {
    do: <Breadcrumbs items={path('Reports', 'Class 4B', 'Deniz')} onPress={go} />,
    dont: <Breadcrumbs items={path('Search', 'Settings', 'Deniz')} onPress={go} />,
  },
  'same-names': {
    do: (
      <Stack gap="xs" align="stretch">
        <Breadcrumbs size="sm" items={path('Class 4B', 'Deniz')} onPress={go} />
        <PageHeader title="Deniz" />
      </Stack>
    ),
    dont: (
      <Stack gap="xs" align="stretch">
        <Breadcrumbs size="sm" items={path('Student list', 'Profile')} onPress={go} />
        <PageHeader title="Deniz" />
      </Stack>
    ),
  },
  'not-for-one-level': {
    do: <PageHeader title="Reports" onBack={go} />,
    dont: (
      <Stack gap="xs" align="stretch">
        <Breadcrumbs size="sm" items={path('Home', 'Reports')} onPress={go} />
        <PageHeader title="Reports" onBack={go} />
        <Text size="helper">Two ways to the same page.</Text>
      </Stack>
    ),
  },
} satisfies RuleExamples;
