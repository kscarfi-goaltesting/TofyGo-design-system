import { Stepper } from '@tofygo/ui';
import type { RuleExamples } from '../../doc.ts';

const steps = (...labels: string[]) => labels.map((label, index) => ({ id: String(index), label }));

export default {
  'few': {
    do: <Stepper label="Get ready" steps={steps('Pick a city', 'Try the microphone', 'Get on board')} current="1" />,
    dont: <Stepper label="Get ready" steps={steps('Name', 'City', 'Sound', 'Microphone', 'Level', 'Day', 'Time', 'Start')} current="1" />,
  },
  'verbs': {
    do: <Stepper label="Set up" steps={steps('Name your class', 'Add the children')} current="0" />,
    dont: <Stepper label="Set up" steps={steps('Step 1', 'Step 2')} current="0" />,
  },
  'not-a-lesson': {
    do: <Stepper label="Set up" steps={steps('Name your class', 'Add the children', 'Print the letter')} current="1" />,
    dont: <Stepper label="Reading" steps={steps('Question 1', 'Question 2', 'Question 3')} current="1" />,
  },
} satisfies RuleExamples;
