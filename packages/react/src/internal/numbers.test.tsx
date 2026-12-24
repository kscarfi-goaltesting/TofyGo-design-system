import type { ReactNode } from 'react';
import { page } from 'vitest/browser';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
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
const drawn: Readonly<Record<string, (value: number) => ReactNode>> = {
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
  beforeEach(() => page.viewport(1024, 768));
  afterEach(() => page.viewport(414, 896));

  it.each(Object.keys(drawn))('%s çökmez, ekrana ve ekran okuyucuya "NaN" yazmaz', async (name) => {
    vi.spyOn(console, 'warn').mockImplementation(() => {});
    const error = vi.spyOn(console, 'error');
    for (const value of [NaN, null as never, Infinity, -Infinity, -3, 0]) {
      const { container, unmount } = await render(drawn[name]!(value), { audience: 'adult' });
      // Yazının ve ızgaranın sınırı bir CSS değişkenidir: tarayıcı sonsuz sınırı sınır saymaz.
      expect(container.innerHTML.replace(/--_(lines|most): -?Infinity/g, ''), `${name} ${value}`).not.toMatch(/NaN|Infinity|∞|undefined/);
      await unmount();
    }
    expect(error.mock.calls.map((call) => String(call[0]).slice(0, 200))).toEqual([]);
  });
});
