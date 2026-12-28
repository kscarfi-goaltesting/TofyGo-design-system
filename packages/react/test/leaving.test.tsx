import { useState, type ReactElement } from 'react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { Button, CoachMark, Dialog, DropdownMenu, FeedbackBar, ScreenTransition, Select, Sheet, ToastProvider, useToast } from '../src/index.ts';
import { render } from './render.tsx';

/** Ekrandan giden parçada arka arkaya iki basış işi iki kez yapmaz. Aynı tablo React Native'de `internal/leaving.test.tsx` içindedir. */
const work = vi.fn();

function Modal({ form: Form }: { form: typeof Dialog | typeof Sheet }) {
  const [open, setOpen] = useState(false);
  const save = () => {
    work();
    setOpen(false);
  };
  return (
    <>
      <Button onPress={() => setOpen(true)}>Open</Button>
      <Form open={open} onOpenChange={setOpen} title="Class 4B" actions={<Button onPress={save}>Go</Button>}>
        <p>Twelve children.</p>
      </Form>
    </>
  );
}
function Bar() {
  const [kind, setKind] = useState<'correct' | null>('correct');
  const next = () => {
    work();
    setKind(null);
  };
  return <FeedbackBar kind={kind} actionLabel="Go" onAction={next} />;
}
function Screens() {
  const [step, setStep] = useState(0);
  const next = () => {
    work();
    setStep(step + 1);
  };
  return (
    <ScreenTransition screenKey={String(step)}>
      <Button onPress={next}>{step === 0 ? 'Go' : 'Finish'}</Button>
    </ScreenTransition>
  );
}
function Tips() {
  const [step, setStep] = useState(1);
  const next = () => {
    work();
    setStep(step + 1);
  };
  return (
    <CoachMark open={step === 1} onOpenChange={() => setStep(0)} onNext={next} message="Hear the word" step={{ index: 1, count: 3 }}>
      <Button onPress={() => undefined}>Play</Button>
    </CoachMark>
  );
}
/** Soru ekranının akışı: sonuç çubuğu giden ekranın içindedir, kendisi kapanmaz. */
function Question() {
  const [step, setStep] = useState(0);
  const next = () => {
    work();
    setStep(step + 1);
  };
  return <ScreenTransition screenKey={String(step)}>{step === 0 ? <FeedbackBar kind="correct" actionLabel="Go" onAction={next} /> : <p>Next question</p>}</ScreenTransition>;
}
function News() {
  const toast = useToast();
  const both = () => {
    toast.show({ title: 'Class deleted', action: { label: 'Go', onPress: work } });
    toast.show({ title: 'Report saved' });
  };
  return <Button onPress={both}>Open</Button>;
}

const cases: { name: string; ui: ReactElement; /** Parça baştan ekrandadır, onu açan buton yoktur. */ isHere?: boolean; role?: 'button' | 'menuitem' | 'option'; label?: string }[] = [
  { name: 'Dialog', ui: <Modal form={Dialog} /> },
  { name: 'Sheet', ui: <Modal form={Sheet} /> },
  { name: 'DropdownMenu', ui: <DropdownMenu trigger={<Button>Open</Button>} label="Settings" items={[{ id: 'go', label: 'Go', onPress: work }]} />, role: 'menuitem' },
  { name: 'Select', ui: <Select label="Open" options={[{ value: 'go', label: 'Go' }]} onChange={work} />, role: 'option' },
  { name: 'FeedbackBar', ui: <Bar />, isHere: true },
  { name: 'ScreenTransition', ui: <Screens />, isHere: true },
  { name: 'giden ekrandaki FeedbackBar', ui: <Question />, isHere: true },
  { name: 'CoachMark', ui: <Tips />, isHere: true, label: 'Next' },
  { name: 'Toast', ui: <ToastProvider><News /></ToastProvider> },
];

describe('giden parça', () => {
  beforeEach(() => work.mockClear());

  it.each(cases)('$name: ikinci Enter işi yinelemez', async ({ name, ui, isHere, role = 'button', label = 'Go' }) => {
    await render(ui, { audience: 'adult' });
    if (!isHere) await userEvent.click(page.getByRole('button', { name: /^Open/ }));
    const target = page.getByRole(role, { name: label, exact: true });
    await expect.element(target).toBeVisible();
    // Safari basılan butona odak vermez: habere sayfadan gelinir ve kapanınca odağın döneceği yer yoktur.
    if (name === 'Toast') (document.activeElement as HTMLElement).blur();
    (target.element() as HTMLElement).focus();
    await userEvent.keyboard('{Enter}{Enter}');
    expect(work).toHaveBeenCalledTimes(1);
    // İkinci basış sıradaki haberi de götürmez.
    if (name === 'Toast') await expect.element(page.getByText('Report saved').first()).toBeVisible();
  });
});
