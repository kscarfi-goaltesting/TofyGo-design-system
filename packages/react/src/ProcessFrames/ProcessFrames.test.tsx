import { describe, expect, it, vi } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { canForceColors, withForcedColors } from '../../test/forced.ts';
import { expectNoAxeProblems, render } from '../../test/render.tsx';
import { ProcessFrames, type ProcessFramesProps } from './ProcessFrames.tsx';

const frame = (id: string) => ({ id, source: '', alt: `picture ${id}` });
const answer = ['a', 'b', 'c', 'd'];
const props = (order: string, extra: Partial<ProcessFramesProps> = {}): ProcessFramesProps => ({ label: 'How it grows', frames: [...order].map(frame), answer, ...extra });
const sorted = (container: Element) => [...container.querySelectorAll('li:not([aria-hidden])')].map((item) => /picture (\w)/.exec(item.textContent)![1]).join('');
const drag = async (grip: Element, dx: number, dy: number, end: 'pointerup' | 'pointercancel' | null = 'pointerup') => {
  const box = grip.getBoundingClientRect();
  const at = (type: string, x: number, y: number) => new PointerEvent(type, { bubbles: true, button: 0, clientX: box.left + 10 + x, clientY: box.top + 10 + y });
  grip.dispatchEvent(at('pointerdown', 0, 0));
  for (const part of [0.1, 0.5, 1, 1]) {
    window.dispatchEvent(at('pointermove', dx * part, dy * part));
    await new Promise(requestAnimationFrame);
  }
  if (end) window.dispatchEvent(at(end, dx, dy));
  await new Promise(requestAnimationFrame);
};

describe('ProcessFrames', () => {
  it('okunan süreçte adımlar sıralı bir listedir ve numarası görünür', async () => {
    const { getByRole, getByText, container } = await render(<ProcessFrames label="How it grows" frames={[{ ...frame('a'), caption: 'It rains.' }, { ...frame('b'), caption: 'It grows.' }]} />);
    await expect.element(getByRole('list', { name: 'How it grows' })).toBeVisible();
    await expect.element(getByText('2', { exact: true })).toBeVisible();
    expect(container.querySelector('li')!.textContent).toContain('Step 1. ');
    expect(container.querySelector('button')).toBeNull();
    await expectNoAxeProblems(container);
  });

  it('yanlış sıra denetlenince tek nota ister; ekranla birlikte gelen sonuç sessizdir', async () => {
    const { play, update } = await render(<ProcessFrames {...props('dabc', { checked: true })} />);
    expect(play).not.toHaveBeenCalled();
    await update(<ProcessFrames {...props('dabc', { checked: false })} />);
    await userEvent.click(page.getByRole('button', { name: 'Move later: picture d' }));
    play.mockClear();
    await update(<ProcessFrames {...props('dabc', { checked: true })} />);
    expect(play.mock.calls.map(([moment]) => moment)).toEqual(['not-yet']);
  });

  it('sıralamada numara görünmez, kare butonla taşınır ve yeni yeri duyurulur', async () => {
    const onOrder = vi.fn();
    const { getByRole, container } = await render(<ProcessFrames {...props('bacd', { onOrder })} />);
    expect(container.querySelector('.ds-process-frames__number')).toBeNull();
    await expectNoAxeProblems(container);
    await userEvent.click(getByRole('button', { name: 'Move later: picture b' }));
    expect(sorted(container)).toBe('abcd');
    expect(onOrder.mock.calls).toEqual([[answer]]);
    await expect.element(getByRole('status')).toHaveTextContent('Place 2 of 4: picture b');
  });

  it('taşınan kare ötekilerin üstünden kalkık geçer, varınca iner; azaltılmış harekette yol yoktur', async () => {
    const later = (container: Element) => container.querySelector<HTMLElement>('[aria-label="Move later: picture b"]')!;
    const { container } = await render(<ProcessFrames {...props('bacd')} />);
    const item = () => container.querySelectorAll('li')[1]!;
    // Basış burada verilir: tıklamanın dönmesini beklerken kare yerine varmış olabilir.
    later(container).click();
    await vi.waitFor(() => expect(item().dataset['up']).toBe('true'));
    expect(getComputedStyle(item()).zIndex).toBe(getComputedStyle(container.firstElementChild!).getPropertyValue('--ds-layer-raised').trim());
    expect(container.querySelectorAll('[data-up]')).toHaveLength(1);
    await vi.waitFor(() => expect(container.querySelector('[data-up]')).toBeNull());
    await vi.waitFor(() => expect(getComputedStyle(item().querySelector('.ds-process-frames__card')!).scale).toBe('none'));

    const still = await render(<ProcessFrames {...props('bacd')} />, { motion: 'reduce' });
    later(still.container).click();
    await vi.waitFor(() => expect(sorted(still.container)).toBe('abcd'));
    expect(still.container.querySelector('[data-up]')).toBeNull();
  });

  it('klavyeyle taşınca odak aynı butonda kalır, uçta buton iş yapmaz', async () => {
    const onOrder = vi.fn();
    const { getByRole, container } = await render(<ProcessFrames {...props('abcd', { onOrder })} />);
    const later = getByRole('button', { name: 'Move later: picture a' });
    (later.element() as HTMLElement).focus();
    await userEvent.keyboard('{Enter}');
    await expect.element(later).toHaveFocus();
    await userEvent.keyboard('{Enter} ');
    await expect.element(later).toHaveFocus();
    expect(sorted(container)).toBe('bcda');
    await expect.element(later).toHaveAttribute('aria-disabled', 'true');
    await userEvent.keyboard('{Enter}');
    expect(onOrder).toHaveBeenCalledTimes(3);
  });

  it('denetlenince yerinde olan kare kilitlenir, öbürü onun üstünden atlar', async () => {
    const onOrder = vi.fn();
    const screen = await render(<ProcessFrames {...props('cbad', { onOrder })} />);
    await screen.update(<ProcessFrames {...props('cbad', { onOrder, checked: true })} />);
    const status = () => [...screen.container.querySelectorAll('.ds-process-frames__card')].map((card) => card.getAttribute('data-status'));
    expect(status()).toEqual(['not-yet', 'correct', 'not-yet', 'correct']);
    expect(screen.container.querySelectorAll('button')).toHaveLength(4);
    await expectNoAxeProblems(screen.container);
    await userEvent.click(screen.getByRole('button', { name: 'Move later: picture c' }));
    expect(onOrder).toHaveBeenCalledWith(answer);
    expect(status()).toEqual([null, 'correct', null, 'correct']);
    // Uygulama denetimi kapatıp yeniden ister.
    await screen.update(<ProcessFrames {...props('cbad', { onOrder, checked: false })} />);
    await screen.update(<ProcessFrames {...props('cbad', { onOrder, checked: true })} />);
    expect(status()).toEqual(['correct', 'correct', 'correct', 'correct']);
    expect(screen.container.querySelector('[data-done]')).not.toBeNull();
    expect(screen.container.querySelector('button')).toBeNull();
  });

  it('görselden sürüklenir, bir kez haber verir', async () => {
    const onOrder = vi.fn();
    const { container } = await render(
      <div style={{ width: 340 }}>
        <ProcessFrames {...props('bacd', { onOrder })} />
      </div>,
    );
    const [first, second] = [...container.querySelectorAll('li')];
    const step = second!.offsetTop - first!.offsetTop;
    await drag(container.querySelector('.ds-process-frames__grip')!, 0, step * 2);
    expect(sorted(container)).toBe('acbd');
    expect(onOrder.mock.calls).toEqual([[['a', 'c', 'b', 'd']]]);
    expect(container.querySelector('[data-held], .ds-process-frames__slot')).toBeNull();
  });

  it('vazgeçilen sürükleme eski sıraya döner', async () => {
    const onOrder = vi.fn();
    const { container } = await render(<ProcessFrames {...props('bacd', { onOrder })} />);
    const [first, second] = [...container.querySelectorAll('li')];
    await drag(container.querySelector('.ds-process-frames__grip')!, second!.offsetLeft - first!.offsetLeft, second!.offsetTop - first!.offsetTop, null);
    expect(sorted(container)).toBe('abcd');
    await userEvent.keyboard('{Escape}');
    expect(sorted(container)).toBe('bacd');
    expect(onOrder).not.toHaveBeenCalled();
  });

  it('dar kapta alt alta, geniş kapta yan yana dizilir', async () => {
    const at = (width: number) => (
      <div style={{ width }}>
        <ProcessFrames {...props('abcd')} />
      </div>
    );
    const { container, update } = await render(at(340));
    const tops = () => new Set([...container.querySelectorAll('li')].map((item) => item.offsetTop)).size;
    expect(tops()).toBe(4);
    await update(at(680));
    expect(tops()).toBe(1);
  });

  it('dar telefonda cümle görselin yanında durur, uzun kelime sığmazsa bölünmez, altına iner', async () => {
    const frames = ['The rock stopped the water.', 'Underground water rises.'].map((caption, index) => ({ ...frame(answer[index]!), caption }));
    const { container } = await render(
      <div style={{ width: 272 }}>
        <ProcessFrames label="How it grows" frames={frames} answer={['a', 'b']} />
      </div>,
    );
    const beside = [...container.querySelectorAll('.ds-process-frames__grip')].map((grip) => {
      const [picture, text] = [...grip.children].map((part) => part.getBoundingClientRect());
      return text!.left >= picture!.right;
    });
    expect(beside).toEqual([true, false]);
  });

  it('denetimin sonucu tek cümleyle duyurulur, taşınan kare yeni yerini söyler', async () => {
    const screen = await render(<ProcessFrames {...props('bacd')} />);
    const said = () => screen.getByRole('status').element().textContent;
    expect(said()).toBe('');
    await screen.update(<ProcessFrames {...props('bacd', { checked: true })} />);
    expect(said()).toBe('2 of 4 in place. Not yet.');
    await screen.update(<ProcessFrames {...props('bacd', { checked: false })} />);
    await userEvent.click(screen.getByRole('button', { name: 'Move later: picture b' }));
    expect(said()).toBe('Place 2 of 4: picture b');
    expect(screen.container.querySelector('[role=status] [lang=en]')!.textContent).toBe('picture b');
    await screen.update(<ProcessFrames {...props('bacd', { checked: true })} />);
    expect(said()).toBe('Yes! All in place.');
  });

  it('işaret kartın sağ üst köşesindedir, taşıma butonuna ve yazıya değmez', async () => {
    for (const [width, text] of [[326, ''], [288, '200%'], [640, '']] as const) {
      document.documentElement.style.fontSize = text;
      const frames = [...'bacd'].map((id) => ({ ...frame(id), caption: 'The rock stopped the water.' }));
      const { container, unmount } = await render(
        <div style={{ width }}>
          <ProcessFrames label="How it grows" frames={frames} answer={answer} checked />
        </div>,
      );
      await vi.waitFor(() => {
        const cards = [...container.querySelectorAll('.ds-process-frames__card')];
        expect(cards.map((card) => card.querySelectorAll('.ds-face-badge__pill').length)).toEqual([1, 1, 1, 1]);
        for (const card of cards) {
          const [box, mark] = [card.getBoundingClientRect(), card.querySelector('.ds-face-badge__pill')!.getBoundingClientRect()];
          expect(Math.abs(mark.right - box.right)).toBeLessThan(8);
          expect(mark.left).toBeGreaterThanOrEqual(box.left);
          expect(mark.top).toBeLessThan(box.top);
          for (const other of card.querySelectorAll('button, .ds-process-frames__text')) {
            const near = other.getBoundingClientRect();
            expect(near.top >= mark.bottom || near.right <= mark.left, `${width} ${text}`).toBe(true);
          }
        }
      });
      await unmount();
    }
    document.documentElement.style.fontSize = '';
  });

  it('yazı iki katına çıkınca okunan süreç tek sütuna iner, hiçbir kelime taşmaz', async () => {
    const frames = [...'abcd'].map((id) => ({ ...frame(id), caption: 'Photosynthesis happens here.' }));
    const { container } = await render(
      <div style={{ width: 326 }}>
        <ProcessFrames label="How it grows" frames={frames} />
      </div>,
    );
    const columns = () => new Set([...container.querySelectorAll('li')].map((item) => Math.round(item.getBoundingClientRect().left))).size;
    expect(columns()).toBe(2);
    document.documentElement.style.fontSize = '200%';
    await vi.waitFor(() => expect(columns()).toBe(1));
    document.documentElement.style.fontSize = '';
  });

  it.skipIf(!canForceColors)('zorunlu renklerde durum çizgisi kartın kenarına oturur, iç içe iki çerçeve olmaz', async () => {
    const { container } = await render(<ProcessFrames {...props('bacd', { checked: true })} />);
    await withForcedColors(async () => {
      for (const card of container.querySelectorAll('.ds-process-frames__card')) {
        const [box, line] = [card, card.querySelector('.ds-state')!].map((element) => element.getBoundingClientRect());
        expect([line!.left, line!.top, line!.width, line!.height]).toEqual([box!.left, box!.top, box!.width, box!.height]);
      }
    });
  });
});
