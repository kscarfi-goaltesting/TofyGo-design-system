import { JourneyMap } from '@tofygo/ui';
import type { RuleExamples } from '../../doc.ts';

const stops = [
  { id: 'istanbul', name: 'Istanbul', city: 'istanbul' },
  { id: 'london', name: 'London', city: 'london' },
  { id: 'tokyo', name: 'Tokyo', city: 'tokyo' },
] as const;

export default {
  'three': {
    do: <JourneyMap label="Your journey" stops={stops} current="london" />,
    dont: <JourneyMap label="Your journey" stops={stops.slice(1, 2)} current="london" />,
  },
  'no-lock': {
    do: <JourneyMap label="Your journey" stops={stops.slice(0, 2)} current="istanbul" />,
    dont: <JourneyMap label="Your journey" stops={[stops[0], { ...stops[1], name: 'Locked' }]} current="istanbul" />,
  },
  'city-only': {
    do: <JourneyMap label="Your journey" stops={stops.slice(0, 2)} current="istanbul" />,
    dont: <JourneyMap label="Your journey" stops={[{ ...stops[0], name: 'Istanbul, Turkey' }, { ...stops[1], name: 'London, England' }]} current="istanbul" />,
  },
} satisfies RuleExamples;
