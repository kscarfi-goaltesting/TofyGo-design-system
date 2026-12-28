import { userEvent } from 'vitest/browser';
import { describe, expect, it, vi } from 'vitest';
import { timing } from '@ds/core';
import { expectNoAxeProblems, render } from '../../test/render.tsx';
import { SpellRow } from './SpellRow.tsx';

const letters = [...'tac'].map((letter) => ({ id: letter, letter }));
const texts = (container: Element) => [...container.querySelectorAll('.ds-spell-row__word .ds-letter')].map((slot) => slot.querySelector('.ds-letter__face')?.textContent ?? '').join('|');

describe('SpellRow', () => {
  it('dokunulan harf ilk boş yere oturur, yerdeki harf geri döner', async () => {
    const { container, getByRole } = await render(<SpellRow word="cat" letters={letters} />);
    await expectNoAxeProblems(container);
    await userEvent.click(getByRole('button', { name: 'Letter a' }));
    await userEvent.click(getByRole('button', { name: 'Letter t' }));
    expect(texts(container)).toBe('a|t|');
    await userEvent.click(getByRole('button', { name: 'Take back a, Letter 1 of 3' }));
    expect(texts(container)).toBe('|t|');
    // Odak boşalan yerde kalır, sayfanın başına dönmez.
    await expect.element(getByRole('button', { name: 'Letter 1 of 3, empty' })).toHaveFocus();
    await userEvent.click(getByRole('button', { name: 'Letter c' }));
    expect(texts(container)).toBe('c|t|');
  });

  it('klavyeden yazılır, silme tuşu son harfi geri alır', async () => {
    const onCorrect = vi.fn();
    const { container, play } = await render(<SpellRow word="cat" letters={letters} onCorrect={onCorrect} />);
    await userEvent.tab();
    await userEvent.keyboard('ct{Backspace}xat');
    expect(texts(container)).toBe('c|a|t');
    // Son harf yerine değince önce onun sesi duyulur, sonra kelimeninki.
    await vi.waitFor(() => expect(play.mock.calls.map(([sound]) => sound)).toEqual(['letter', 'letter', 'letter', 'letter', 'correct']));
    expect(onCorrect).toHaveBeenCalledExactlyOnceWith(1);
    // Sonuç çubuğu bu haberle açılır: son harfin sesinden sonra gelir, harf yoldayken değil.
    expect(onCorrect.mock.invocationCallOrder[0]).toBeGreaterThan(play.mock.invocationCallOrder[3]!);
    await vi.waitFor(() => expect(container.querySelector('[role=status]')!.textContent).toBe('Yes! That’s the word.'));
    await vi.waitFor(() => expectNoAxeProblems(container));
  });

  it('henüz değilse doğru harf kalır, öbürleri tepsiye döner, cümle okunur kalır', async () => {
    const onNotYet = vi.fn();
    const { container, getByRole } = await render(<SpellRow word="cat" letters={letters} onNotYet={onNotYet} />);
    await userEvent.tab();
    await userEvent.keyboard('cta');
    await vi.waitFor(() => expect(onNotYet).toHaveBeenCalledExactlyOnceWith(1));
    await expect.element(getByRole('button', { name: 'Letter c, in place' })).toBeVisible();
    await expect.element(getByRole('button', { name: 'Letter t, not yet' })).toBeVisible();
    await vi.waitFor(() => expect(texts(container)).toBe('c||'), { timeout: 3000 });
    expect(container.querySelector('[role=status]')!.textContent).toBe('Not yet. The right letters stay.');
    await userEvent.keyboard('a');
    expect(texts(container)).toBe('c|a|');
    expect(container.querySelector('[role=status]')!.textContent).toBe('a, Letter 2 of 3');
  });

  it('beklemeden yazan çocuk bekletilmez: yanlış harfler hemen döner', async () => {
    const [onCorrect, onNotYet] = [vi.fn(), vi.fn()];
    const { container } = await render(<SpellRow word="cat" letters={letters} onCorrect={onCorrect} onNotYet={onNotYet} />);
    await userEvent.tab();
    await userEvent.keyboard('ctaat');
    expect(texts(container)).toBe('c|a|t');
    // Harf inmeden yenisi konunca da deneme sayılır, bir kez.
    await vi.waitFor(() => expect(onCorrect).toHaveBeenCalledExactlyOnceWith(2));
    expect(onNotYet).toHaveBeenCalledExactlyOnceWith(1);
  });

  it('dinle butonunun adı kelimeyi söylemez', async () => {
    const { container, getByRole } = await render(<SpellRow word="cat" letters={letters} audio="cat.mp3" />);
    await expect.element(getByRole('button', { name: 'Listen', exact: true })).toBeVisible();
    expect(container.innerHTML).not.toMatch(/[>"]cat[<"]/);
  });

  it('süre ileri sayar, okuyucuyu saniyede bir bölmez', async () => {
    const { getByRole } = await render(<SpellRow word="cat" letters={letters} showTime />);
    const time = getByRole('img', { name: 'Time: 0:01' });
    await vi.waitFor(() => expect(time.element()).toBeTruthy(), { timeout: 3000 });
    expect(time.element().closest('[aria-live], [role=status]')).toBeNull();
  });

  it('dar kapta uzun kelime taşmaz; kelime de tepsi de ortasından bölünür', async () => {
    const { container } = await render(
      <div style={{ width: 300 }}>
        <SpellRow word="umbrella" letters={[...'umbrella'].map((letter, index) => ({ id: String(index), letter }))} />
      </div>,
    );
    expect(container.querySelector('.ds-spell-row')!.scrollWidth).toBeLessThanOrEqual(300);
    for (const group of ['word', 'tray']) {
      const rows = [...container.querySelectorAll<HTMLElement>(`.ds-spell-row__${group} .ds-letter`)].map((slot) => slot.getBoundingClientRect().top);
      expect(rows.filter((top) => top === rows[0]).length, group).toBe(4);
    }
  });

  it('harf kalkar, kayar ve yerine oturur; sesi basınca değil, varınca gelir', async () => {
    const { container, getByRole, play } = await render(<SpellRow word="cat" letters={letters} />);
    let pressed = 0;
    let heard = 0;
    container.addEventListener('click', () => (pressed = performance.now()), true);
    play.mockImplementation(() => (heard = performance.now()));
    const slot = container.querySelector<HTMLElement>('.ds-spell-row__word .ds-letter')!;
    // Uzun yol 64 px'te başlar. Tepsinin en yakın harfi bile bundan uzaktadır.
    const near = [...container.querySelectorAll('.ds-spell-row__tray .ds-letter')].map((letter) => letter.getBoundingClientRect().y - slot.getBoundingClientRect().y);
    expect(Math.min(...near)).toBeGreaterThan(64);
    await userEvent.click(getByRole('button', { name: 'Letter c' }));
    const face = slot.querySelector('.ds-letter__face')!;
    const times = face.getAnimations().map((animation) => animation.effect!.getTiming());
    if (slot.dataset['flying']) expect(times.map(({ delay, duration }) => [delay, duration])).toContainEqual([timing.land, 120]);
    await vi.waitFor(() => expect(play.mock.calls).toEqual([['letter']]));
    // Zamanlayıcı erken çalmaz (saatin yuvarlaması dışında), birkaç kare gecikebilir.
    expect(heard - pressed).toBeGreaterThan(timing.land - 2);
    // Oturma da bitince iz silinir: gizlenip gösterilen satırda harf yeniden yola çıkmaz.
    await vi.waitFor(() => expect(slot.dataset['flying']).toBeUndefined());
  });

  it('azaltılmış harekette henüz değilin sesi beklemez: işaret ilk karede durur', async () => {
    const { play } = await render(<SpellRow word="cat" letters={letters} />, { motion: 'reduce' });
    await userEvent.tab();
    await userEvent.keyboard('cta');
    await new Promise((done) => setTimeout(done));
    expect(play.mock.lastCall?.[0]).toBe('not-yet');
  });

  it('azaltılmış harekette harf uçmaz, yerinde belirir', async () => {
    const { container, getByRole } = await render(<SpellRow word="cat" letters={letters} />, { motion: 'reduce' });
    await userEvent.click(getByRole('button', { name: 'Letter c' }));
    const slot = container.querySelector<HTMLElement>('.ds-spell-row__word .ds-letter')!;
    expect(slot.dataset['flying']).not.toBe('move');
    expect(slot.querySelector('.ds-letter__face')!.textContent).toBe('c');
  });
});
