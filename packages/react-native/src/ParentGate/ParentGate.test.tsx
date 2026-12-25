import { userEvent, waitFor } from '@testing-library/react-native';
import { AccessibilityInfo, StyleSheet } from 'react-native';
import { getTokens } from '@ds/tokens/native';
import { render } from '../../test/render.tsx';
import { ParentGate, type ParentGateProps } from './ParentGate.tsx';

const user = userEvent.setup();
const hidden = { includeHiddenElements: true };
const questions = () => {
  const list = [{ a: 14, b: 6 }, { a: 15, b: 4 }];
  let next = 0;
  return () => list[next++ % list.length]!;
};
const createQuestion = questions();
const gate = (props: Partial<ParentGateProps>) => <ParentGate open onOpenChange={() => {}} onPass={() => {}} createQuestion={createQuestion} {...props} />;

describe('ParentGate', () => {
  it('tutmayan cevapta yeni soru gelir ve söylenir; doğru cevapta geçer ve kapanır', async () => {
    const say = jest.spyOn(AccessibilityInfo, 'announceForAccessibilityWithOptions').mockImplementation(() => {});
    const onPass = jest.fn();
    const onOpenChange = jest.fn();
    const props = { onPass, onOpenChange, createQuestion: questions() };
    const screen = await render(gate(props));
    const press = async (...keys: string[]) => {
      for (const name of keys) await user.press(screen.getByRole('button', { name, ...hidden }));
    };
    await waitFor(() => expect(screen.getByRole('heading', { name: 'Ask a grown-up', ...hidden })).toBeTruthy());
    expect(screen.getByText('What is 14 × 6?', hidden)).toBeTruthy();
    await press('1', '1', 'Check');
    expect(onPass).not.toHaveBeenCalled();
    expect(screen.getByText('Not yet. Here is a new question.', hidden)).toBeTruthy();
    expect(say).toHaveBeenLastCalledWith('Not yet. Here is a new question. What is 15\u00a0×\u00a04?', { queue: true });
    await press('6', '0', 'Check');
    expect(onPass).toHaveBeenCalledTimes(1);
    expect(onOpenChange).toHaveBeenCalledWith(false);
    say.mockRestore();
  });

  it('kapatma butonu geri götürür, kapı geçilmiş sayılmaz', async () => {
    const onPass = jest.fn();
    const onOpenChange = jest.fn();
    const screen = await render(gate({ onPass, onOpenChange, description: 'Settings are for grown-ups.' }));
    await waitFor(() => expect(screen.getByText('Settings are for grown-ups.', hidden)).toBeTruthy());
    await user.press(screen.getByRole('button', { name: 'Close', ...hidden }));
    expect(onOpenChange).toHaveBeenCalledWith(false);
    expect(onPass).not.toHaveBeenCalled();
  });

  it('tuşlar pencereyi doldurur: tuş takımının kendi dar eni burada geçmez', async () => {
    const screen = await render(gate({}));
    const field = await waitFor(() => screen.getByLabelText('Answer', hidden));
    let node = field.parent;
    while (node && StyleSheet.flatten(node.props.style as never as { maxWidth?: number })?.maxWidth === undefined) node = node.parent;
    const { width, maxWidth } = StyleSheet.flatten(node!.props.style as never as { width: string; maxWidth: number });
    expect({ width, maxWidth }).toEqual({ width: '100%', maxWidth: getTokens().dialog.width.sm });
  });
});
