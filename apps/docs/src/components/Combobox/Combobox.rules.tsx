import { Combobox, OverlayPreview, Select, Stack, TextField } from '@tofygo/ui';
import type { RuleExamples } from '../../doc.ts';

const list = (...labels: string[]) => labels.map((label) => ({ value: label, label }));
const cities = list('Ankara', 'Eskişehir', 'İstanbul', 'İzmir');

export default {
  'long-list': {
    do: <Select label="Class" options={list('Class 4A', 'Class 4B')} defaultValue="Class 4B" />,
    dont: <Combobox label="Class" options={list('Class 4A', 'Class 4B')} defaultValue="Class 4B" />,
  },
  'next-step': {
    do: (
      <OverlayPreview>
        <Stack gap="xs">
          <Combobox label="School" options={[]} emptyMessage="No match. Try the first word of the name." />
        </Stack>
      </OverlayPreview>
    ),
    dont: (
      <OverlayPreview>
        <Stack gap="xs">
          <Combobox label="School" options={[]} emptyMessage="0 results" />
        </Stack>
      </OverlayPreview>
    ),
  },
  'only-listed': {
    do: <TextField label="Nickname" defaultValue="Deniz" />,
    dont: <Combobox label="Nickname" options={list('Deniz', 'Ada')} placeholder="Type a nickname" />,
  },
  'say-what-to-type': {
    do: <Combobox label="City" placeholder="Type a city" options={cities} />,
    dont: <Combobox label="City" placeholder="Please search and select an option" options={cities} />,
  },
} satisfies RuleExamples;
