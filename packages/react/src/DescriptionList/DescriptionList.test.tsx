import { describe, expect, it } from 'vitest';
import { expectNoAxeProblems, render } from '../../test/render.tsx';
import { Badge } from '../Badge/Badge.tsx';
import { DescriptionList } from './DescriptionList.tsx';

const items = [
  { id: 'class', term: 'Class', description: 'Class 4A' },
  { id: 'plan', term: 'Plan', description: <Badge>Family</Badge> },
  { id: 'teacher', term: 'Teacher', description: null },
];

describe('DescriptionList', () => {
  it('ad ve değer birbirine bağlıdır, boş değer yazıyla söylenir', async () => {
    const screen = await render(<DescriptionList items={items} />, { audience: 'adult' });
    expect(screen.getByRole('term').elements().map((node) => node.textContent)).toEqual(['Class', 'Plan', 'Teacher']);
    expect(screen.getByRole('definition').elements().map((node) => node.textContent)).toEqual(['Class 4A', 'Family', 'Not added yet']);
    await expectNoAxeProblems(screen.container);
  });

  it('boş değerin yazısı değiştirilebilir', async () => {
    const screen = await render(<DescriptionList items={items} emptyText="Ask the school" />, { audience: 'adult' });
    await expect.element(screen.getByText('Ask the school')).toBeVisible();
  });

  it('dar kapta alt alta, geniş kapta yan yana', async () => {
    for (const [width, beside] of [[320, false], [600, true]] as const) {
      const screen = await render(
        <div style={{ width }}>
          <DescriptionList items={items} />
        </div>,
        { audience: 'adult' },
      );
      const [term, value] = [screen.getByRole('term').first().element(), screen.getByRole('definition').first().element()].map((node) => node.getBoundingClientRect());
      expect(value!.left > term!.left).toBe(beside);
      await screen.unmount();
    }
  });
});
