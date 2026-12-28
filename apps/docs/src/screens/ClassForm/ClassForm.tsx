import { useState } from 'react';
import { ClassIcon, TrashIcon } from '@ds/icons';
import { AlertDialog, Button, Card, DateRangePicker, EmptyState, FoldCard, Form, formatDay, Heading, MultiSelect, PageHeader, QRCode, SafeAreaScreen, Select, Stack, Text, Textarea, TextField, useAtLeast, useToast, VisuallyHidden, type DayRange, type FormErrors } from '@ds/ui';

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
