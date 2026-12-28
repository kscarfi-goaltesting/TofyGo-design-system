import { useState } from 'react';
import { ChartIcon, FlashcardsIcon, TrashIcon, VerifiedIcon } from '@ds/icons';
import { Alert, AlertDialog, AppProvider, Button, Card, Heading, List, ListItem, PageHeader, SafeAreaScreen, SegmentedControl, SoundSettings, Stack, Switch, Text, TimePicker, useAtLeast } from '@ds/ui';

const looks = [
  { value: 'auto', label: 'Automatic' },
  { value: 'light', label: 'Light' },
  { value: 'dark', label: 'Dark' },
];

/** Haritada duranlar. Damganın ikonu mühürdür: pati izi yetişkin ekranında durmaz (karar 0019). */
const kept = [
  { id: 'stamps', one: 'stamp', many: 'stamps', icon: VerifiedIcon },
  { id: 'words', one: 'word', many: 'words', icon: FlashcardsIcon },
  { id: 'reports', one: 'report', many: 'reports', icon: ChartIcon },
] as const;

export interface SettingsProps {
  /** Haritası silinebilecek çocuk. */
  name: string;
  /** Haritada kaç damga, kelime ve rapor var? Kart ve silme penceresi aynı sayıları yazar. */
  map: Record<(typeof kept)[number]['id'], number>;
  onDelete: () => Promise<void>;
  onBack: () => void;
}

/** Ebeveynin ayarları: ses, hatırlatma, görünüm ve silme. Çocuk buraya ParentGate'ten geçmeden gelmez. */
export function Settings({ name, map, onDelete, onBack }: SettingsProps) {
  const [reminder, setReminder] = useState(false);
  const [look, setLook] = useState('auto');
  const [asking, setAsking] = useState(false);
  const [deleted, setDeleted] = useState(false);
  // Tek sütunda kartlar okuma sütunu kadardır: anahtar adından uzağa düşmez, satırlar aynı kenarda biter.
  const wide = useAtLeast('lg');
  // Sıfır olan yazılmaz: olmayan şey silinmez.
  const things = kept.filter(({ id }) => map[id] > 0).map(({ id, one, many, icon }) => <ListItem key={id} icon={icon} title={`${map[id]} ${map[id] === 1 ? one : many}`} />);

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
                ) : things.length === 0 ? (
                  <Text>Nothing is on the map yet.</Text>
                ) : (
                  <Stack gap="sm" align="start">
                    <List label="On the map">{things}</List>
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
          <List label="What is deleted">{things}</List>
        </AlertDialog>
      </SafeAreaScreen>
    </AppProvider>
  );
}
