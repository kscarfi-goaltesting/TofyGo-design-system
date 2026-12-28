import { createRef } from 'react';
import { renderToString } from 'react-dom/server';
import { userEvent } from 'vitest/browser';
import { describe, expect, it } from 'vitest';
import { expectNoAxeProblems, render } from '../../test/render.tsx';
import { TextField } from '../TextField/TextField.tsx';
import { Label } from './Label.tsx';

/** Yazının görünüşü. */
const face = (element: Element) => {
  const { font, color, letterSpacing } = getComputedStyle(element);
  return { font, color, letterSpacing };
};

describe('Label', () => {
  it('`htmlFor` ile kontrole ad olur, etikete basınca kontrol odaklanır', async () => {
    const { container, getByRole, getByText } = await render(
      <>
        <Label htmlFor="signature">Your signature</Label>
        <input id="signature" />
      </>,
    );
    const control = getByRole('textbox', { name: 'Your signature' });
    await userEvent.click(getByText('Your signature'));
    await expect.element(control).toHaveFocus();
    await expectNoAxeProblems(container);
  });

  it('`htmlFor` yoksa boşta duran bir `label` çizmez; grup adını `aria-labelledby` ile alır', async () => {
    const { container, getByRole } = await render(
      <>
        <Label id="badge-label">Class badge</Label>
        <div role="group" aria-labelledby="badge-label" />
      </>,
    );
    await expect.element(getByRole('group', { name: 'Class badge' })).toBeInTheDocument();
    expect(container.querySelector('label')).toBeNull();
    await expectNoAxeProblems(container);
  });

  it('hazır alanın etiketiyle aynı görünür', async () => {
    const { container } = await render(
      <>
        <TextField label="Class name" optional />
        <Label optional>Class badge</Label>
      </>,
    );
    const [ready, own] = [container.querySelector('.ds-field__label')!, container.querySelector('.ds-label')!];
    expect(face(own)).toEqual(face(ready));
    expect(face(own.querySelector('span')!)).toEqual(face(ready.querySelector('span')!));
  });

  it('"optional" sözü ekranın dilindedir', async () => {
    const { container } = await render(<Label optional>Sınıfın rozeti</Label>, { locale: 'tr' });
    expect(container.querySelector('.ds-label')!.textContent).toBe('Sınıfın rozeti isteğe bağlı');
  });

  it('kendi satırındadır, uzun ad alt satıra iner ve taşmaz', async () => {
    const { container } = await render(
      <div style={{ inlineSize: 160 }}>
        <Label optional>The badge parents see on the class page</Label>
        <Label>Kindergartenteachersmeetingroom</Label>
      </div>,
    );
    const [long, word] = [...container.querySelectorAll<HTMLElement>('.ds-label')];
    expect(long!.offsetWidth).toBe(160);
    expect(word!.offsetTop).toBe(long!.offsetTop + long!.offsetHeight);
    for (const label of [long!, word!]) {
      expect(label.scrollWidth).toBe(label.clientWidth);
      expect(label.offsetHeight).toBeGreaterThan(parseFloat(getComputedStyle(label).lineHeight) * 1.5);
    }
  });

  it('kök prop’larını alır, sunucuda da çizilir', async () => {
    const ref = createRef<HTMLElement>();
    const { getByTestId } = await render(
      <Label ref={ref} id="badge-label" testID="label" className="own">
        Class {4}
      </Label>,
    );
    await expect.element(getByTestId('label')).toHaveTextContent('Class 4');
    expect(ref.current).toBe(getByTestId('label').element());
    expect([ref.current!.id, ref.current!.classList.contains('own')]).toEqual(['badge-label', true]);
    expect(renderToString(<Label htmlFor="badge">Class badge</Label>)).toContain('for="badge"');
  });
});
