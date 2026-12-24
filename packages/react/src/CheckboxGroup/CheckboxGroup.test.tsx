import { page, userEvent } from 'vitest/browser';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { expectNoAxeProblems, render } from '../../test/render.tsx';
import { CheckboxGroup } from './CheckboxGroup.tsx';

const days = [
  { value: 'mon', label: 'Monday' },
  { value: 'wed', label: 'Wednesday' },
  { value: 'fri', label: 'Friday', description: 'Before the weekend.' },
];

afterEach(() => page.viewport(414, 896));

describe('CheckboxGroup', () => {
  it('soru grubun adıdır, açıklaması ve sonucu gruba bağlıdır', async () => {
    const { getByRole, container } = await render(<CheckboxGroup label="Which days?" description="Pick two or more." options={days} status="not-yet" message="Pick one more day." />, { audience: 'adult' });
    const group = getByRole('group', { name: 'Which days?' });
    await expect.element(group).toHaveAccessibleDescription('Pick two or more. Pick one more day.');
    await expectNoAxeProblems(container);
  });

  it('seçilenler hangi sırayla dokunulursa dokunulsun listenin sırasıyla gelir', async () => {
    const onChange = vi.fn();
    const { getByRole } = await render(<CheckboxGroup label="Which days?" options={days} onChange={onChange} />);
    await userEvent.click(getByRole('checkbox', { name: 'Friday' }).element().closest('label')!);
    await userEvent.click(getByRole('checkbox', { name: 'Monday' }).element().closest('label')!);
    expect(onChange.mock.calls).toEqual([[['fri']], [['mon', 'fri']]]);
  });

  it('formda her seçilen aynı adla gider', async () => {
    const { container } = await render(
      <form>
        <CheckboxGroup label="Which days?" options={days} name="day" defaultValue={['mon', 'wed']} />
      </form>,
    );
    expect(new FormData(container.querySelector('form')!).getAll('day')).toEqual(['mon', 'wed']);
  });

  it('kapalı grupta hiçbiri seçilemez, salt okunur grupta seçim yerinde kalır', async () => {
    const onChange = vi.fn();
    const { getByRole, update } = await render(<CheckboxGroup label="Which days?" options={days} disabled onChange={onChange} />);
    await expect.element(getByRole('checkbox', { name: 'Monday' })).toBeDisabled();
    await update(<CheckboxGroup label="Which days?" options={days} readOnly defaultValue={[]} onChange={onChange} />);
    await userEvent.click(getByRole('checkbox', { name: 'Monday' }).element().closest('label')!);
    await expect.element(getByRole('checkbox', { name: 'Monday' })).not.toBeChecked();
    expect(onChange).not.toHaveBeenCalled();
  });

  it('yatay dizi geniş kapta yan yana, dar kapta alt alta durur', async () => {
    const top = (name: string) => screen.getByRole('checkbox', { name }).element().closest('label')!.getBoundingClientRect().top;
    const screen = await render(<CheckboxGroup label="Which days?" options={days} orientation="horizontal" />);
    expect(top('Wednesday')).toBeGreaterThan(top('Monday'));
    await page.viewport(1024, 768);
    await expect.poll(() => top('Wednesday') - top('Monday')).toBe(0);
  });
});
