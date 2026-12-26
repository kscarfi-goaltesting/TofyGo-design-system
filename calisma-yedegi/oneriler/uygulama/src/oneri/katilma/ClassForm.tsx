import { useLayoutEffect, useRef, useState } from 'react';
import { ClassIcon, TrashIcon } from '@ds/icons';
import { AlertDialog, Button, Card, DateRangePicker, EmptyState, Form, formatDay, Heading, MultiSelect, PageHeader, QRCode, SafeAreaScreen, Select, Stack, Text, Textarea, TextField } from '@ds/ui';
import type { ClassDraft, ClassFormProps as Today } from '@ekranlar/ClassForm/ClassForm.tsx';

export interface ClassFormProps extends Today {
  /** Sınıfın kodu ve kare kodun taşıdığı bağlantı. İkisini de uygulama kaydederken üretir. */
  invite: { code: string; link: string };
  onPrint: () => void;
}

type View = 'form' | 'card';

const empty: ClassDraft = { name: '', level: '', topics: [], term: null, note: '' };

/**
 * Bugünkü sınıf formunun kopyası (`@ekranlar/ClassForm`). Değişen, kayıttan sonrası: form tek satıra katlanır,
 * altından çocukların sınıfa girdiği kart çıkar. "Change" formu yeniden açar; silme de orada, formun altındadır.
 */
export function ClassForm({ levels, topics, terms, invite, onSave, onDelete, onBack, onPrint }: ClassFormProps) {
  const [draft, setDraft] = useState(empty);
  const [savedName, setSavedName] = useState<string>();
  const [asks, setAsks] = useState(false);
  const [deleted, setDeleted] = useState<string>();
  const [view, setView] = useState<View>('form');
  /** Giden görünüm, hareket bitene kadar yerindedir. `erasable`: altında silme kartı vardı. */
  const [leaving, setLeaving] = useState<{ view: View; erasable: boolean }>();
  const [screen, form, row, title] = [useRef<HTMLDivElement>(null), useRef<HTMLDivElement>(null), useRef<HTMLDivElement>(null), useRef<HTMLHeadingElement>(null)];
  const was = useRef<DOMRect>(undefined);
  const set = <Key extends keyof ClassDraft>(key: Key) => (value: ClassDraft[Key]) => setDraft((before) => ({ ...before, [key]: value }));

  const go = (next: View) => {
    was.current = (view === 'form' ? form : row).current!.getBoundingClientRect();
    setLeaving({ view, erasable: savedName !== undefined });
    setView(next);
  };
  // Yolun iki ölçüsü: kartın boyu ne kadar değişti, sayfa kaydığı için yeri ne kadar oynadı. Süre ve eğri CSS'te token'dandır.
  useLayoutEffect(() => {
    const before = was.current;
    if (!before) return;
    was.current = undefined;
    const { style } = screen.current!;
    for (const name of ['--on-katilma-shift', '--on-katilma-fold']) style.setProperty(name, '0px');
    const now = (view === 'form' ? form : row).current!.getBoundingClientRect();
    style.setProperty('--on-katilma-shift', `${before.top - now.top}px`);
    style.setProperty('--on-katilma-fold', `${Math.abs(before.height - now.height)}px`);
    // Basılan buton gitti: odak gelen kartın başlığına, geri açılınca formun kendisine geçer.
    const place = view === 'card' ? title.current : form.current?.querySelector('form');
    if (place) {
      place.tabIndex = -1;
      place.style.outline = 'none';
      place.focus({ preventScroll: true });
    }
  }, [view, screen, form, row, title]);

  const save = async () => {
    const errors = await onSave(draft);
    if (errors) return errors;
    setSavedName(draft.name.trim());
    go('card');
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

  const level = levels.find(({ value }) => value === draft.level)?.label;
  const { term } = draft;
  const when = term && (terms.find(({ value }) => value.start === term.start && value.end === term.end)?.label ?? `${formatDay(term.start, 'en', 'short')} to ${formatDay(term.end, 'en', 'short')}`);
  /** `in` gelen, `out` giden. İlk açılışta hareket yoktur. */
  const move = (of: View) => (view !== of ? 'out' : savedName && (leaving || view === 'card') ? 'in' : undefined);

  return (
    <SafeAreaScreen ref={screen} scroll className={leaving ? 'on-katilma on-katilma--moving' : 'on-katilma'}>
      <PageHeader title={savedName ?? 'New class'} description={view === 'card' ? 'The class is ready.' : 'You can change all of this later.'} onBack={onBack} className="on-katilma__head" />
      <span role="status" className="ds-hidden">
        {view === 'card' && `${savedName} is ready.`}
      </span>
      <div className="on-katilma__stage" onAnimationEnd={({ animationName }) => animationName.startsWith('on-katilma-edge') && setLeaving(undefined)}>
        {(view === 'card' || leaving?.view === 'card') && (
          <div className="on-katilma__view on-katilma__view--card" data-move={move('card')} inert={view !== 'card'}>
            <Card ref={row} className="on-katilma__row">
              <div className="on-katilma__row-content">
                <div className="on-katilma__what">
                  <Text strong>{level}</Text>
                  {when && <Text tone="soft">{when}</Text>}
                </div>
                <Button variant="secondary" accessibilityLabel={`Change ${savedName}`} onPress={() => go('form')}>
                  Change
                </Button>
              </div>
            </Card>
            <Card size="lg" className="on-katilma__join">
              <div className="on-katilma__join-content">
                <QRCode size="lg" value={invite.link} label={`Scan to join ${savedName}`} caption={invite.code} />
                <Stack gap="md" align="start">
                  <Stack gap="xs">
                    <Heading ref={title} level={2} size="title">
                      Children join with this card
                    </Heading>
                    <Text>Scan it, or type the code.</Text>
                  </Stack>
                  <Button className="on-katilma__print" onPress={onPrint}>
                    Print a card for each child
                  </Button>
                </Stack>
              </div>
            </Card>
          </div>
        )}
        {(view === 'form' || leaving?.view === 'form') && (
          <div className="on-katilma__view on-katilma__view--form" data-move={move('form')} inert={view !== 'form'}>
            <div className="on-katilma__edge">
              <div className="on-katilma__hold">
                <Card ref={form} size="lg">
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
              </div>
            </div>
            {(view === 'form' ? savedName : leaving?.erasable) && (
              <Card size="lg" className="on-katilma__erase">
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
          </div>
        )}
      </div>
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
