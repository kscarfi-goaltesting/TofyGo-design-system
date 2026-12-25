import { useState } from 'react';
import { BookmarkIcon } from '@ds/icons';
import { Button, Dialog, Stack, Toast, ToastProvider, useToast } from '@ds/ui';
import { AdultOnly } from '../../adult-only.tsx';
import type { Meta, StoryObj } from '../../story.ts';

const meta = {
  id: 'toast',
  title: 'Bileşenler/Açılır katman/Toast',
  component: Toast,
  args: { title: 'Saved to your notebook', tone: 'correct', onClose: () => {} },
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
      <Button variant="secondary" onPress={() => toast.show({ title: 'Word taken out', action: { label: 'Bring it back', onPress: () => {} } })}>
        Take the word out
      </Button>
    </Stack>
  );
}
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

/** Bütün tonlar, açıklamalı ve eylemli. */
export const Overview: Story = {
  render: () => (
    <Stack gap="sm">
      <Toast title="Sounds are off" onClose={() => {}} />
      <Toast tone="correct" title="Saved to your notebook" onClose={() => {}} />
      <Toast tone="info" title="New words are ready" description="Open your notebook to see them." onClose={() => {}} />
      <Toast tone="not-yet" title="One word to go" onClose={() => {}} />
      <Toast title="Word taken out" action={{ label: 'Bring it back', onPress: () => {} }} onClose={() => {}} />
      <AdultOnly>
        <Toast tone="danger" title="The report was not sent" action={{ label: 'Send again', onPress: () => {} }} onClose={() => {}} />
      </AdultOnly>
    </Stack>
  ),
};
