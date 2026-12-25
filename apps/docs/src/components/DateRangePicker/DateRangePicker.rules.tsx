import { DatePicker, DateRangePicker, OverlayPreview, Stack } from '@ds/ui';
import type { RuleExamples } from '../../doc.ts';

const december = { start: '2026-12-01', end: '2026-12-23' };
const preset = (label: string, start: string, end: string) => ({ label, value: { start, end } });
const open = (presets: ReturnType<typeof preset>[]) => (
  <OverlayPreview>
    <Stack gap="xs">
      <DateRangePicker label="Report days" defaultValue={{ start: '2026-12-14', end: '2026-12-20' }} presets={presets} />
    </Stack>
  </OverlayPreview>
);

export default {
  'name-days': {
    do: <DateRangePicker label="Report days" description="The report covers these days." defaultValue={december} />,
    dont: <DateRangePicker label="Dates" defaultValue={december} />,
  },
  'one-field': {
    do: <DateRangePicker label="Quiet days" defaultValue={{ start: '2026-12-26', end: '2027-01-03' }} />,
    dont: (
      <Stack>
        <DatePicker label="Quiet days start" defaultValue="2026-12-26" />
        <DatePicker label="Quiet days end" defaultValue="2027-01-03" />
      </Stack>
    ),
  },
  'say-limit': {
    do: <DateRangePicker label="Report days" status="danger" message="Pick 31 days or fewer." defaultValue={{ start: '2026-11-01', end: '2026-12-23' }} />,
    dont: <DateRangePicker label="Report days" status="danger" message="This range is not valid." defaultValue={{ start: '2026-11-01', end: '2026-12-23' }} />,
  },
  'few-presets': {
    do: open([preset('This week', '2026-12-21', '2026-12-27'), preset('Last week', '2026-12-14', '2026-12-20'), preset('First term', '2026-09-14', '2027-01-15')]),
    dont: open([
      preset('Last 3 days', '2026-12-21', '2026-12-23'),
      preset('Last 5 days', '2026-12-19', '2026-12-23'),
      preset('Last 7 days', '2026-12-17', '2026-12-23'),
      preset('Last 10 days', '2026-12-14', '2026-12-23'),
      preset('Last 14 days', '2026-12-10', '2026-12-23'),
      preset('Last 21 days', '2026-12-03', '2026-12-23'),
      preset('Last 28 days', '2026-11-26', '2026-12-23'),
    ]),
  },
} satisfies RuleExamples;
