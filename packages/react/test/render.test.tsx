import { expect, it } from 'vitest';
import { userEvent } from 'vitest/browser';
import { render } from './render.tsx';

it('ilk Tab testin sayfasına gelir, dıştaki sayfada kalmaz', async () => {
  // Dıştaki sayfada odaklanabilen bir öğe: klavye orada kalırsa Tab onun ardına gider.
  const outside = window.parent.document.createElement('button');
  window.parent.document.body.append(outside);
  outside.focus();
  try {
    const { getByRole } = await render(<button type="button">First</button>);
    await userEvent.tab();
    await expect.element(getByRole('button', { name: 'First' })).toHaveFocus();
  } finally {
    outside.remove();
  }
});
