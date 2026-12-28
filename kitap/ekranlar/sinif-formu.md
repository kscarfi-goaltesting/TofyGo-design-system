---
description: "Öğretmenin sınıf formu. Önce hata, sonra kayıt. Kaydedilen form tek satıra katlanır, altından çocukların sınıfa girdiği kart çıkar. \"Change\" formu geri açar; silme de oradadır, formun altında."
icon: people-group
tone: page
keywords:
  - "Sınıf formu"
  - "örnek ekran"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# Sınıf formu

[Bu ekranı Storybook'ta](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/ekranlar-sinif-formu--belge) telefon, tablet ve masaüstü boyunda deneyin.

## Canlı ekran

### İlk hâli

Kaydedince form tek satıra katlanır, altından katılma kartı çıkar.

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=ekranlar-sinif-formu--default&viewMode=story&example=1&device=phone" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=ekranlar-sinif-formu--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

### Kaydedilmiş sınıf

Kayıtlı sınıf: form katlı açılır, "Change" onu geri getirir.

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=ekranlar-sinif-formu--saved&viewMode=story&example=1&device=phone" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=ekranlar-sinif-formu--saved&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

React Native sekmesi tarayıcıdaki önizlemedir. Ekrandaki veri örnektir.

## Bu ekranın kuralları

- Hata yalnızca gönderince çıkar, düzelince hemen kalkar.
- Her hata alanının altında ve üstteki özette aynı cümledir.
- Silme buton üstünde ne sileceğini söyler.

## Kullandığı bileşenler

Ekran 18 hazır bileşenden kurulur. Kendi rengi ve ölçüsü yoktur.

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>AlertDialog</strong></td><td>Geri alınamayan işten önce yetişkine bir kez soran, yalnızca iki çıkışı olan pencere.</td><td><a href="../bilesenler/alert-dialog.md">../bilesenler/alert-dialog.md</a></td><td></td></tr><tr><td><strong>Button</strong></td><td>Dokununca bir iş yapar: sonraki soruya geçer, kaydeder, dinletir.</td><td><a href="../bilesenler/button.md">../bilesenler/button.md</a></td><td></td></tr><tr><td><strong>Card</strong></td><td>İlgili birkaç bilgiyi tek kutuda toplar; istenirse kartın tamamı dokunulur.</td><td><a href="../bilesenler/card.md">../bilesenler/card.md</a></td><td></td></tr><tr><td><strong>DateRangePicker</strong></td><td>Yetişkinin formunda iki gün arası: elle yazılır, takvimden ya da hazır aralıklardan seçilir.</td><td><a href="../bilesenler/date-range-picker.md">../bilesenler/date-range-picker.md</a></td><td></td></tr><tr><td><strong>EmptyState</strong></td><td>Henüz içerik yokken ne olacağını ve ilk adımı gösteren boş ekran.</td><td><a href="../bilesenler/empty-state.md">../bilesenler/empty-state.md</a></td><td></td></tr><tr><td><strong>FoldCard</strong></td><td>İşi bitince tek satıra katlanan ve istenince yeniden açılan kart.</td><td><a href="../bilesenler/fold-card.md">../bilesenler/fold-card.md</a></td><td></td></tr><tr><td><strong>Form</strong></td><td>Birlikte gönderilen alanları denetler, hatayı alanına götürür, kaydın sonucunu söyler.</td><td><a href="../bilesenler/form.md">../bilesenler/form.md</a></td><td></td></tr><tr><td><strong>Heading</strong></td><td>Ekranın, bölümün ya da kartın adı.</td><td><a href="../bilesenler/heading.md">../bilesenler/heading.md</a></td><td></td></tr><tr><td><strong>MultiSelect</strong></td><td>Bir listeden birden çok seçim; seçilenler tek satırda ilk adla ve kalanın sayısıyla özetlenir.</td><td><a href="../bilesenler/multi-select.md">../bilesenler/multi-select.md</a></td><td></td></tr><tr><td><strong>PageHeader</strong></td><td>Ekranın adı, geri butonu ve en fazla bir yan iş; çocuğun ana sayfasında yanında Tofy durur.</td><td><a href="../bilesenler/page-header.md">../bilesenler/page-header.md</a></td><td></td></tr><tr><td><strong>QRCode</strong></td><td>Telefonun kamerasıyla okunan kare kod: sınıfa katılmak ya da uygulamayı indirmek için.</td><td><a href="../bilesenler/qrcode.md">../bilesenler/qrcode.md</a></td><td></td></tr><tr><td><strong>SafeAreaScreen</strong></td><td>Ekranın dış kabı: zemin rengi, güvenli alan payı, kenar boşluğu ve altta duran parça.</td><td><a href="../bilesenler/safe-area-screen.md">../bilesenler/safe-area-screen.md</a></td><td></td></tr><tr><td><strong>Select</strong></td><td>Bir listeden tek seçim; liste ancak dokununca açılır, ekranda az yer kaplar.</td><td><a href="../bilesenler/select.md">../bilesenler/select.md</a></td><td></td></tr><tr><td><strong>Stack</strong></td><td>Parçaları alt alta ya da yan yana, hep aynı boşluklarla dizer.</td><td><a href="../bilesenler/stack.md">../bilesenler/stack.md</a></td><td></td></tr><tr><td><strong>Text</strong></td><td>Başlık dışındaki her yazı: soru, metin, etiket, yardımcı cümle ve öğretilen kelime.</td><td><a href="../bilesenler/text.md">../bilesenler/text.md</a></td><td></td></tr><tr><td><strong>Textarea</strong></td><td>Birkaç cümlelik yazı alır ve yazı geldikçe uzar.</td><td><a href="../bilesenler/textarea.md">../bilesenler/textarea.md</a></td><td></td></tr><tr><td><strong>TextField</strong></td><td>Kısa bir yazının girildiği alan: etiketi, yardımı ve sonucu hep birlikte durur.</td><td><a href="../bilesenler/text-field.md">../bilesenler/text-field.md</a></td><td></td></tr><tr><td><strong>VisuallyHidden</strong></td><td>Ekranda görünmeyen, yalnızca ekran okuyucunun okuduğu yazı.</td><td><a href="../bilesenler/visually-hidden.md">../bilesenler/visually-hidden.md</a></td><td></td></tr></tbody></table>

## Kod

Kopyalayın, verileri kendi verinizle değiştirin.

{% tabs %}

{% tab title="React" %}

{% code title="ClassForm.tsx" %}
```tsx
import { useState } from 'react';
import { ClassIcon, TrashIcon } from '@tofygo/icons';
import { AlertDialog, Button, Card, DateRangePicker, EmptyState, FoldCard, Form, formatDay, Heading, MultiSelect, PageHeader, QRCode, SafeAreaScreen, Select, Stack, Text, Textarea, TextField, useAtLeast, useToast, VisuallyHidden, type DayRange, type FormErrors } from '@tofygo/react';

export interface ClassDraft {
  name: string;
  level: string;
  topics: string[];
  term: DayRange | null;
  /** Ailelerin raporda gördüğü cümle. */
  note: string;
}

export interface ClassFormProps {
  levels: { value: string; label: string }[];
  topics: { value: string; label: string }[];
  /** Okulun dönemleri, takvimin yanında hazır durur. */
  terms: { label: string; value: DayRange }[];
  /** Kayıtlı sınıf: ekran katlı formla açılır. Verilmezse yeni sınıf kurulur. */
  saved?: ClassDraft;
  /** Çocukların sınıfa girdiği kod ve kare kodun taşıdığı bağlantı. İkisini de sunucu üretir. */
  invite: { code: string; link: string };
  /** Sunucu bir alanı kabul etmezse nedenini alanın adıyla döndürür. */
  onSave: (draft: ClassDraft) => Promise<FormErrors | void>;
  onDelete: () => Promise<void>;
  /** Her çocuğa bir kart basar: adı, kare kod ve kod. */
  onPrint: () => void;
  onBack: () => void;
}

const empty: ClassDraft = { name: '', level: '', topics: [], term: null, note: '' };

/**
 * Öğretmenin sınıf formu. Önce hata, sonra kayıt. Kaydedilen form tek satıra katlanır, altından çocukların sınıfa girdiği kart çıkar.
 * "Change" formu geri açar; silme de oradadır, formun altında.
 */
export function ClassForm({ levels, topics, terms, saved: given, invite, onSave, onDelete, onPrint, onBack }: ClassFormProps) {
  const toast = useToast();
  // Yan yana yer yoksa katılma kartı tahtaya asılan kâğıt gibi ortalanır.
  const wide = useAtLeast('md');
  const [saved, setSaved] = useState(given);
  const [draft, setDraft] = useState(given ?? empty);
  const [open, setOpen] = useState(!given);
  /** Her "Change" temiz bir form açar: önceki kaydın sözü ve hataları kalmaz. */
  const [turn, setTurn] = useState(0);
  const [asks, setAsks] = useState(false);
  const [deleted, setDeleted] = useState<string>();
  const set = <Key extends keyof ClassDraft>(key: Key) => (value: ClassDraft[Key]) => setDraft((before) => ({ ...before, [key]: value }));
  const name = saved?.name.trim();

  const save = async () => {
    const errors = await onSave(draft);
    if (errors) return errors;
    setSaved(draft);
    setOpen(false);
  };
  const change = () => {
    setTurn(turn + 1);
    setOpen(true);
  };
  const keep = () => {
    setDraft(saved ?? empty);
    setOpen(false);
  };
  const remove = async () => {
    await onDelete();
    setDeleted(name);
    setSaved(undefined);
    setDraft(empty);
    setOpen(true);
  };
  const print = () => {
    onPrint();
    toast.show({ title: 'The join cards are on their way to the printer.', tone: 'correct' });
  };

  if (deleted) {
    return (
      <SafeAreaScreen width="wide" scroll>
        <PageHeader title="Classes" onBack={onBack} />
        <EmptyState
          icon={ClassIcon}
          title={`${deleted} is deleted.`}
          description="The children keep their own maps and words."
          action={<Button onPress={() => setDeleted(undefined)}>Make a new class</Button>}
        />
      </SafeAreaScreen>
    );
  }

  const isReady = !open && saved !== undefined;
  const level = levels.find(({ value }) => value === saved?.level)?.label ?? '';
  return (
    <SafeAreaScreen scroll>
      <PageHeader title={name ?? 'New class'} description={isReady ? 'The class is ready.' : name ? 'The join code stays the same.' : 'You can change all of this later.'} onBack={onBack} />
      <VisuallyHidden live="polite">{isReady ? `${name} is ready.` : ''}</VisuallyHidden>
      <FoldCard
        label={name ?? 'New class'}
        summary={saved?.term ? [level, nameOf(saved.term, terms)] : [level]}
        open={open}
        onOpenChange={change}
        below={
          isReady ? (
            <Card>
              <Stack gap="lg" align="center" direction={wide ? 'horizontal' : 'vertical'}>
                <QRCode size="lg" value={invite.link} label={`Scan to join ${name}`} caption={invite.code} />
                <Stack gap="md" align={wide ? 'start' : 'center'} grow={wide}>
                  <Stack gap="xs">
                    <Heading level={2} size="title" align={wide ? 'start' : 'center'}>
                      Children join with this card
                    </Heading>
                    <Text align={wide ? 'start' : 'center'}>Scan it, or type the code.</Text>
                  </Stack>
                  <Button fullWidth={!wide} onPress={print}>
                    Print a card for each child
                  </Button>
                </Stack>
              </Stack>
            </Card>
          ) : (
            saved && (
              <Card>
                <Stack gap="md" align="start">
                  <Heading level={2} size="card">
                    Delete the class
                  </Heading>
                  <Text>Reports for this class go away. The children keep their own maps.</Text>
                  <Button variant="secondary" icon={TrashIcon} onPress={() => setAsks(true)}>
                    Delete the class
                  </Button>
                </Stack>
              </Card>
            )
          )
        }
      >
        <Form
          key={turn}
          label={name ?? 'New class'}
          validate={() => ({ name: draft.name.trim() ? undefined : 'Write a name.', level: draft.level ? undefined : 'Pick a level.' })}
          onSubmit={save}
          // Sonucu katlanan kart ve başlık söyler, solan formda ikinci bir söz belirmez.
          savedMessage=""
          actions={
            <>
              <Button submit>Save the class</Button>
              {turn > 0 && (
                <Button variant="quiet" onPress={keep}>
                  Not now
                </Button>
              )}
            </>
          }
        >
          <TextField label="Class name" name="name" description="For example Class 4B." value={draft.name} onChange={set('name')} />
          <Select label="Level" name="level" options={levels} value={draft.level} onChange={set('level')} />
          <MultiSelect label="Topics" optional description="The first stories come from these." options={topics} value={draft.topics} onChange={set('topics')} />
          <DateRangePicker label="Term" optional presets={terms} value={draft.term} onChange={set('term')} />
          <Textarea label="Note for families" optional description="They read it first in the report." value={draft.note} onChange={set('note')} />
        </Form>
      </FoldCard>
      <AlertDialog
        open={asks}
        onOpenChange={setAsks}
        title={`Delete ${name ?? ''}?`}
        description="Its reports and tasks are deleted too. This cannot be undone."
        confirmLabel="Delete the class"
        cancelLabel="Keep the class"
        onConfirm={remove}
      />
    </SafeAreaScreen>
  );
}

/** Hazır dönemin adı. Elle seçilen günler kısa yazılır: "Sep 14 to Jan 22". */
function nameOf(term: DayRange, terms: ClassFormProps['terms']) {
  const known = terms.find(({ value }) => value.start === term.start && value.end === term.end);
  return known?.label ?? `${formatDay(term.start, 'en', 'short')} to ${formatDay(term.end, 'en', 'short')}`;
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="ClassForm.tsx" %}
```tsx
import { useState } from 'react';
import { ClassIcon, TrashIcon } from '@tofygo/icons';
import { AlertDialog, Button, Card, DateRangePicker, EmptyState, FoldCard, Form, formatDay, Heading, MultiSelect, PageHeader, QRCode, SafeAreaScreen, Select, Stack, Text, Textarea, TextField, useAtLeast, useToast, VisuallyHidden, type DayRange, type FormErrors } from '@tofygo/react-native';

export interface ClassDraft {
  name: string;
  level: string;
  topics: string[];
  term: DayRange | null;
  /** Ailelerin raporda gördüğü cümle. */
  note: string;
}

export interface ClassFormProps {
  levels: { value: string; label: string }[];
  topics: { value: string; label: string }[];
  /** Okulun dönemleri, takvimin yanında hazır durur. */
  terms: { label: string; value: DayRange }[];
  /** Kayıtlı sınıf: ekran katlı formla açılır. Verilmezse yeni sınıf kurulur. */
  saved?: ClassDraft;
  /** Çocukların sınıfa girdiği kod ve kare kodun taşıdığı bağlantı. İkisini de sunucu üretir. */
  invite: { code: string; link: string };
  /** Sunucu bir alanı kabul etmezse nedenini alanın adıyla döndürür. */
  onSave: (draft: ClassDraft) => Promise<FormErrors | void>;
  onDelete: () => Promise<void>;
  /** Her çocuğa bir kart basar: adı, kare kod ve kod. */
  onPrint: () => void;
  onBack: () => void;
}

const empty: ClassDraft = { name: '', level: '', topics: [], term: null, note: '' };

/**
 * Öğretmenin sınıf formu. Önce hata, sonra kayıt. Kaydedilen form tek satıra katlanır, altından çocukların sınıfa girdiği kart çıkar.
 * "Change" formu geri açar; silme de oradadır, formun altında.
 */
export function ClassForm({ levels, topics, terms, saved: given, invite, onSave, onDelete, onPrint, onBack }: ClassFormProps) {
  const toast = useToast();
  // Yan yana yer yoksa katılma kartı tahtaya asılan kâğıt gibi ortalanır.
  const wide = useAtLeast('md');
  const [saved, setSaved] = useState(given);
  const [draft, setDraft] = useState(given ?? empty);
  const [open, setOpen] = useState(!given);
  /** Her "Change" temiz bir form açar: önceki kaydın sözü ve hataları kalmaz. */
  const [turn, setTurn] = useState(0);
  const [asks, setAsks] = useState(false);
  const [deleted, setDeleted] = useState<string>();
  const set = <Key extends keyof ClassDraft>(key: Key) => (value: ClassDraft[Key]) => setDraft((before) => ({ ...before, [key]: value }));
  const name = saved?.name.trim();

  const save = async () => {
    const errors = await onSave(draft);
    if (errors) return errors;
    setSaved(draft);
    setOpen(false);
  };
  const change = () => {
    setTurn(turn + 1);
    setOpen(true);
  };
  const keep = () => {
    setDraft(saved ?? empty);
    setOpen(false);
  };
  const remove = async () => {
    await onDelete();
    setDeleted(name);
    setSaved(undefined);
    setDraft(empty);
    setOpen(true);
  };
  const print = () => {
    onPrint();
    toast.show({ title: 'The join cards are on their way to the printer.', tone: 'correct' });
  };

  if (deleted) {
    return (
      <SafeAreaScreen width="wide" scroll>
        <PageHeader title="Classes" onBack={onBack} />
        <EmptyState
          icon={ClassIcon}
          title={`${deleted} is deleted.`}
          description="The children keep their own maps and words."
          action={<Button onPress={() => setDeleted(undefined)}>Make a new class</Button>}
        />
      </SafeAreaScreen>
    );
  }

  const isReady = !open && saved !== undefined;
  const level = levels.find(({ value }) => value === saved?.level)?.label ?? '';
  return (
    <SafeAreaScreen scroll>
      <PageHeader title={name ?? 'New class'} description={isReady ? 'The class is ready.' : name ? 'The join code stays the same.' : 'You can change all of this later.'} onBack={onBack} />
      <VisuallyHidden live="polite">{isReady ? `${name} is ready.` : ''}</VisuallyHidden>
      <FoldCard
        label={name ?? 'New class'}
        summary={saved?.term ? [level, nameOf(saved.term, terms)] : [level]}
        open={open}
        onOpenChange={change}
        below={
          isReady ? (
            <Card>
              <Stack gap="lg" align="center" direction={wide ? 'horizontal' : 'vertical'}>
                <QRCode size="lg" value={invite.link} label={`Scan to join ${name}`} caption={invite.code} />
                <Stack gap="md" align={wide ? 'start' : 'center'} grow={wide}>
                  <Stack gap="xs">
                    <Heading level={2} size="title" align={wide ? 'start' : 'center'}>
                      Children join with this card
                    </Heading>
                    <Text align={wide ? 'start' : 'center'}>Scan it, or type the code.</Text>
                  </Stack>
                  <Button fullWidth={!wide} onPress={print}>
                    Print a card for each child
                  </Button>
                </Stack>
              </Stack>
            </Card>
          ) : (
            saved && (
              <Card>
                <Stack gap="md" align="start">
                  <Heading level={2} size="card">
                    Delete the class
                  </Heading>
                  <Text>Reports for this class go away. The children keep their own maps.</Text>
                  <Button variant="secondary" icon={TrashIcon} onPress={() => setAsks(true)}>
                    Delete the class
                  </Button>
                </Stack>
              </Card>
            )
          )
        }
      >
        <Form
          key={turn}
          label={name ?? 'New class'}
          validate={() => ({ name: draft.name.trim() ? undefined : 'Write a name.', level: draft.level ? undefined : 'Pick a level.' })}
          onSubmit={save}
          // Sonucu katlanan kart ve başlık söyler, solan formda ikinci bir söz belirmez.
          savedMessage=""
          actions={
            <>
              <Button submit>Save the class</Button>
              {turn > 0 && (
                <Button variant="quiet" onPress={keep}>
                  Not now
                </Button>
              )}
            </>
          }
        >
          <TextField label="Class name" name="name" description="For example Class 4B." value={draft.name} onChange={set('name')} />
          <Select label="Level" name="level" options={levels} value={draft.level} onChange={set('level')} />
          <MultiSelect label="Topics" optional description="The first stories come from these." options={topics} value={draft.topics} onChange={set('topics')} />
          <DateRangePicker label="Term" optional presets={terms} value={draft.term} onChange={set('term')} />
          <Textarea label="Note for families" optional description="They read it first in the report." value={draft.note} onChange={set('note')} />
        </Form>
      </FoldCard>
      <AlertDialog
        open={asks}
        onOpenChange={setAsks}
        title={`Delete ${name ?? ''}?`}
        description="Its reports and tasks are deleted too. This cannot be undone."
        confirmLabel="Delete the class"
        cancelLabel="Keep the class"
        onConfirm={remove}
      />
    </SafeAreaScreen>
  );
}

/** Hazır dönemin adı. Elle seçilen günler kısa yazılır: "Sep 14 to Jan 22". */
function nameOf(term: DayRange, terms: ClassFormProps['terms']) {
  const known = terms.find(({ value }) => value.start === term.start && value.end === term.end);
  return known?.label ?? `${formatDay(term.start, 'en', 'short')} to ${formatDay(term.end, 'en', 'short')}`;
}
```
{% endcode %}

{% endtab %}

{% endtabs %}
