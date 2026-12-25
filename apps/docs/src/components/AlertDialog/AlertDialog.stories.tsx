import { useEffect, useState } from 'react';
import { DocumentIcon, ListIcon, SendIcon } from '@ds/icons';
import { AlertDialog, Button, Grid, List, ListItem, OverlayPreview, Stack, Text, type AlertDialogProps } from '@ds/ui';
import type { Meta, StoryObj } from '../../story.ts';

const none = () => {};
/** Hiç bitmeyen ve yarıda kalan iş. Bunlar örnektir, hiçbir yere istek gitmez. */
const waiting = () => new Promise<void>(none);
const failing = () => Promise.reject(new Error('Örnek: bağlantı yok'));

/** Silineceklerin listesi. Sayılar örnektir. */
const goes = (
  <List label="What is deleted">
    <ListItem title="12 reports" icon={DocumentIcon} />
    <ListItem title="3 word lists" icon={ListIcon} />
  </List>
);

const meta = {
  id: 'alert-dialog',
  title: 'Bileşenler/Açılır katman/AlertDialog',
  component: AlertDialog,
  args: { open: false, onOpenChange: none, title: 'Delete Class 4B?', description: 'Its reports are deleted too. This cannot be undone.', confirmLabel: 'Delete class', cancelLabel: 'Keep class', onConfirm: none },
  parameters: { center: true, audience: 'adult' },
} satisfies Meta<typeof AlertDialog>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Bulunduğu yere çizilmiş pencere: sayfayı örtmez. */
const inPlace = (args: AlertDialogProps) => (
  <OverlayPreview>
    <AlertDialog {...args} open />
  </OverlayPreview>
);
/** Bekleyen hâl ancak basınca doğar. Duran görüntüde de bulunsun diye hikâye onay butonuna kendisi basar. */
const Pressed = (props: AlertDialogProps) => {
  useEffect(() => globalThis.document?.querySelector<HTMLElement>(`[data-testid='${props.testID}'] button:last-of-type`)?.click(), [props.testID]);
  return inPlace(props);
};

/** Butona bas: odak zararsız butondadır. Onaylayınca buton bekler, iş bitince pencere kapanır. */
export const Default: Story = {
  render: function Render(args) {
    const [open, setOpen] = useState(args.open);
    const [deleted, setDeleted] = useState(false);
    const remove = () => new Promise<void>((done) => setTimeout(done, 1200)).then(() => setDeleted(true));
    return (
      <Stack gap="sm" align="center">
        {deleted && <Text>Class 4B is deleted.</Text>}
        <Button variant="secondary" onPress={() => (deleted ? setDeleted(false) : setOpen(true))}>
          {deleted ? 'Show the button again' : 'Delete class'}
        </Button>
        <AlertDialog {...args} open={open} onOpenChange={setOpen} onConfirm={remove} />
      </Stack>
    );
  },
};
/** Açık hâli. Dar pencerede alta yaslanır. */
export const Open: Story = { args: { open: true } };
/** Neyin gideceği tek tek yazar. Uzun liste kendi içinde kayar, butonlar yerinde kalır. */
export const WithList: Story = { args: { children: goes }, render: inPlace };
/** Geri alınamayan ama bir şey silmeyen iş: kırmızı değildir. */
export const Harmless: Story = {
  args: { tone: 'default', title: 'Send the report now?', description: 'Parents of Class 4B get it today. You cannot take it back.', confirmLabel: 'Send report', confirmIcon: SendIcon, cancelLabel: 'Not now' },
  render: inPlace,
};
/** İş sürüyor: ikinci basış, Esc ve vazgeç çalışmaz. */
export const Loading: Story = { args: { testID: 'loading', onConfirm: waiting }, render: (args) => <Pressed {...args} /> };
/** Onaya bas: örnek iş yapılamaz. Pencere açık kalır, ne olduğu butonların üstünde yazar. */
export const Failed: Story = { args: { onConfirm: failing }, render: inPlace };

/** İki ton, silineceklerin listesi, bekleyen hâl ve uzun yazı. */
export const Overview: Story = {
  parameters: { audit: { ignore: ['danger'], why: 'Pencereler belge için yan yana çizilir. Ekranda aynı anda tek pencere ve tek kırmızı buton olur.' } },
  render: (args) => (
    <OverlayPreview>
      <Grid itemWidth="lg" gap="lg" maxColumns={3}>
        <Stack>
          <AlertDialog {...args} open />
        </Stack>
        <Stack>
          <AlertDialog {...args} {...Harmless.args} open />
        </Stack>
        <Stack>
          <AlertDialog {...args} open>
            {goes}
          </AlertDialog>
        </Stack>
        <Stack>
          <Pressed {...args} testID="overview-loading" onConfirm={waiting} />
        </Stack>
        <Stack>
          <AlertDialog {...args} open title="Delete Class 4B and all of its reports?" confirmLabel="Delete the class and its reports" cancelLabel="Keep the class" />
        </Stack>
      </Grid>
    </OverlayPreview>
  ),
};
