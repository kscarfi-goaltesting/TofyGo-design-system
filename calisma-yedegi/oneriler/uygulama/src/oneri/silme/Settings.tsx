import { useId, useState } from 'react';
import { ChartIcon, FlashcardsIcon, PassportStampIcon, TrashIcon } from '@ds/icons';
import { Alert, AlertDialog, AppProvider, Button, Card, Heading, List, ListItem, PageHeader, SafeAreaScreen, SegmentedControl, SoundSettings, Stack, Switch, TimePicker, useAtLeast } from '@ds/ui';
import type { SettingsProps as Today } from '@ekranlar/Settings/Settings.tsx';

const looks = [
  { value: 'auto', label: 'Automatic' },
  { value: 'light', label: 'Light' },
  { value: 'dark', label: 'Dark' },
];

export interface SettingsProps extends Today {
  /** Haritada duranların sayısı. Kartta ve silme penceresinde aynı üç satırdır. */
  map: { stamps: number; words: number; reports: number };
}

const count = (value: number, one: string) => `${value} ${one}${value === 1 ? '' : 's'}`;

/** Pencerenin açıklaması yalnızca cümledir. Liste de ona eklenir: ekran okuyucu üç sayıyı pencere açılınca okur. */
const describe = (list: HTMLUListElement | null) => {
  const dialog = list?.closest('[role=alertdialog]');
  const now = dialog?.getAttribute('aria-describedby');
  if (dialog && list && now && !now.includes(list.id)) dialog.setAttribute('aria-describedby', `${now} ${list.id}`);
};

const MapList = ({ stamps, words, reports }: SettingsProps['map']) => (
  <List ref={describe} id={useId()} label="On the map">
    <ListItem title={count(stamps, 'stamp')} icon={PassportStampIcon} />
    <ListItem title={count(words, 'word')} icon={FlashcardsIcon} />
    <ListItem title={count(reports, 'report')} icon={ChartIcon} />
  </List>
);

/**
 * Bugünkü ayarların kopyası (`@ekranlar/Settings`). Değişen yalnızca haritanın kartı ve silme penceresi:
 * ikisinde de haritada ne olduğu sayısıyla, aynı üç satırda yazar.
 */
export function Settings({ name, map, onDelete, onBack }: SettingsProps) {
  const [reminder, setReminder] = useState(false);
  const [look, setLook] = useState('auto');
  const [asking, setAsking] = useState(false);
  const [deleted, setDeleted] = useState(false);
  // Tek sütunda kartlar okuma sütunu kadardır: anahtar adından uzağa düşmez, satırlar aynı kenarda biter.
  const wide = useAtLeast('lg');

  return (
    <AppProvider theme={look === 'light' || look === 'dark' ? look : undefined}>
      <SafeAreaScreen width={wide ? 'wide' : 'default'} scroll>
        <PageHeader title="Settings" onBack={onBack} />
        <Stack gap="lg" horizontalFrom="lg">
          <Stack gap="lg" grow>
            <Card size="lg">
              <Stack gap="sm">
                <Heading level={2} size="card">
                  Sounds
                </Heading>
                {/* Öğretilen kelimenin sesi burada yoktur: o ders içeriğidir, kapanmaz. */}
                <SoundSettings />
              </Stack>
            </Card>
            <Card size="lg">
              <Stack gap="sm">
                <Heading level={2} size="card">
                  Reminder
                </Heading>
                <Switch label="Remind me once a day" description={`It comes to your phone, not to ${name}.`} checked={reminder} onChange={setReminder} />
                {reminder && <TimePicker label="Time" defaultValue="18:00" step={15} />}
              </Stack>
            </Card>
          </Stack>
          <Stack gap="lg" grow>
            <Card size="lg">
              <Stack gap="sm">
                <Heading level={2} size="card">
                  Look
                </Heading>
                <SegmentedControl label="Theme" hideLabel fullWidth options={looks} value={look} onChange={setLook} />
              </Stack>
            </Card>
            {/* Silme en sonda durur. Buton neyi sileceğini söyler, kırmızı dolgu yalnızca onay penceresindedir. */}
            <Card size="lg">
              <Stack gap="sm">
                <Heading level={2} size="card">
                  {name}’s map
                </Heading>
                {deleted ? (
                  <Alert live tone="correct" title="The map is deleted.">
                    {name} starts a new one next time.
                  </Alert>
                ) : (
                  <Stack gap="sm" align="start">
                    <MapList {...map} />
                    <Button variant="secondary" icon={TrashIcon} onPress={() => setAsking(true)}>
                      Delete the map
                    </Button>
                  </Stack>
                )}
              </Stack>
            </Card>
          </Stack>
        </Stack>
        <AlertDialog
          open={asking}
          onOpenChange={setAsking}
          title={`Delete ${name}’s map?`}
          description="You cannot get these back."
          confirmLabel="Delete the map"
          cancelLabel="Keep the map"
          onConfirm={async () => {
            await onDelete();
            setDeleted(true);
          }}
        >
          <MapList {...map} />
        </AlertDialog>
      </SafeAreaScreen>
    </AppProvider>
  );
}
