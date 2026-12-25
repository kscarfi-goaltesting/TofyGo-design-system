import { page, userEvent } from 'vitest/browser';
import { expect, it } from 'vitest';
import { render } from '../../test/render.tsx';
import { Select } from './Select.tsx';

const options = ['Ankara', 'Sivas'].map((label) => ({ value: label, label }));

/** Yalnızca bu sayfada kuralı siler: düzeltme olmadan test düşüyor mu? */
function dropRule(part: string) {
  let dropped = 0;
  const walk = (owner: CSSStyleSheet | CSSGroupingRule) => {
    for (let at = owner.cssRules.length - 1; at >= 0; at -= 1) {
      const rule = owner.cssRules[at]!;
      if (rule instanceof CSSStyleRule && rule.selectorText.includes(part)) {
        owner.deleteRule(at);
        dropped += 1;
      } else if (rule instanceof CSSGroupingRule) walk(rule);
    }
  };
  for (const sheet of document.styleSheets) walk(sheet);
  return dropped;
}

it('kural silinince fareyle seçimden sonra halka kalır', async () => {
  await page.viewport(1024, 768);
  expect(dropRule('.ds-select__button[data-focused]')).toBeGreaterThan(0);
  const { container, getByRole } = await render(<Select label="City" placeholder="Pick a city" options={options} />);
  await userEvent.click(getByRole('button', { name: 'City Pick a city' }));
  await userEvent.click(page.getByRole('option', { name: 'Sivas' }));
  await expect.element(getByRole('button', { name: 'City Sivas' })).toHaveFocus();
  expect(getComputedStyle(container.querySelector('.ds-field__box')!).outlineStyle).toBe('solid');
});
