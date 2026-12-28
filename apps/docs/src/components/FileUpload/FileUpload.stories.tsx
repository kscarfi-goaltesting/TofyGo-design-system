import { fileUploadSizes, useFileUpload, type PickedFile, type UploadItem } from '@ds/core';
import { FileUpload, Grid, Stack, type FileUploadProps } from '@ds/ui';
import { useEffect, useState } from 'react';
import type { Meta, StoryObj } from '../../story.ts';

const MB = 1024 * 1024;
const files: UploadItem[] = [
  { id: 'a', name: 'grade-3-words.csv', bytes: 48_000, state: 'done' },
  { id: 'b', name: 'grade-4-words.csv', bytes: 2.4 * MB, state: 'loading', progress: 0.45 },
  { id: 'c', name: 'grade-5-words.csv', bytes: 1.1 * MB, state: 'failed' },
];
/** Örnek seçici: telefonda ve önizlemede bu dosya gelir. Tarayıcı kendi seçicisini açar. */
const example = () => Promise.resolve([{ name: 'example-words.csv', bytes: 48_000, uri: 'file:///example-words.csv' }]);

/** Örnek yükleme: hiçbir yere dosya gitmez. Seçilen ve yeniden denenen dosya iki saniyede biter, sayfayla gelenler olduğu gibi durur. */
function Example({ files: first = [], multiple, ...props }: FileUploadProps) {
  const [items, setItems] = useState<readonly UploadItem[]>(first);
  const [running, setRunning] = useState<string[]>([]);
  const change = (id: string, next: Partial<UploadItem>) => setItems((all) => all.map((item) => (item.id === id ? { ...item, ...next } : item)));
  useEffect(() => {
    if (running.length === 0) return;
    const step = setInterval(() => {
      for (const id of running) {
        const progress = (items.find((item) => item.id === id)?.progress ?? 0) + 0.2;
        change(id, progress > 1 ? { state: 'done', progress: undefined } : { progress });
        if (progress > 1) setRunning((all) => all.filter((other) => other !== id));
      }
    }, 400);
    return () => clearInterval(step);
  });
  const pick = (picked: readonly PickedFile[]) => {
    const added = picked.map(({ name, bytes }, index): UploadItem => ({ id: `${Date.now()}-${index}`, name, bytes, state: 'loading' }));
    setItems(multiple ? [...items, ...added] : added);
    setRunning([...running, ...added.map(({ id }) => id)]);
  };
  const retry = (id: string) => {
    change(id, { state: 'loading', progress: 0 });
    setRunning([...running, id]);
  };
  return <FileUpload {...props} multiple={multiple} files={items} onPick={pick} onRemove={(id) => setItems(items.filter((item) => item.id !== id))} onRetry={retry} openPicker={example} />;
}

const meta = {
  id: 'file-upload',
  title: 'Bileşenler/Form/FileUpload',
  component: FileUpload,
  args: { label: 'Class list', description: 'One row for each word.', accept: ['.csv', 'application/pdf'], maxBytes: 10 * MB, onPick: () => {} },
  render: (args) => <Example {...args} />,
  parameters: { audience: 'adult' },
} satisfies Meta<typeof FileUpload>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
/** Süren yükleme, biten dosya ve yarıda kalan. Hepsinin satırı aynıdır. */
export const WithFiles: Story = { args: { label: 'Word lists', multiple: true, files } };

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
      openPicker={example}
    />
  );
};
export const Uploading: Story = { render: () => <Working /> };
/** Gönderilmiş ödevin dosyası: yalnızca okunur, eklenmez ve kaldırılmaz. */
export const ReadOnly: Story = { render: (args) => <FileUpload {...args} />, args: { readOnly: true, files: files.slice(0, 1) } };

/** Boylar, dosyaların üç hâli, tek dosya, sonuç, salt okunur ve kapalı hâl. */
export const Overview: Story = {
  render: (args) => (
    <Grid itemWidth="lg" maxColumns={2} gap="lg">
      {fileUploadSizes.map((size) => (
        <Example key={size} {...args} label={`Size ${size}`} size={size} />
      ))}
      <Example {...args} label="Done, loading, stopped" multiple files={files} />
      <Stack gap="lg">
        <Example {...args} label="Another file type" status="danger" message="class.png is another file type. Choose CSV or PDF." />
        <Example {...args} label="One file, done" files={files.slice(0, 1)} />
        <FileUpload {...args} label="Read only" readOnly files={files.slice(0, 1)} />
        <FileUpload {...args} label="Disabled" disabled />
      </Stack>
    </Grid>
  ),
};
