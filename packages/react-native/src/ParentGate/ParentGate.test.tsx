import { fireEvent, userEvent, waitFor } from '@testing-library/react-native';
import { AccessibilityInfo, ScrollView, View } from 'react-native';
import { getTokens } from '@ds/tokens/native';
import { render } from '../../test/render.tsx';
import { styleOf } from '../../test/style-of.ts';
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
    while (node && styleOf(node).maxWidth === undefined) node = node.parent;
    const { width, maxWidth } = styleOf(node!);
    expect({ width, maxWidth }).toEqual({ width: '100%', maxWidth: getTokens().dialog.width.sm });
  });

  it('alçak ekranda yanlış cevaptan sonra pencere yeni soruya döner', async () => {
    type Box = { scrollTo: (to: object) => void; measureInWindow: (done: (x: number, y: number, width: number, height: number) => void) => void };
    const scrollTo = jest.spyOn(ScrollView.prototype as unknown as Box, 'scrollTo').mockImplementation(() => {});
    const frame = jest.spyOn(ScrollView.prototype as unknown as Box, 'measureInWindow').mockImplementation((done) => done(0, 100, 400, 200));
    // Kişi tuşlara inmiştir: soru kayan kutunun 80 px üstündedir.
    const parts = jest.spyOn(View.prototype as unknown as Box, 'measureInWindow').mockImplementation((done) => done(0, 20, 400, 60));
    const screen = await render(gate({ createQuestion: questions() }));
    await waitFor(() => expect(screen.getByRole('button', { name: 'Check', ...hidden })).toBeTruthy());
    await fireEvent.scroll(screen.getByText('What is 14 × 6?', hidden).parent!.parent!.parent!.parent!, { nativeEvent: { contentOffset: { x: 0, y: 120 } } });
    scrollTo.mockClear();
    for (const name of ['1', 'Check']) await user.press(screen.getByRole('button', { name, ...hidden }));
    expect(scrollTo).toHaveBeenCalledTimes(1);
    expect((scrollTo.mock.calls[0]![0] as { y: number }).y).toBeLessThan(120);
    for (const spy of [scrollTo, frame, parts]) spy.mockRestore();
  });
});
