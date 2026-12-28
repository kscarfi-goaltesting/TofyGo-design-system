import { useState, type ReactElement } from 'react';
import { act, fireEvent } from '@testing-library/react-native';
import { render } from '../../test/render.tsx';
import { Banner, Button, Dialog, DropdownMenu, FeedbackBar, ScreenTransition, Select, Sheet, Text, ToastProvider, useToast } from '../index.ts';

/**
 * Ekrandan giden parça dokunuşa kapalıdır. Klavyenin Enter'ı ve ekran okuyucunun basışı ise Android'de `click` olarak yine
 * gelir: arka arkaya iki basış işi iki kez yapmamalı.
 */
const work = jest.fn();
const hidden = { includeHiddenElements: true };
const seen = jest.fn();

function Modal({ form: Form }: { form: typeof Dialog | typeof Sheet }) {
  const [open, setOpen] = useState(true);
  const save = () => {
    work();
    setOpen(false);
  };
  return (
    <Form open={open} onOpenChange={setOpen} title="Class 4B" actions={<Button onPress={save}>Go</Button>}>
      <Text>Twelve children.</Text>
    </Form>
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
function Strip() {
  return <Banner title="New words are ready" action={<Button onPress={work}>Go</Button>} onClose={seen} />;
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
/** Soru ekranının akışı: sonuç çubuğu giden ekranın içindedir, kendisi kapanmaz. */
function Question() {
  const [step, setStep] = useState(0);
  const next = () => {
    work();
    setStep(step + 1);
  };
  return <ScreenTransition screenKey={String(step)}>{step === 0 ? <FeedbackBar kind="correct" actionLabel="Go" onAction={next} /> : <Text>Next question</Text>}</ScreenTransition>;
}
function News() {
  const toast = useToast();
  const both = () => {
    toast.show({ title: 'Class deleted', action: { label: 'Go', onPress: work } });
    toast.show({ title: 'Report saved' });
  };
  return <Button onPress={both}>Delete</Button>;
}

const cases: { name: string; ui: ReactElement; /** Parçayı ekrana getiren buton. */ opens?: string; role?: 'button' | 'menuitem' }[] = [
  { name: 'Dialog', ui: <Modal form={Dialog} /> },
  { name: 'Sheet', ui: <Modal form={Sheet} /> },
  { name: 'DropdownMenu', ui: <DropdownMenu trigger={<Button>Settings</Button>} label="Settings" items={[{ id: 'go', label: 'Go', onPress: work }]} />, opens: 'Settings', role: 'menuitem' },
  { name: 'Select', ui: <Select label="Skill" options={[{ value: 'go', label: 'Go' }]} onChange={work} testID="field" />, opens: 'field' },
  { name: 'FeedbackBar', ui: <Bar /> },
  { name: 'ScreenTransition', ui: <Screens /> },
  { name: 'giden ekrandaki FeedbackBar', ui: <Question /> },
  { name: 'Toast', ui: <ToastProvider><News /></ToastProvider>, opens: 'Delete' },
];

describe('giden parça', () => {
  beforeEach(() => jest.clearAllMocks());

  it.each(cases)('$name: ikinci basış işi yinelemez', async ({ ui, opens, role = 'button' }) => {
    const { findByRole, getByRole, queryByTestId, findByText } = await render(ui, { audience: 'adult' });
    if (opens) await fireEvent(queryByTestId(opens, hidden) ?? getByRole('button', { name: opens }), 'click', { nativeEvent: {} });
    const target = await findByRole(role, { name: 'Go', ...hidden });
    await act(async () => void (await fireEvent(target, 'click', { nativeEvent: {} })));
    await act(async () => void (await fireEvent(target, 'click', { nativeEvent: {} })));
    expect(work).toHaveBeenCalledTimes(1);
    // İkinci basış sıradaki haberi de götürmez.
    if (opens === 'Delete') expect(await findByText('Report saved', hidden)).toBeTruthy();
  });

  it('Banner: kapanırken basılan öbür buton iş görmez', async () => {
    const { getByRole } = await render(<Strip />, { audience: 'adult' });
    const go = getByRole('button', { name: 'Go' });
    await fireEvent(getByRole('button', { name: /close/i }), 'click', { nativeEvent: {} });
    await fireEvent(go, 'click', { nativeEvent: {} });
    expect(work).not.toHaveBeenCalled();
  });
});
