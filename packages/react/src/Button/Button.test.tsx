import { userEvent } from 'vitest/browser';
import { ControlGroupContext, controlSizes, FormContext, resetWarnings, type FormScope } from '@ds/core';
import { ListenIcon, TrashIcon } from '@ds/icons';
import { describe, expect, it, vi } from 'vitest';
import { expectNoAxeProblems, render, touchSize } from '../../test/render.tsx';
import { Button } from './Button.tsx';

const heights = { xs: 32, sm: 40, md: 48, lg: 56, xl: 64 };

describe('Button', () => {
  it('dokunuş, Boşluk ve Enter aynı işi yapar, sesi ve titreşimi ister', async () => {
    const onPress = vi.fn();
    const { getByRole, play } = await render(<Button onPress={onPress}>Continue</Button>);
    await getByRole('button', { name: 'Continue' }).click();
    await userEvent.keyboard(' ');
    await userEvent.keyboard('{Enter}');
    expect(onPress).toHaveBeenCalledTimes(3);
    expect(play.mock.calls).toEqual([['press'], ['press'], ['press']]);
  });

  it('ikincil buton hafif ses ister', async () => {
    const { getByRole, play } = await render(<Button variant="secondary">Listen</Button>);
    await getByRole('button').click();
    expect(play).toHaveBeenCalledExactlyOnceWith('tap');
  });

  it('kapalıyken okunur ve odaklanır ama basılmaz', async () => {
    const onPress = vi.fn();
    const { getByRole } = await render(<Button disabled onPress={onPress}>Continue</Button>);
    const button = getByRole('button', { name: 'Continue' });
    await expect.element(button).toHaveAttribute('aria-disabled', 'true');
    await userEvent.tab();
    await expect.element(button).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    await button.click({ force: true });
    expect(onPress).not.toHaveBeenCalled();
  });

  it('kapalı gönder butonu formu göndermez', async () => {
    const onSubmit = vi.fn((event: Event) => event.preventDefault());
    const { container, getByRole } = await render(
      <form>
        <Button submit disabled>
          Send
        </Button>
      </form>,
    );
    container.querySelector('form')!.addEventListener('submit', onSubmit);
    await getByRole('button').click({ force: true });
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it('form kaydederken yalnız gönder butonu bekler', async () => {
    const scope = { errors: {}, saving: true, submit: () => {}, register: () => () => {}, report: () => () => {}, focus: () => false, changed: () => {} } satisfies FormScope;
    const { getByRole } = await render(
      <FormContext value={scope}>
        <Button submit>Save</Button>
        <Button variant="quiet">Cancel</Button>
      </FormContext>,
    );
    await expect.element(getByRole('button', { name: 'Save' })).toHaveAttribute('aria-disabled', 'true');
    await expect.element(getByRole('button', { name: 'Save' })).toHaveAttribute('data-loading');
    await expect.element(getByRole('button', { name: 'Cancel' })).not.toHaveAttribute('aria-disabled');
  });

  it('grubun boyu butonun kendi boyunun önüne geçer', async () => {
    const { getByRole } = await render(
      <ControlGroupContext value={{ shape: 'rounded', size: 'sm' }}>
        <Button size="xl">Save</Button>
      </ControlGroupContext>,
    );
    expect(getByRole('button').element().getBoundingClientRect().height).toBe(heights.sm);
  });

  it('iş sürerken basılmaz, durumunu söyler', async () => {
    const onPress = vi.fn();
    const { getByRole } = await render(<Button loading loadingLabel="Saving…" onPress={onPress}>Save</Button>);
    await expect.element(getByRole('status')).toHaveTextContent('Saving…');
    await getByRole('button').click({ force: true });
    expect(onPress).not.toHaveBeenCalled();
  });

  it('iş başlayınca ve bitince iki söz üst üste okunmaz: giden beklemez, gelen belirir', async () => {
    const button = (loading: boolean) => <Button loading={loading} loadingLabel="Saving…">Save</Button>;
    const { container, update } = await render(button(false));
    const opacity = (part: string) => Number(getComputedStyle(container.querySelector(`.ds-button__${part}`)!).opacity);
    expect([opacity('content'), opacity('loading')]).toEqual([1, 0]);
    await update(button(true));
    expect(opacity('content')).toBe(0);
    await expect.poll(() => opacity('loading')).toBe(1);
    await update(button(false));
    expect(opacity('loading')).toBe(0);
    await expect.poll(() => opacity('content')).toBe(1);
  });

  it('sürerken amblem butonun ortasında durur, yazı satırına oturmaz', async () => {
    const { container, getByRole } = await render(<Button loading loadingLabel="Saving…">Save</Button>);
    const middle = (element: Element) => {
      const { top, height } = element.getBoundingClientRect();
      return top + height / 2;
    };
    expect(middle(container.querySelector('.ds-spinner')!)).toBeCloseTo(middle(getByRole('button').element()), 0);
  });

  it('beş boy tam yükseklikte, dokunma alanı en az 48 px', async () => {
    const { getByTestId } = await render(controlSizes.map((size) => <Button key={size} size={size} testID={size} icon={ListenIcon}>Go</Button>));
    for (const size of controlSizes) {
      const element = getByTestId(size).element();
      expect(element.getBoundingClientRect().height).toBe(heights[size]);
      expect(touchSize(element).height).toBeGreaterThanOrEqual(48);
    }
  });

  it.each(['ltr', 'rtl'] as const)('küçük butonun dokunma alanı butonun çevresindedir, yanına kaymaz (%s)', async (dir) => {
    const { getByRole } = await render(
      <div dir={dir} style={{ padding: 96 }}>
        <Button size="xs">Go</Button>
      </div>,
    );
    const button = getByRole('button').element();
    const { left, right, top, bottom } = button.getBoundingClientRect();
    const [x, y] = [(left + right) / 2, (top + bottom) / 2];
    const hits = (across: number, down: number) => button.contains(document.elementFromPoint(across, down));
    // Görünen kutu 32, dokunma alanı 48 pikseldir: üstte ve altta sekizer piksel daha basılır.
    expect([hits(x, top - 7), hits(x, bottom + 7)]).toEqual([true, true]);
    expect([hits(left - 16, y), hits(right + 16, y)]).toEqual([false, false]);
  });

  it('yanında ikon varken bölünen yazı ikonun yanından başlar, araları açılmaz', async () => {
    const { getByTestId } = await render(
      <div style={{ inlineSize: 240 }}>
        <Button testID="ikonlu" variant="secondary" icon={ListenIcon}>
          Listen to the word one more time
        </Button>
        <Button testID="ikonsuz" variant="secondary">
          Listen to the word one more time
        </Button>
      </div>,
    );
    await document.fonts.ready;
    /** Yazının satırları, kutunun değil. */
    const lines = (name: string) => {
      const words = document.createRange();
      words.selectNodeContents(getByTestId(name).element().querySelector('.ds-button__label')!);
      return [...words.getClientRects()];
    };
    const button = getByTestId('ikonlu').element();
    const { right } = button.querySelector('.ds-icon')!.getBoundingClientRect();
    const gap = Number.parseFloat(getComputedStyle(button.querySelector('.ds-button__content')!).columnGap);
    expect(lines('ikonlu').length).toBeGreaterThan(1);
    for (const line of lines('ikonlu')) expect(line.left).toBeCloseTo(right + gap, 0);
    // İkonsuz yazı ortadadır: satırların ortası butonun ortasıdır.
    const alone = getByTestId('ikonsuz').element().getBoundingClientRect();
    expect(lines('ikonsuz').length).toBeGreaterThan(1);
    for (const line of lines('ikonsuz')) expect(Math.abs(line.left + line.width / 2 - alone.left - alone.width / 2)).toBeLessThanOrEqual(1);
  });

  it('uygulamanın kendi satırında daralırken kelimesi ortadan bölünmez, kutudan dar yerde ise taşmaz', async () => {
    const { getByTestId } = await render(
      <>
        <div style={{ display: 'flex', inlineSize: 240, gap: 8 }}>
          <p style={{ margin: 0 }}>A long sentence that takes the room of the row and wraps</p>
          <Button testID="satır">Continue</Button>
          <Button testID="süren" loadingLabel="Saving">
            Continue
          </Button>
        </div>
        <div style={{ inlineSize: 96 }}>
          <Button testID="dar">Extraordinarily</Button>
          <Button testID="dar süren" loadingLabel="Saving">
            Extraordinarily
          </Button>
        </div>
      </>,
    );
    await document.fonts.ready;
    const lines = (name: string) => {
      const words = document.createRange();
      words.selectNodeContents(getByTestId(name).element().querySelector('.ds-button__label')!);
      return words.getClientRects().length;
    };
    // Sürerken okunacak söz butonun içinde bekler: o da satırda kelimeyi bölmez, dar kutudan taşmaz.
    for (const name of ['satır', 'süren']) expect(lines(name), name).toBe(1);
    for (const name of ['dar', 'dar süren']) {
      expect(getByTestId(name).element().getBoundingClientRect().width, name).toBeLessThanOrEqual(96);
      expect(lines(name), name).toBeGreaterThan(1);
    }
    for (const name of ['süren', 'dar süren']) {
      const busy = getByTestId(name).element();
      expect(busy.scrollWidth, name).toBeLessThanOrEqual(busy.clientWidth);
    }
  });

  it('erişilebilirlik sorunu yok', async () => {
    const { container } = await render(
      <>
        <Button>Continue</Button>
        <Button variant="secondary">Listen</Button>
        <Button variant="quiet">Skip</Button>
        <Button variant="accent">Press</Button>
        <Button variant="danger" icon={TrashIcon}>Delete</Button>
        <Button disabled>Continue</Button>
        <Button loading>Save</Button>
      </>,
    );
    await expectNoAxeProblems(container);
  });

  it('çocuk ekranında "xs" ve "danger" geliştiriciyi bir kez uyarır, yetişkin ekranında susar', async () => {
    resetWarnings();
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const both = (
      <>
        <Button size="xs">Edit</Button>
        <Button size="xs">Copy</Button>
        <Button variant="danger" icon={TrashIcon}>Delete</Button>
      </>
    );
    await render(both, { audience: 'adult' });
    expect(warn).not.toHaveBeenCalled();
    await render(both);
    expect(warn).toHaveBeenCalledTimes(2);
    warn.mockRestore();
  });
});
