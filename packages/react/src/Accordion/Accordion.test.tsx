import { userEvent } from 'vitest/browser';
import { describe, expect, it, vi } from 'vitest';
import { ClockIcon } from '@ds/icons';
import { expectNoAxeProblems, render, touchSize } from '../../test/render.tsx';
import { Accordion } from './Accordion.tsx';

const items = [
  { id: 'time', title: 'How long is a day?', content: 'Four short tasks. About ten minutes.' },
  { id: 'voice', title: 'Is the voice kept?', content: 'No. It stays on the device.' },
  { id: 'price', title: 'What does it cost?', content: 'Nothing. The app is free.', disabled: true },
];

describe('Accordion', () => {
  it('bölümün adı başlıktır, içindeki buton açık mı söyler', async () => {
    const { getByRole, container } = await render(<Accordion items={items} defaultValue={['time']} level={2} />);
    await expect.element(getByRole('heading', { level: 2, name: 'How long is a day?' })).toBeVisible();
    await expect.element(getByRole('button', { name: 'How long is a day?' })).toHaveAttribute('aria-expanded', 'true');
    await expect.element(getByRole('group', { name: 'How long is a day?' })).toBeVisible();
    for (const button of container.querySelectorAll('button')) expect(touchSize(button).height).toBeGreaterThanOrEqual(48);
    await expectNoAxeProblems(container);
  });

  it('biri açılınca öbürü kapanır; `multiple` ile ikisi de kalır', async () => {
    const onChange = vi.fn();
    const { getByRole, update } = await render(<Accordion items={items} defaultValue={['time']} onChange={onChange} />);
    await userEvent.click(getByRole('button', { name: 'Is the voice kept?' }));
    await expect.element(getByRole('button', { name: 'How long is a day?' })).toHaveAttribute('aria-expanded', 'false');
    expect(onChange.mock.calls).toEqual([[['voice']]]);
    await update(<Accordion key="many" items={items} defaultValue={['time']} onChange={onChange} multiple />);
    await userEvent.click(getByRole('button', { name: 'Is the voice kept?' }));
    expect(onChange).toHaveBeenLastCalledWith(['time', 'voice']);
  });

  it('kapalı bölüm açılmaz ama okunur', async () => {
    const { getByRole } = await render(<Accordion items={items} />);
    const button = getByRole('button', { name: 'What does it cost?' });
    await expect.element(button).toHaveAttribute('aria-disabled', 'true');
    await userEvent.click(button, { force: true });
    await expect.element(button).toHaveAttribute('aria-expanded', 'false');
  });

  it('kapalı içeriğe Tab ile girilmez', async () => {
    const { getByRole } = await render(<Accordion items={[{ id: 'a', title: 'First', content: <a href="#x">Hidden link</a> }, { id: 'b', title: 'Second', content: 'Text' }]} />);
    await userEvent.tab();
    await userEvent.tab();
    await expect.element(getByRole('button', { name: 'Second' })).toHaveFocus();
  });

  it('uzun kelime dar yerde ortadan bölünmez, yazı küçülür', async () => {
    const { container } = await render(
      <div style={{ containerType: 'inline-size', width: 240 }}>
        <Accordion items={[{ id: 'notes', icon: ClockIcon, title: 'Öğretmenlerinizin notları', content: 'Not' }]} size="lg" />
      </div>,
    );
    await document.fonts.ready;
    const words = container.querySelector('.ds-accordion__title .ds-whole')!.firstChild!;
    const range = document.createRange();
    range.selectNodeContents(words);
    range.setEnd(words, 'Öğretmenlerinizin'.length);
    expect(range.getClientRects()).toHaveLength(1);
    expect(Number.parseFloat(getComputedStyle(words.parentElement!).fontSize)).toBeGreaterThanOrEqual(15);
  });
});
