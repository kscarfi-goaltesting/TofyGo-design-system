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

  it('doğru rengi yalnızca seçilendedir; "not-yet" kutuları değil grubu işaretler', async () => {
    const three = ['easy', 'medium', 'hard'].map((value) => ({ value, label: value }));
    const { container, getByText } = await render(
      <>
        <CheckboxGroup label="Plain" options={three} defaultValue={['easy']} />
        <CheckboxGroup label="Correct" options={three} defaultValue={['easy']} status="correct" />
        <CheckboxGroup label="Not yet" options={three} defaultValue={['easy']} status="not-yet" />
        <p>Mouse</p>
      </>,
    );
    // Önceki testin faresi bir satırın üstünde kalmış olabilir: üstüne gelinen kutunun çizgisi zaten farklıdır.
    await userEvent.hover(getByText('Mouse'));
    const colors = (box: Element) => [getComputedStyle(box).borderTopColor, getComputedStyle(box.querySelector('.ds-state')!).backgroundColor, getComputedStyle(box).color].join();
    const [plain, correct, notYet] = [...container.querySelectorAll('.ds-choices')].map((group) => [...group.querySelectorAll('.ds-choice-box')].map(colors));
    expect(correct![0]).not.toBe(plain![0]);
    // Boş kutunun dolgusu görünmez, çizgisi karşılaştırılır.
    const line = (color: string) => color.split(',rgb')[0];
    expect(correct!.slice(1).map(line)).toEqual(plain!.slice(1).map(line));
    expect(notYet).toEqual(plain);
    expect(getComputedStyle(container.querySelector('.ds-choices[data-status="not-yet"]')!, '::before').borderTopStyle).toBe('solid');
  });

  it('yan yana seçenekler ya tek satırdadır ya alt alta', async () => {
    const three = ['Photos and maps', 'Songs', 'Short stories'].map((label) => ({ value: label, label }));
    for (const [width, rows] of [[700, 1], [320, 3], [180, 3]] as const) {
      const { container, unmount } = await render(
        <div style={{ inlineSize: width }}>
          <CheckboxGroup label="Pick" orientation="horizontal" options={three} />
        </div>,
      );
      expect(new Set([...container.querySelectorAll('.ds-choice')].map((row) => row.getBoundingClientRect().top)).size).toBe(rows);
      await unmount();
    }
  });

  it('listede olmayan seçim kaybolmaz: hem değerde hem formda kalır', async () => {
    const onChange = vi.fn();
    const { container, getByLabelText, update } = await render(
      <form>
        <CheckboxGroup label="Days" name="days" options={days} defaultValue={['sun', 'fri']} onChange={onChange} />
      </form>,
    );
    const sent = () => new FormData(container.querySelector('form')!).getAll('days');
    expect(sent()).toEqual(['sun', 'fri']);
    await userEvent.click(getByLabelText('Monday'));
    expect(onChange).toHaveBeenLastCalledWith(['sun', 'mon', 'fri']);
    // Liste süzüldü: görünmeyen seçim de durur, dokununca yalnızca dokunulan değişir.
    await update(
      <form>
        <CheckboxGroup label="Days" name="days" options={days.slice(1, 2)} onChange={onChange} />
      </form>,
    );
    await userEvent.click(getByLabelText('Wednesday'));
    expect(onChange.mock.lastCall![0]).toHaveLength(4);
    expect(new Set(sent())).toEqual(new Set(['sun', 'mon', 'fri', 'wed']));
  });
});
