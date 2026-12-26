import { useState } from 'react';
import { TrashIcon } from '@ds/icons';
import { Alert, AlertDialog, AppProvider, Button, Card, Heading, PageHeader, SafeAreaScreen, SegmentedControl, SoundSettings, Stack, Switch, Text, TimePicker, useAtLeast } from '@ds/ui';

const looks = [
  { value: 'auto', label: 'Automatic' },
  { value: 'light', label: 'Light' },
  { value: 'dark', label: 'Dark' },
];

export interface SettingsProps {
  /** Haritası silinebilecek çocuk. */
  name: string;
  onDelete: () => Promise<void>;
  onBack: () => void;
}

/** Ebeveynin ayarları: ses, hatırlatma, görünüm ve silme. Çocuk buraya ParentGate'ten geçmeden gelmez. */
export function Settings({ name, onDelete, onBack }: SettingsProps) {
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
                    <Text>The map keeps stamps, words and reports.</Text>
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
          description="Stamps, words and reports are deleted too. This cannot be undone."
          confirmLabel="Delete the map"
          cancelLabel="Keep the map"
          onConfirm={async () => {
            await onDelete();
            setDeleted(true);
          }}
        />
      </SafeAreaScreen>
    </AppProvider>
  );
}
