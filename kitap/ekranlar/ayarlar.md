---
description: "Ebeveynin ayarları: ses, hatırlatma, görünüm ve silme. Çocuk buraya ParentGate'ten geçmeden gelmez."
icon: settings
tone: calm
keywords:
  - "Ayarlar"
  - "örnek ekran"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# Ayarlar

[Bu ekranı Storybook'ta](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/ekranlar-ayarlar--belge) telefon, tablet ve masaüstü boyunda deneyin.

## Canlı ekran

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=ekranlar-ayarlar--default&viewMode=story&example=1&device=phone" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=ekranlar-ayarlar--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

React Native sekmesi tarayıcıdaki önizlemedir. Ekrandaki veri örnektir.

## Bu ekranın kuralları

- Sesler kapalı başlar; karar vermeden önce örnek dinlenir.
- Çocuk bu ekrana ebeveyn kapısından geçmeden gelmez.
- Silme en sonda durur, buton ne sileceğini söyler.

## Kullandığı bileşenler

Ekran 13 hazır bileşenden kurulur. Kendi rengi ve ölçüsü yoktur.

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>Alert</strong></td><td>Sayfanın içinde durur ve bir durumu, onunla birlikte ne yapılacağını anlatır.</td><td><a href="../bilesenler/alert.md">../bilesenler/alert.md</a></td><td></td></tr><tr><td><strong>AlertDialog</strong></td><td>Geri alınamayan işten önce yetişkine bir kez soran, yalnızca iki çıkışı olan pencere.</td><td><a href="../bilesenler/alert-dialog.md">../bilesenler/alert-dialog.md</a></td><td></td></tr><tr><td><strong>Button</strong></td><td>Dokununca bir iş yapar: sonraki soruya geçer, kaydeder, dinletir.</td><td><a href="../bilesenler/button.md">../bilesenler/button.md</a></td><td></td></tr><tr><td><strong>Card</strong></td><td>İlgili birkaç bilgiyi tek kutuda toplar; istenirse kartın tamamı dokunulur.</td><td><a href="../bilesenler/card.md">../bilesenler/card.md</a></td><td></td></tr><tr><td><strong>Heading</strong></td><td>Ekranın, bölümün ya da kartın adı.</td><td><a href="../bilesenler/heading.md">../bilesenler/heading.md</a></td><td></td></tr><tr><td><strong>PageHeader</strong></td><td>Ekranın adı, geri butonu ve en fazla bir yan iş. Çocuğun ana sayfasında yanında Tofy durur.</td><td><a href="../bilesenler/page-header.md">../bilesenler/page-header.md</a></td><td></td></tr><tr><td><strong>SafeAreaScreen</strong></td><td>Ekranın dış kabı: zemin rengi, güvenli alan payı, kenar boşluğu ve altta duran parça.</td><td><a href="../bilesenler/safe-area-screen.md">../bilesenler/safe-area-screen.md</a></td><td></td></tr><tr><td><strong>SegmentedControl</strong></td><td>İki ile beş seçenekten birini seçtiren, bütün seçenekleri yan yana gösteren tek satır.</td><td><a href="../bilesenler/segmented-control.md">../bilesenler/segmented-control.md</a></td><td></td></tr><tr><td><strong>SoundSettings</strong></td><td>Ses efektlerini, titreşimi ve müziği ayrı ayrı açıp kapatır; her biri açılmadan önce denenir.</td><td><a href="../bilesenler/sound-settings.md">../bilesenler/sound-settings.md</a></td><td></td></tr><tr><td><strong>Stack</strong></td><td>Parçaları alt alta ya da yan yana, hep aynı boşluklarla dizer.</td><td><a href="../bilesenler/stack.md">../bilesenler/stack.md</a></td><td></td></tr><tr><td><strong>Switch</strong></td><td>Bir özelliği açar ya da kapatır ve hemen uygular.</td><td><a href="../bilesenler/switch.md">../bilesenler/switch.md</a></td><td></td></tr><tr><td><strong>Text</strong></td><td>Başlık dışındaki her yazı: soru, metin, etiket, yardımcı cümle ve öğretilen kelime.</td><td><a href="../bilesenler/text.md">../bilesenler/text.md</a></td><td></td></tr><tr><td><strong>TimePicker</strong></td><td>Günün bir saati: elle yazılır ya da listeden seçilir.</td><td><a href="../bilesenler/time-picker.md">../bilesenler/time-picker.md</a></td><td></td></tr></tbody></table>

## Kod

Kopyalayın, verileri kendi verinizle değiştirin.

{% tabs %}

{% tab title="React" %}

{% code title="Settings.tsx" %}
```tsx
import { useState } from 'react';
import { TrashIcon } from '@tofygo/icons';
import { Alert, AlertDialog, AppProvider, Button, Card, Heading, PageHeader, SafeAreaScreen, SegmentedControl, SoundSettings, Stack, Switch, Text, TimePicker, useAtLeast } from '@tofygo/react';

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
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="Settings.tsx" %}
```tsx
import { useState } from 'react';
import { TrashIcon } from '@tofygo/icons';
import { Alert, AlertDialog, AppProvider, Button, Card, Heading, PageHeader, SafeAreaScreen, SegmentedControl, SoundSettings, Stack, Switch, Text, TimePicker, useAtLeast } from '@tofygo/react-native';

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
```
{% endcode %}

{% endtab %}

{% endtabs %}
