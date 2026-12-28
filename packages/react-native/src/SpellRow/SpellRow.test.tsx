import { act, fireEvent, userEvent } from '@testing-library/react-native';
import { AccessibilityInfo } from 'react-native';
import { timing } from '@ds/core';
import { getTokens } from '@ds/tokens/native';
import { render } from '../../test/render.tsx';
import { styleOf } from '../../test/style-of.ts';
import { SpellRow } from './SpellRow.tsx';

const letters = [...'tac'].map((letter) => ({ id: letter, letter }));

describe('SpellRow', () => {
  let user: ReturnType<typeof userEvent.setup>;
  let say: jest.SpyInstance;
  beforeEach(() => {
    jest.useFakeTimers();
    user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime });
    say = jest.spyOn(AccessibilityInfo, 'announceForAccessibilityWithOptions').mockImplementation(() => {});
  });
  afterEach(() => {
    jest.useRealTimers();
    say.mockRestore();
  });

  it('dokunulan harf ilk boş yere oturur, yerdeki harf geri döner', async () => {
    const { getByRole } = await render(<SpellRow word="cat" letters={letters} />);
    await user.press(getByRole('button', { name: 'Letter a' }));
    expect(getByRole('button', { name: 'Letter a, in the word' })).toBeTruthy();
    expect(say).toHaveBeenLastCalledWith('a, Letter 1 of 3', expect.anything());
    await user.press(getByRole('button', { name: 'Take back a, Letter 1 of 3' }));
    expect(getByRole('button', { name: 'Letter 1 of 3, empty' })).toBeTruthy();
    expect(getByRole('button', { name: 'Letter a' })).toBeTruthy();
  });

  it('kelime tamamlanınca söyler ve bir kez haber verir', async () => {
    const onCorrect = jest.fn();
    const { getByRole, getByText, play } = await render(<SpellRow word="cat" letters={letters} onCorrect={onCorrect} />);
    for (const letter of 'cat') await user.press(getByRole('button', { name: `Letter ${letter}` }));
    expect(getByText('Yes! That’s the word.')).toBeTruthy();
    // Sonuç çubuğu bu haberle açılır: harf yoldayken gelmez.
    expect(onCorrect).not.toHaveBeenCalled();
    // Önce son harfin sesi duyulur, sonra kelimeninki.
    await act(() => jest.advanceTimersByTime(timing.land));
    expect(onCorrect.mock.calls).toEqual([[1]]);
    expect(play.mock.calls.map(([moment]) => moment)).toEqual(['letter', 'letter', 'letter', 'correct']);
  });

  it('henüz değilse doğru harf kalır, öbürleri tepsiye döner', async () => {
    const { getByRole, getByText } = await render(<SpellRow word="cat" letters={letters} />);
    for (const letter of 'cta') await user.press(getByRole('button', { name: `Letter ${letter}` }));
    expect(getByRole('button', { name: 'Letter t, not yet' })).toBeTruthy();
    await act(() => jest.advanceTimersByTime(1500));
    expect(getByRole('button', { name: 'Letter c, in place' })).toBeTruthy();
    expect(getByRole('button', { name: 'Letter t' })).toBeTruthy();
    expect(getByText('Not yet. The right letters stay.')).toBeTruthy();
  });

  it('henüz değilin sesi işaretle gelir: azaltılmış harekette ikisi de beklemez', async () => {
    for (const [motion, wait] of [['auto', timing.land + timing.answerColor], ['reduce', 0]] as const) {
      const { getByRole, play, unmount } = await render(<SpellRow word="cat" letters={letters} />, { motion });
      for (const letter of 'cta') await user.press(getByRole('button', { name: `Letter ${letter}` }));
      if (wait) expect(play.mock.lastCall?.[0]).not.toBe('not-yet');
      await act(() => jest.advanceTimersByTime(wait));
      expect(play.mock.lastCall?.[0]).toBe('not-yet');
      await unmount();
    }
  });

  it('tepsi ortasından bölünür; harf durduğu satırdan kalkar', async () => {
    const { container, getByRole } = await render(<SpellRow word="lamp" letters={[...'mpal'].map((letter) => ({ id: letter, letter }))} />);
    const [word, tray] = container.queryAll((node) => node.props['role'] === 'group');
    const halves = tray!.children.filter((node) => typeof node !== 'string');
    expect(halves.map((half) => half.children.length)).toEqual([2, 2]);
    // Bütün kutular kabının başında durur, yalnız ikinci yarı 64 px aşağıdadır.
    const place = async (node: (typeof halves)[number], y = 0): Promise<void> => {
      if (node.props['onLayout']) await fireEvent(node, 'layout', { nativeEvent: { layout: { x: 0, y, width: 0, height: 0 } } });
      for (const child of node.children) if (typeof child !== 'string') await place(child);
    };
    await place(word!);
    await place(tray!);
    await place(halves[1]!, 64);
    await user.press(getByRole('button', { name: 'Letter a' }));
    type Fly = { animationName?: [{ from?: { transform: object[] } }] };
    const [flying] = word!.queryAll((node) => Boolean((styleOf(node) as Fly).animationName?.[0].from?.transform));
    expect((styleOf(flying!) as Fly).animationName![0].from!.transform).toContainEqual({ translateY: 64 });
  });

  it('harf kalkar, kayar ve yerine oturur; sesi basınca değil, varınca gelir', async () => {
    const { container, getByRole, play } = await render(<SpellRow word="cat" letters={letters} />);
    for (const node of container.queryAll((held) => Boolean(held.props['onLayout']))) await fireEvent(node, 'layout', { nativeEvent: { layout: { x: 0, y: 0, width: 64, height: 80 } } });
    await user.press(getByRole('button', { name: 'Letter c' }));
    expect(play).not.toHaveBeenCalled();
    const { motion, scale } = getTokens();
    type Moves = { animationName?: [Record<string, { transform: { scale?: number }[] }>]; animationDuration?: number[] };
    const moves = container.queryAll((node) => Boolean((styleOf(node) as Moves).animationName?.[0])).map((node) => styleOf(node) as Moves);
    const way = motion.slide.duration;
    expect(moves.map((move) => move.animationDuration)).toEqual([[way], [way + motion.land.duration]]);
    // Yolun yarısında sayfanın basılma payı kadar büyüktür, varana kadar öyle kalır.
    const up = Object.values(moves[1]!.animationName![0]).filter(({ transform }) => transform[0]!.scale === 1 / scale.page);
    expect(up).toHaveLength(2);
    await act(() => jest.advanceTimersByTime(timing.land));
    expect(play.mock.calls.map(([moment]) => moment)).toEqual(['letter']);
  });

  it('dinle butonunun adı kelimeyi söylemez', async () => {
    const { getByRole } = await render(<SpellRow word="cat" letters={letters} audio="cat.mp3" />);
    expect(getByRole('button', { name: 'Listen' })).toBeTruthy();
  });
});
