import { createRef } from 'react';
import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { expectNoAxeProblems, render } from '../../test/render.tsx';
import { Label } from '../Label/Label.tsx';
import { TextField } from '../TextField/TextField.tsx';
import { HintText } from './HintText.tsx';

describe('HintText', () => {
  it('kontrol onu `aria-describedby` ile açıklaması yapar', async () => {
    const { container, getByRole } = await render(
      <>
        <Label id="badge-label">Class badge</Label>
        <HintText id="badge-hint">It stands next to the class name.</HintText>
        <div role="group" aria-labelledby="badge-label" aria-describedby="badge-hint" />
      </>,
    );
    await expect.element(getByRole('group', { name: 'Class badge' })).toHaveAccessibleDescription('It stands next to the class name.');
    await expectNoAxeProblems(container);
  });

  it('hazır alanın açıklamasıyla aynı görünür, kendi dış boşluğu yoktur', async () => {
    const { container } = await render(
      <>
        <TextField label="Class name" description="Everyone in the class sees it." />
        <HintText>It stands next to the class name.</HintText>
      </>,
    );
    const [ready, own] = [getComputedStyle(container.querySelector('.ds-field__description')!), getComputedStyle(container.querySelector('.ds-hint-text')!)];
    expect([own.font, own.color]).toEqual([ready.font, ready.color]);
    expect(own.margin).toBe('0px');
  });

  it('uzun açıklama alt satıra iner, taşmaz', async () => {
    const { container } = await render(
      <div style={{ inlineSize: 160 }}>
        <HintText>It stands next to the class name on every page parents open.</HintText>
      </div>,
    );
    const hint = container.querySelector<HTMLElement>('.ds-hint-text')!;
    expect(hint.scrollWidth).toBe(hint.clientWidth);
    expect(hint.offsetHeight).toBeGreaterThan(parseFloat(getComputedStyle(hint).lineHeight) * 1.5);
  });

  it('kök prop’larını alır, sunucuda da çizilir', async () => {
    const ref = createRef<HTMLParagraphElement>();
    const { getByTestId } = await render(
      <HintText ref={ref} id="hint" testID="hint" className="own">
        At most {12} letters.
      </HintText>,
    );
    await expect.element(getByTestId('hint')).toHaveTextContent('At most 12 letters.');
    expect(ref.current).toBe(getByTestId('hint').element());
    expect([ref.current!.id, ref.current!.classList.contains('own')]).toEqual(['hint', true]);
    expect(renderToString(<HintText id="hint">At most 12 letters.</HintText>)).toContain('id="hint"');
  });
});
