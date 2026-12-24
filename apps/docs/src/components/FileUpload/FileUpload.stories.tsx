import { fileUploadSizes, useFileUpload, type UploadItem } from '@tofygo/core';
import { FileUpload, Grid, Stack } from '@tofygo/ui';
import { useEffect, useState } from 'react';
import type { Meta, StoryObj } from '../../story.ts';

const MB = 1024 * 1024;
const files: UploadItem[] = [
  { id: 'a', name: 'grade-3-words.csv', bytes: 48_000, state: 'done' },
  { id: 'b', name: 'grade-4-words.csv', bytes: 2.4 * MB, state: 'loading', progress: 0.45 },
  { id: 'c', name: 'grade-5-words.csv', bytes: 1.1 * MB, state: 'not-yet' },
];
const none = () => {};

const meta = {
  id: 'file-upload',
  title: 'Bileşenler/Form/FileUpload',
  component: FileUpload,
  args: { label: 'Class list', description: 'One row for each word.', accept: ['.csv', 'application/pdf'], maxBytes: 10 * MB, onPick: none, openPicker: () => Promise.resolve([]) },
  parameters: { audience: 'adult' },
} satisfies Meta<typeof FileUpload>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
/** Süren yükleme, biten dosya ve yarıda kalan. Hepsinin satırı aynıdır. */
export const WithFiles: Story = { args: { label: 'Word lists', multiple: true, files, onRemove: none, onRetry: none } };

/** Seçiciden gelen dosyanın yolu. Buradaki yükleme örnektir, hiçbir yere dosya gitmez. */
const Working = () => {
  const [running, setRunning] = useState<string[]>([]);
  const upload = useFileUpload({ onUpload: ({ id }) => setRunning((now) => [...now, id]), onRemove: ({ id }) => setRunning((now) => now.filter((other) => other !== id)) });
  useEffect(() => {
    if (running.length === 0) return;
    const step = setInterval(() => {
      for (const id of running) {
        const now = upload.items.find((item) => item.id === id)?.progress ?? 0;
        if (now >= 1) {
          upload.done(id);
          setRunning((all) => all.filter((other) => other !== id));
        } else upload.progress(id, now + 0.2);
      }
    }, 400);
    return () => clearInterval(step);
  });
  return (
    <FileUpload
      label="Word lists"
      multiple
      accept={['.csv']}
      maxBytes={10 * MB}
      files={upload.items}
      onPick={upload.add}
      onRemove={upload.remove}
      onRetry={upload.retry}
      openPicker={() => Promise.resolve([{ name: 'example-words.csv', bytes: 48_000, uri: 'file:///example-words.csv' }])}
    />
  );
};
export const Uploading: Story = { render: () => <Working /> };
/** Gönderilmiş ödevin dosyası: yalnızca okunur, eklenmez ve kaldırılmaz. */
export const ReadOnly: Story = { args: { readOnly: true, files: files.slice(0, 1) } };

/** Boylar, dosyaların üç hâli, tek dosya, sonuç, salt okunur ve kapalı hâl. */
export const Overview: Story = {
  render: (args) => (
    <Grid itemWidth="lg" maxColumns={2} gap="lg">
      {fileUploadSizes.map((size) => (
        <FileUpload key={size} {...args} label={`Size ${size}`} size={size} />
      ))}
      <FileUpload {...args} label="Done, loading, not yet" multiple files={files} onRemove={none} onRetry={none} />
      <Stack gap="lg">
        <FileUpload {...args} label="Another file type" status="not-yet" message="class.png is another file type. Choose CSV or PDF." />
        <FileUpload {...args} label="One file, done" files={files.slice(0, 1)} onRemove={none} />
        <FileUpload {...args} label="Read only" readOnly files={files.slice(0, 1)} />
        <FileUpload {...args} label="Disabled" disabled />
      </Stack>
    </Grid>
  ),
};
