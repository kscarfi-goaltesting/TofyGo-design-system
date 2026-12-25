import { act, userEvent } from '@testing-library/react-native';
import { AccessibilityInfo } from 'react-native';
import { timing } from '@ds/core';
import { render } from '../../test/render.tsx';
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
    expect(onCorrect.mock.calls).toEqual([[1]]);
    expect(play).toHaveBeenLastCalledWith('correct');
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
    for (const [motion, wait] of [['auto', timing.answerColor], ['reduce', 0]] as const) {
      const { getByRole, play, unmount } = await render(<SpellRow word="cat" letters={letters} />, { motion });
      for (const letter of 'cta') await user.press(getByRole('button', { name: `Letter ${letter}` }));
      if (wait) expect(play.mock.lastCall?.[0]).not.toBe('not-yet');
      await act(() => jest.advanceTimersByTime(wait));
      expect(play.mock.lastCall?.[0]).toBe('not-yet');
      await unmount();
    }
  });

  it('dinle butonunun adı kelimeyi söylemez', async () => {
    const { getByRole } = await render(<SpellRow word="cat" letters={letters} audio="cat.mp3" />);
    expect(getByRole('button', { name: 'Listen' })).toBeTruthy();
  });
});
