import { createRef, useState, type ReactNode } from 'react';
import { renderToString } from 'react-dom/server';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { userEvent } from 'vitest/browser';
import { resetWarnings } from '@ds/core';
import { expectNoAxeProblems, render } from '../../test/render.tsx';
import { Button } from '../Button/Button.tsx';
import { Label } from '../Label/Label.tsx';
import { Stack } from '../Stack/Stack.tsx';
import { TextField } from '../TextField/TextField.tsx';
import { FieldMessage, type FieldMessageProps } from './FieldMessage.tsx';

/** Kendi kontrolü olan alan: kutu bileşenin değil, uygulamanındır. */
const own = (message?: FieldMessageProps['children'], status: FieldMessageProps['status'] = 'danger') => (
  <Stack gap="xs" align="stretch">
    <Label id="own-label">Class badge</Label>
    <div role="group" aria-labelledby="own-label" aria-describedby="own-message" data-testid="own-control" style={{ blockSize: 48 }} />
    <FieldMessage id="own-message" status={status} testID="own-message">
      {message}
    </FieldMessage>
  </Stack>
);
const said = (container: Element) => container.querySelector<HTMLElement>('.ds-field-message .ds-field__said:not([inert])');

describe('FieldMessage', () => {
  it('boşken de sayfada durur: sonra gelen cümle aynı kutuda duyurulur, kontrol onu açıklaması sayar', async () => {
    const { container, getByRole, update } = await render(own(), { audience: 'adult' });
    const box = getByRole('status').element();
    expect(box).toBeEmptyDOMElement();
    await update(own('Pick one badge.'));
    expect(getByRole('status').element()).toBe(box);
    await expect.element(getByRole('status')).toHaveTextContent('Pick one badge.');
    await expect.element(getByRole('group', { name: 'Class badge' })).toHaveAccessibleDescription('Pick one badge.');
    await expectNoAxeProblems(container);
  });

  it('boşken dizide yer açmaz, cümle hazır alandaki kadar uzakta durur', async () => {
    const { container, getByTestId, update } = await render(own(), { audience: 'adult' });
    const control = getByTestId('own-control').element();
    expect(container.querySelector('.ds-stack')!.getBoundingClientRect().bottom).toBe(control.getBoundingClientRect().bottom);
    await update(
      <>
        {own('Pick one badge.')}
        <TextField label="Class name" status="danger" message="Write one name." />
      </>,
    );
    const gap = (above: Element, words: Element) => words.getBoundingClientRect().top - above.getBoundingClientRect().bottom;
    await expect.poll(() => container.getAnimations({ subtree: true }).length).toBe(0);
    expect(gap(control, said(container)!)).toBeCloseTo(gap(container.querySelector('.ds-field__box')!, container.querySelector('.ds-field .ds-field__said')!), 1);
  });

  it('kontrolle arasını dizi verir, parçanın kendi dış boşluğu yoktur', async () => {
    const away = async (ui: ReactNode) => {
      const { container, getByTestId, unmount } = await render(ui, { audience: 'adult' });
      const distance = said(container)!.getBoundingClientRect().top - getByTestId('own-control').element().getBoundingClientRect().bottom;
      const gap = parseFloat(getComputedStyle(getByTestId('own-control').element().parentElement!).rowGap) || 0;
      await unmount();
      return [distance, gap];
    };
    const parts = (
      <>
        <div data-testid="own-control" style={{ blockSize: 48 }} />
        <FieldMessage status="danger">Pick one badge.</FieldMessage>
      </>
    );
    for (const gap of ['none', 'xs', 'md'] as const) {
      const [distance, wanted] = await away(<Stack gap={gap}>{parts}</Stack>);
      expect(distance).toBeCloseTo(wanted!, 1);
    }
    expect(await away(<div>{parts}</div>)).toEqual([0, 0]);
  });

  it('hazır alanın cümlesiyle aynı görünür: ikonu, yazısı ve rengi', async () => {
    for (const [status, audience] of [['danger', 'adult'], ['correct', 'adult'], ['not-yet', 'child'], ['default', 'adult']] as const) {
      const { container, unmount } = await render(
        <>
          <TextField label="Class name" status={status} message="Write one name." />
          <FieldMessage status={status}>Pick one badge.</FieldMessage>
        </>,
        { audience },
      );
      const look = (root: string) => {
        const row = container.querySelector(`${root} .ds-field__said`)!;
        const icon = row.querySelector('.ds-status-icon');
        const { font, color, gap } = getComputedStyle(row);
        return { font, color, gap, icon: icon && [getComputedStyle(icon).color, icon.getBoundingClientRect().width] };
      };
      expect(look('.ds-field-message')).toEqual(look('.ds-field'));
      expect(container.querySelectorAll('.ds-status-icon')).toHaveLength(status === 'default' ? 0 : 2);
      await unmount();
    }
  });

  it('gelirken iner, düzelince döner; alttakiler zıplamaz, yeri kayarak kapanır', async () => {
    const { container, update } = await render(own(), { audience: 'adult' });
    await update(own('Pick one badge.'));
    await expect.poll(() => said(container)?.getAnimations().length).toBeGreaterThan(0);
    await expect.poll(() => container.getAnimations({ subtree: true }).length).toBe(0);
    const [control, stack, message] = ['[data-testid="own-control"]', '.ds-stack', '.ds-field-message'].map((part) => container.querySelector(part)!) as [Element, Element, Element];
    const bottom = stack.getBoundingClientRect().bottom;
    await update(own());
    await expect.poll(() => message.querySelector<HTMLElement>('[inert]')?.ariaHidden).toBe('true');
    // İlk karede dizi neredeyse yerindedir, sonunda kontrolde biter.
    expect(message.getAnimations().map((animation) => (animation.effect as KeyframeEffect).getKeyframes().map((frame) => frame['blockSize'] !== undefined))).toEqual([[true, true]]);
    expect(stack.getBoundingClientRect().bottom).toBeGreaterThan(control.getBoundingClientRect().bottom);
    expect(stack.getBoundingClientRect().bottom).toBeLessThanOrEqual(bottom);
    await expect.poll(() => container.getAnimations({ subtree: true }).length).toBe(0);
    expect(message.childElementCount).toBe(0);
    expect(stack.getBoundingClientRect().bottom).toBe(control.getBoundingClientRect().bottom);
  });

  it('uzun cümle alt satıra iner, ikon ilk satırda kalır', async () => {
    const { container } = await render(<div style={{ inlineSize: 180 }}><FieldMessage status="danger">Pick one badge. Parents see it next to the class name.</FieldMessage></div>, { audience: 'adult' });
    const row = said(container)!;
    expect(row.scrollWidth).toBe(row.clientWidth);
    const [icon, words] = [row.querySelector('.ds-status-icon')!.getBoundingClientRect(), row.querySelector('.ds-field__words')!.getBoundingClientRect()];
    expect(words.height).toBeGreaterThan(icon.height * 1.5);
    expect(icon.top - words.top).toBeLessThan(icon.height / 2);
  });

  it('basınca gelen cümle, seçim yapılınca kalkar', async () => {
    function Field() {
      const [missing, setMissing] = useState(false);
      return (
        <>
          <Button onPress={() => setMissing((now) => !now)}>Save</Button>
          <FieldMessage status="danger">{missing ? 'Pick one badge.' : undefined}</FieldMessage>
        </>
      );
    }
    const { getByRole } = await render(<Field />, { audience: 'adult' });
    await userEvent.click(getByRole('button', { name: 'Save' }));
    await expect.element(getByRole('status')).toHaveTextContent('Pick one badge.');
    await userEvent.click(getByRole('button', { name: 'Save' }));
    await expect.element(getByRole('status')).toBeEmptyDOMElement();
  });

  it('kök prop’larını alır, sunucuda da çizilir', async () => {
    const ref = createRef<HTMLSpanElement>();
    const { getByTestId } = await render(<FieldMessage ref={ref} id="message" testID="message" className="own">At least {2} words.</FieldMessage>);
    await expect.element(getByTestId('message')).toHaveTextContent('At least 2 words.');
    expect(ref.current).toBe(getByTestId('message').element());
    expect([ref.current!.id, ref.current!.classList.contains('own')]).toEqual(['message', true]);
    expect(renderToString(<FieldMessage id="message" />)).toContain('role="status"');
  });

  describe('uyarılar', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    beforeEach(() => {
      resetWarnings();
      warn.mockClear();
    });

    it('sonucu hep verilen boş parça susar, yanlış kitlede cümle gelince uyarır', async () => {
      const { update } = await render(<FieldMessage status="danger" />, { audience: 'child' });
      expect(warn).not.toHaveBeenCalled();
      await update(<FieldMessage status="danger">Pick one badge.</FieldMessage>);
      expect(warn.mock.calls.flat().join('\n')).toContain('Çocuk ekranında kırmızı durmaz');
    });
  });
});
