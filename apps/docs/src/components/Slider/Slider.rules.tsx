import { NumberInput, Slider } from '@tofygo/ui';
import type { RuleExamples } from '../../doc.ts';

export default {
  'show-the-unit': {
    do: <Slider label="Daily goal" min={5} max={30} step={5} defaultValue={10} formatValue={(value) => `${value} minutes`} />,
    dont: <Slider label="Daily goal" min={5} max={30} step={5} defaultValue={10} />,
  },
  'not-exact': {
    do: <NumberInput label="Age" min={8} max={99} defaultValue={9} />,
    dont: <Slider label="Year" min={1920} max={2018} defaultValue={2015} formatValue={String} />,
  },
  'direction': {
    do: <Slider label="Volume" defaultValue={80} formatValue={(value) => `${value}%`} />,
    dont: <Slider label="Volume" defaultValue={80} formatValue={(value) => `${100 - value}%`} />,
  },
} satisfies RuleExamples;
