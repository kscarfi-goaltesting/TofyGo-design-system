import { expect, it } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { render } from '../../test/render.tsx';
import { DatePicker } from './DatePicker.tsx';

it('ölçüm', async () => {
  await page.viewport(844, 300);
  const { getByRole } = await render(<DatePicker label="First day" defaultValue="2026-12-28" />);
  await userEvent.click(getByRole('button', { name: 'Open the calendar: First day' }));
  await new Promise((done) => setTimeout(done, 900));
  const out: string[] = [`active=${document.activeElement?.className}|${document.activeElement?.textContent}`, `vv=${visualViewport?.height} inner=${innerHeight}`];
  const day = [...document.querySelectorAll('.ds-calendar__day')].find((one) => one.getAttribute('tabindex') === '0')!;
  for (let box: Element | null = day; box; box = box.parentElement) {
    const { overflowY, maxHeight, position } = getComputedStyle(box);
    const { top, bottom } = box.getBoundingClientRect();
    out.push(`${box.tagName}.${String(box.className).slice(0, 40)} ov=${overflowY} max=${maxHeight} pos=${position} ${Math.round(top)}..${Math.round(bottom)} client=${box.clientHeight} scroll=${box.scrollHeight}@${Math.round(box.scrollTop)} style=${(box as HTMLElement).style?.cssText.slice(0, 160)}`);
  }
  expect(out.join('\n')).toBe('');
});
