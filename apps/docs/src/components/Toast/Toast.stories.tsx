import { useState } from 'react';
import { BookmarkIcon } from '@ds/icons';
import { Button, Dialog, Stack, Toast, ToastProvider, useToast, type ToastProps } from '@ds/ui';
import { AdultOnly } from '../../adult-only.tsx';
import { Again } from '../../again.tsx';
import type { Meta, StoryObj } from '../../story.ts';

/** Kapatılan haber gider. İşi yapılan haberin yerine sonucu gelir. */
function Works({ action, ...toast }: ToastProps) {
  const [isDone, setDone] = useState(false);
  const results: Record<string, string> = { 'Bring it back': 'It is back', 'Send again': 'The report was sent' };
  return (
    <Again>
      {(hide) => {
        const close = () => {
          setDone(false);
          hide();
        };
        return isDone ? <Toast tone="correct" title={results[action!.label]!} onClose={close} /> : <Toast {...toast} action={action && { ...action, onPress: () => setDone(true) }} onClose={close} />;
      }}
    </Again>
  );
}

const meta = {
  id: 'toast',
  title: 'Bileşenler/Açılır katman/Toast',
  component: Toast,
  args: { title: 'Saved to your notebook', tone: 'correct' },
  render: (args) => <Works {...args} />,
  parameters: { center: true },
} satisfies Meta<typeof Toast>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Neutral: Story = { args: { tone: 'neutral', title: 'Sounds are off' } };
export const Info: Story = { args: { tone: 'info', title: 'New words are ready' } };
export const NotYet: Story = { args: { tone: 'not-yet', title: 'One word to go' } };
/** Hata okunup kapatılmadan gitmez. */
export const Danger: Story = { args: { tone: 'danger', title: 'The report was not sent', description: 'The connection stopped halfway.', action: { label: 'Send again', onPress: () => {} } }, parameters: { audience: 'adult' } };
/** Kutunun tamamı tonun rengindedir. */
export const Tinted: Story = {
  render: () => (
    <Stack gap="sm">
      <Works variant="tinted" tone="info" title="New words are ready" />
      <Works variant="tinted" tone="correct" title="Saved to your notebook" />
      <Works variant="tinted" tone="not-yet" title="One word to go" />
    </Stack>
  ),
};
export const WithDescription: Story = { args: { title: 'Report saved', description: 'Find it on the page of Class 4B.' }, parameters: { audience: 'adult' } };
/** İçindeki iş ekranda da vardır. Haber giderse yol kapanmaz. */
export const WithAction: Story = { args: { tone: 'neutral', title: 'Class 4B is archived', action: { label: 'Bring it back', onPress: () => {} } }, parameters: { audience: 'adult' } };
export const CustomIcon: Story = { args: { tone: 'neutral', icon: BookmarkIcon, title: 'Word kept for later' } };

function Try() {
  const toast = useToast();
  return (
    <Stack>
      <Button variant="secondary" onPress={() => toast.show({ title: 'Saved to your notebook', tone: 'correct' })}>
        Save the word
      </Button>
      <Button variant="secondary" onPress={() => toast.show({ title: 'Word taken out', action: { label: 'Bring it back', onPress: () => toast.show({ title: 'The word is back', tone: 'correct' }) } })}>
        Take the word out
      </Button>
    </Stack>
  );
}
function TryTimed() {
  const toast = useToast();
  return (
    <Button variant="secondary" onPress={() => toast.show({ title: 'Report saved', description: 'Find it on the page of Class 4B.', tone: 'correct', variant: 'tinted', showTime: true })}>
      Save the report
    </Button>
  );
}
/** Alttaki çizgi kalan süreyi gösterir. Haberin üstünde durunca çizgi de süre de durur. Yalnızca yetişkin ekranında çizilir. */
export const Timed: Story = {
  render: () => (
    <ToastProvider>
      <TryTimed />
    </ToastProvider>
  ),
  parameters: { audience: 'adult' },
};

/** Haber ekranın üstünden gelir, süresi dolunca gider. Dokununca ya da üstünde durunca bekler. */
export const Live: Story = {
  render: () => (
    <ToastProvider>
      <Try />
    </ToastProvider>
  ),
};

function TryInDialog() {
  const toast = useToast();
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button variant="secondary" onPress={() => setOpen(true)}>
        Share the report
      </Button>
      <Dialog
        open={open}
        onOpenChange={setOpen}
        title="Share the report"
        description="Send this link to the family."
        actions={<Button onPress={() => toast.show({ title: 'Link copied', tone: 'correct' })}>Copy the link</Button>}
      />
    </>
  );
}
/** Pencere açıkken gelen haber pencerenin üstünde görünür. */
export const OverDialog: Story = {
  render: () => (
    <ToastProvider>
      <TryInDialog />
    </ToastProvider>
  ),
  parameters: { audience: 'adult' },
};

/** Bütün tonlar, iki zemin, açıklamalı, eylemli ve süreli. */
export const Overview: Story = {
  render: () => (
    <Stack gap="sm">
      <Works title="Sounds are off" />
      <Works tone="correct" title="Saved to your notebook" />
      <Works tone="info" title="New words are ready" description="Open your notebook to see them." />
      <Works tone="not-yet" title="One word to go" />
      <Works title="Word taken out" action={{ label: 'Bring it back', onPress: () => {} }} />
      <Works variant="tinted" tone="info" title="New words are ready" />
      <Works variant="tinted" tone="correct" title="Saved to your notebook" />
      <Works variant="tinted" tone="not-yet" title="One word to go" description="Pick one more word first." />
      <AdultOnly>
        <Works tone="correct" variant="tinted" title="Report saved" description="Find it on the page of Class 4B." showTime />
        <Works title="Class 4B is archived" action={{ label: 'Bring it back', onPress: () => {} }} showTime />
        <Works tone="danger" title="The report was not sent" action={{ label: 'Send again', onPress: () => {} }} />
      </AdultOnly>
    </Stack>
  ),
};
