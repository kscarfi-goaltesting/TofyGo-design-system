import { useFileUpload } from '@tofygo/core';
import { Button, Card, FileUpload, Stack } from '@tofygo/ui';

export default function Example() {
  // Gerçek uygulamada onUpload yüklemeyi başlatır ve ilerledikçe upload.progress çağırır.
  const upload = useFileUpload({ onUpload: () => {} });
  return (
    <Card>
      <Stack gap="md">
        <FileUpload
          label="Word list"
          description="One word in each row."
          multiple
          accept={['.csv']}
          maxBytes={10 * 1024 * 1024}
          files={upload.items}
          onPick={upload.add}
          onRemove={upload.remove}
          onRetry={upload.retry}
          openPicker={() => Promise.resolve([{ name: 'example-words.csv', bytes: 48_000, uri: 'file:///example-words.csv' }])}
        />
        <Button disabled={upload.items.length === 0 || upload.isBusy}>Add the words</Button>
      </Stack>
    </Card>
  );
}
