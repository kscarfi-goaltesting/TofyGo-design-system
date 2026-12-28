import { expect, it } from 'vitest';
import { userEvent } from 'vitest/browser';
import { render } from '../../test/render.tsx';
import { Checkbox } from '../Checkbox/Checkbox.tsx';

it('yazısı gizli kutuda odak halkası yalnızca kutuyu sarar, yazılı satırda satırı', async () => {
  const { container } = await render(
    <>
      <Checkbox label="Hidden" hideLabel />
      <Checkbox label="Shown" />
    </>,
    { audience: 'adult' },
  );
  const [hidden, shown] = [...container.querySelectorAll('.ds-choice')].map((row) => ({ row, box: row.querySelector('.ds-choice-box')! }));
  const ringed = ({ row, box }: { row: Element; box: Element }) => [row, box].map((one) => getComputedStyle(one).outlineStyle);
  await userEvent.tab();
  expect(ringed(hidden!)).toEqual(['none', 'solid']);
  await userEvent.tab();
  expect(ringed(shown!)).toEqual(['solid', 'none']);
  expect(ringed(hidden!)).toEqual(['none', 'none']);
});
