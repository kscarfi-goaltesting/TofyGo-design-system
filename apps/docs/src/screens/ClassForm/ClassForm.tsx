import { useState } from 'react';
import { ClassIcon, TrashIcon } from '@ds/icons';
import { AlertDialog, Button, Card, DateRangePicker, EmptyState, Form, Heading, MultiSelect, PageHeader, SafeAreaScreen, Select, Stack, Text, Textarea, TextField, type DayRange, type FormErrors } from '@ds/ui';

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
  /** Sunucu bir alanı kabul etmezse nedenini alanın adıyla döndürür. */
  onSave: (draft: ClassDraft) => Promise<FormErrors | void>;
  onDelete: () => Promise<void>;
  onBack: () => void;
}

const empty: ClassDraft = { name: '', level: '', topics: [], term: null, note: '' };

/** Öğretmenin sınıf formu. Önce hata, sonra kayıt, en sonda silme; üçü de ne olduğunu yazıyla söyler. */
export function ClassForm({ levels, topics, terms, onSave, onDelete, onBack }: ClassFormProps) {
  const [draft, setDraft] = useState(empty);
  const [savedName, setSavedName] = useState<string>();
  const [asks, setAsks] = useState(false);
  const [deleted, setDeleted] = useState<string>();
  const set = <Key extends keyof ClassDraft>(key: Key) => (value: ClassDraft[Key]) => setDraft((before) => ({ ...before, [key]: value }));

  const save = async () => {
    const errors = await onSave(draft);
    if (errors) return errors;
    setSavedName(draft.name.trim());
  };
  const remove = async () => {
    await onDelete();
    setDeleted(savedName);
    setSavedName(undefined);
    setDraft(empty);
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

  return (
    <SafeAreaScreen scroll>
      <PageHeader title={savedName ?? 'New class'} description="You can change all of this later." onBack={onBack} />
      <Stack gap="lg">
        <Card size="lg">
          <Form
            label={savedName ?? 'New class'}
            validate={() => ({ name: draft.name.trim() ? undefined : 'Write a name.', level: draft.level ? undefined : 'Pick a level.' })}
            onSubmit={save}
            actions={<Button submit>Save the class</Button>}
          >
            <TextField label="Class name" name="name" description="For example Class 4B." value={draft.name} onChange={set('name')} />
            <Select label="Level" name="level" options={levels} value={draft.level} onChange={set('level')} />
            <MultiSelect label="Topics" optional description="The first stories come from these." options={topics} value={draft.topics} onChange={set('topics')} />
            <DateRangePicker label="Term" optional presets={terms} value={draft.term} onChange={set('term')} />
            <Textarea label="Note for families" optional description="They read it first in the report." value={draft.note} onChange={set('note')} />
          </Form>
        </Card>
        {savedName && (
          <Card size="lg">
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
        )}
      </Stack>
      <AlertDialog
        open={asks}
        onOpenChange={setAsks}
        title={`Delete ${savedName ?? ''}?`}
        description="Its reports and tasks are deleted too. This cannot be undone."
        confirmLabel="Delete the class"
        cancelLabel="Keep the class"
        onConfirm={remove}
      />
    </SafeAreaScreen>
  );
}
