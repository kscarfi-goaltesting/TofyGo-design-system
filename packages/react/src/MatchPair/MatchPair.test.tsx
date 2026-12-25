import type { MatchPairItem } from '@ds/core';
import { userEvent } from 'vitest/browser';
import { describe, expect, it, vi } from 'vitest';
import { expectNoAxeProblems, render } from '../../test/render.tsx';
import { MatchPair } from './MatchPair.tsx';

const words = ['key', 'tea', 'hat'] as const;
const left: MatchPairItem[] = words.map((word) => ({ id: `${word}-1`, pairId: word, text: word, word }));
const right: MatchPairItem[] = ['tea', 'hat', 'key'].map((word) => ({ id: `${word}-2`, pairId: word, text: word }));
const said = (container: Element) => container.querySelector('[role=status]')!.textContent;

describe('MatchPair', () => {
  it('dokun ve dokun: eşleşen çift yeşil kalır, sesi ve cümlesi bir kez gelir', async () => {
    const onMatch = vi.fn();
    const { container, getByRole, play } = await render(<MatchPair label="Match the words" left={left} right={right} onMatch={onMatch} />);
    await expectNoAxeProblems(container);
    const [l, r] = [getByRole('group', { name: 'Left side' }), getByRole('group', { name: 'Right side' })];
    await userEvent.click(l.getByRole('button', { name: 'key' }));
    expect(said(container)).toBe('Picked: key. Now pick its pair.');
    await userEvent.click(r.getByRole('button', { name: 'key' }));
    expect(onMatch).toHaveBeenCalledExactlyOnceWith('key');
    expect(play.mock.calls.map(([sound]) => sound)).toEqual(['select', 'match']);
    expect(said(container)).toBe('key: pair found.');
    for (const side of [l, r]) await expect.element(side.getByRole('button', { name: 'key Yes', exact: true })).toHaveAttribute('aria-disabled', 'true');
    expect(container.querySelectorAll('.ds-face-badge').length).toBe(2);
    await vi.waitFor(() => expectNoAxeProblems(container));
  });

  it('önce dokunulan basar, eşi 40 ms sonra: sesin ikinci tıkında', async () => {
    const { container, getByRole } = await render(<MatchPair label="Match the words" left={left} right={right} />);
    await userEvent.click(getByRole('group', { name: 'Right side' }).getByRole('button', { name: 'tea' }));
    await userEvent.click(getByRole('group', { name: 'Left side' }).getByRole('button', { name: 'tea' }));
    const [first, second] = ['Right side', 'Left side'].map((side) => container.querySelector(`[aria-label="${side}"] [data-status=correct]`)!);
    expect(getComputedStyle(first!).animationDelay).toBe('0s');
    expect(getComputedStyle(second!).animationDelay).toBe('0.04s');
  });

  it('eşleşmeyen ikili sessizce kapanır, cümlesi okunur kalır', async () => {
    const { container, getByRole, play } = await render(<MatchPair label="Match the words" left={left} right={right} />);
    await userEvent.click(getByRole('group', { name: 'Left side' }).getByRole('button', { name: 'key' }));
    await userEvent.click(getByRole('group', { name: 'Right side' }).getByRole('button', { name: 'tea' }));
    expect(container.querySelectorAll('[data-status=not-yet].ds-match-pair__piece').length).toBe(2);
    expect(play.mock.calls).toEqual([['select']]);
    await vi.waitFor(() => expect(container.querySelectorAll('[data-status=not-yet].ds-match-pair__piece').length).toBe(0), { timeout: 3000 });
    expect(said(container)).toBe('Not a pair yet.');
  });

  it('yalnızca klavyeyle biter', async () => {
    const onDone = vi.fn();
    const { container } = await render(<MatchPair label="Match the words" left={left} right={right} onDone={onDone} />);
    await userEvent.tab();
    await userEvent.keyboard('{Enter}');
    await userEvent.tab();
    await userEvent.keyboard('{ArrowDown}{ArrowDown}{Enter}'); // key
    await userEvent.tab({ shift: true });
    await userEvent.keyboard('{Enter}');
    await userEvent.tab();
    await userEvent.keyboard('{Home}{Enter}'); // tea
    await userEvent.tab({ shift: true });
    await userEvent.keyboard('{Enter}');
    await userEvent.tab();
    await userEvent.keyboard('{Enter}'); // hat
    expect(onDone).toHaveBeenCalledExactlyOnceWith(3);
    expect(said(container)).toBe('You found all the pairs.');
  });

  it('dar kapta iki sütun hizada kalır ve taşmaz', async () => {
    const long: MatchPairItem[] = right.map((item) => ({ ...item, text: 'It keeps you dry in the rain.' }));
    const { container } = await render(
      <div style={{ width: 280 }}>
        <MatchPair label="Match the words" left={left} right={long} />
      </div>,
    );
    expect(container.querySelector('.ds-match-pair')!.scrollWidth).toBeLessThanOrEqual(280);
    const tops = (side: string) => [...container.querySelectorAll(`[aria-label="${side}"] button`)].map((node) => Math.round(node.getBoundingClientRect().top));
    expect(tops('Left side')).toEqual(tops('Right side'));
  });

  it('kelimeler İngilizce, cümle ve klavye ipucu arayüzün dilinde okunur', async () => {
    const { container, getByRole } = await render(<MatchPair label="Match the words" left={left} right={right} />, { locale: 'tr' });
    const piece = getByRole('button', { name: 'key' }).first();
    await expect.element(piece).toHaveAttribute('lang', 'en');
    const column = piece.element().closest('[role=group]')!;
    const hint = document.getElementById(column.getAttribute('aria-describedby')!)!;
    expect(hint.lang).toMatch(/^tr/);
    expect(getComputedStyle(hint).display).toBe('none');
    await userEvent.tab();
    expect(getComputedStyle(hint).display).not.toBe('none');
    await vi.waitFor(() => expectNoAxeProblems(container));
    await userEvent.keyboard('{Enter}');
    // Cümle gelince ipucu yerini ona bırakır.
    expect(getComputedStyle(hint).display).toBe('none');
    expect(container.querySelector('[role=status] [lang=en]')!.textContent).toBe('key');
  });
});
