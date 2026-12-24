import { userEvent } from 'vitest/browser';
import { describe, expect, it, vi } from 'vitest';
import { expectNoAxeProblems, render, touchSize } from '../../test/render.tsx';
import { NumberPad } from './NumberPad.tsx';

describe('NumberPad', () => {
  it('tuşlar yazar ve siler, yeni sayı okunur', async () => {
    const onChange = vi.fn();
    const { getByRole, container } = await render(<NumberPad label="Your answer" onChange={onChange} />);
    for (const name of ['1', '0', '4', 'Delete']) await userEvent.click(getByRole('button', { name }));
    expect(onChange.mock.calls).toEqual([['1'], ['10'], ['104'], ['10']]);
    await expect.element(getByRole('textbox', { name: 'Your answer' })).toHaveValue('10');
    await expect.element(getByRole('status')).toHaveTextContent('10');
    await expectNoAxeProblems(container);
  });

  it('klavyeden de yazılır: göstergede ve odak tuştayken', async () => {
    const { getByRole } = await render(<NumberPad label="Your answer" />);
    const answer = getByRole('textbox');
    await userEvent.type(answer, '2a4');
    await expect.element(answer).toHaveValue('24');
    (getByRole('button', { name: '7' }).element() as HTMLElement).focus();
    await userEvent.keyboard('5{Backspace}6');
    await expect.element(answer).toHaveValue('246');
  });

  it('boşken onaylamaz, doluyken tuşla ya da Enter ile onaylar', async () => {
    const onSubmit = vi.fn();
    const { getByRole } = await render(<NumberPad label="Your answer" onSubmit={onSubmit} />);
    await expect.element(getByRole('button', { name: 'Check' })).toHaveAttribute('aria-disabled', 'true');
    await userEvent.type(getByRole('textbox'), '56');
    await userEvent.click(getByRole('button', { name: 'Check' }));
    await userEvent.type(getByRole('textbox'), '{Enter}');
    expect(onSubmit.mock.calls).toEqual([['56'], ['56']]);
  });

  it('en çok `maxLength` rakam alır', async () => {
    const { getByRole } = await render(<NumberPad label="Your answer" maxLength={2} defaultValue="12" />);
    await userEvent.click(getByRole('button', { name: '3' }));
    await expect.element(getByRole('textbox')).toHaveValue('12');
  });

  it('dar kapta da her tuş en az 48 px', async () => {
    const { container } = await render(
      <div style={{ inlineSize: 200 }}>
        <NumberPad label="Your answer" onSubmit={() => {}} />
      </div>,
    );
    for (const key of container.querySelectorAll('button')) {
      const { width, height } = touchSize(key);
      expect(Math.min(width, height)).toBeGreaterThanOrEqual(48);
    }
  });
});
