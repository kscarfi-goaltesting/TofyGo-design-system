import type { ReactElement } from 'react';
import { render } from '../../test/render.tsx';
import * as Tofy from '../index.ts';

const items = (value: number) => [
  { id: 'a', label: 'Words', value },
  { id: 'b', label: 'Songs', value: 4 },
];
const files = (value: number): Tofy.UploadItem[] => [{ id: 'a', name: 'a.pdf', state: 'loading', progress: value, bytes: value }];
const options = [{ value: 'a', label: 'Ant' }];
const T = Tofy;

/** Sayı alan her bileşen, sayısı bozuk geldiğinde. Yeni bir sayı prop'u eklenince buraya da yazılır. Sayılar yetişkin ekranında yazar. */
const drawn: Readonly<Record<string, (value: number) => ReactElement>> = {
  AvatarGroup: (n) => <T.AvatarGroup label="Class" max={n} avatars={[{ id: 'a', name: 'Ada' }, { id: 'b', name: 'Can' }]} />,
  'ProgressBar value': (n) => <T.ProgressBar label="Files" value={n} />,
  'ProgressBar max': (n) => <T.ProgressBar label="Files" value={3} max={n} />,
  LessonProgress: (n) => <T.LessonProgress value={n} total={n} />,
  InkCounter: (n) => <T.InkCounter value={n} />,
  Indicator: (n) => <T.Indicator count={n} label="New" />,
  'ReportBars value': (n) => <T.ReportBars caption="Week" items={items(n)} />,
  'ReportBars max': (n) => <T.ReportBars caption="Week" items={items(2)} max={n} />,
  'ReportBars paw': (n) => <T.ReportBars caption="Week" items={items(n)} marks="paw" />,
  Pagination: (n) => <T.Pagination label="Reports" page={n} pageCount={n} onChange={() => {}} />,
  'Slider value': (n) => <T.Slider label="Goal" defaultValue={n} />,
  'Slider ends': (n) => <T.Slider label="Goal" min={0} max={n} step={n} defaultValue={3} />,
  RangeSlider: (n) => <T.RangeSlider label="Goal" defaultValue={[n, n]} />,
  'RangeSlider ends': (n) => <T.RangeSlider label="Goal" min={0} max={n} step={n} defaultValue={[2, 3]} />,
  NumberInput: (n) => <T.NumberInput label="Goal" defaultValue={n} />,
  'NumberInput ends': (n) => <T.NumberInput label="Goal" defaultValue={3} min={n} max={n} step={n} />,
  VisitedDays: (n) => <T.VisitedDays days={[]} today="2026-12-23" total={n} />,
  Waveform: (n) => <T.Waveform progress={n} />,
  Skeleton: (n) => <T.Skeleton count={n} />,
  Celebration: (n) => <T.Celebration kind="task" title="Task done!" onAction={() => {}} ink={n} taskNumber={n} />,
  FileUpload: (n) => <T.FileUpload label="Files" files={files(n)} onPick={() => {}} maxBytes={n} />,
  SearchField: (n) => <T.SearchField label="Find" defaultValue="a" resultCount={n} />,
  TextField: (n) => <T.TextField label="Name" defaultValue="Ada" maxLength={n} />,
  Textarea: (n) => <T.Textarea label="Note" defaultValue="Ada" maxLength={n} minRows={n} maxRows={n} />,
  NumberPad: (n) => <T.NumberPad label="Pad" maxLength={n} />,
  TagInput: (n) => <T.TagInput label="Tags" defaultValue={['Art']} max={n} />,
  Text: (n) => <T.Text maxLines={n}>Hello</T.Text>,
  Grid: (n) => <T.Grid maxColumns={n}><T.Text>Hello</T.Text></T.Grid>,
  Combobox: () => <T.Combobox label="City" options={options} />,
};

describe('bozuk sayı', () => {
  it.each(Object.keys(drawn))('%s çökmez, ekrana ve ekran okuyucuya "NaN" yazmaz', async (name) => {
    const warn = jest.spyOn(console, 'warn').mockImplementation(() => {});
    for (const value of [NaN, null as never, Infinity, -Infinity, -3, 0]) {
      const { toJSON, unmount } = await render(drawn[name]!(value), { audience: 'adult' });
      const written = JSON.stringify(toJSON(), (_key, part: unknown) => (typeof part === 'number' && !Number.isFinite(part) ? `!${part}` : part));
      expect(`${name} ${value}: ${/.{80}(?:NaN|Infinity|∞).{40}/.exec(written)?.[0] ?? ''}`).toBe(`${name} ${value}: `);
      await unmount();
    }
    warn.mockRestore();
  });
});
