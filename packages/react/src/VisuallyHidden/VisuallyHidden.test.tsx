import { page } from 'vitest/browser';
import { describe, expect, it } from 'vitest';
import { expectNoAxeProblems, render } from '../../test/render.tsx';
import { Heading } from '../Heading/Heading.tsx';
import { Stack } from '../Stack/Stack.tsx';
import { Text } from '../Text/Text.tsx';
import { VisuallyHidden } from './VisuallyHidden.tsx';

const long = 'You are on the third question of the listening task in Istanbul, and two more questions are waiting after this one.';

describe('VisuallyHidden', () => {
  it('ekran okuyucu okur, ekranda yer kaplamaz', async () => {
    const { container, getByTestId } = await render(
      <Text testID="line">
        3 of 5 <VisuallyHidden testID="extra">questions</VisuallyHidden>
      </Text>,
    );
    expect(container.textContent).toContain('3 of 5 questions');
    const box = getByTestId('extra').element().getBoundingClientRect();
    expect([box.width, box.height]).toEqual([1, 1]);
    await expectNoAxeProblems(container);
  });

  it('içinde durduğu yazının adına katılır', async () => {
    const { getByRole } = await render(
      <Heading level={2}>
        Day 3 <VisuallyHidden>in Istanbul</VisuallyHidden>
      </Heading>,
    );
    await expect.element(getByRole('heading', { name: 'Day 3 in Istanbul' })).toBeVisible();
  });

  it('başlık kendi rolüyle kalır', async () => {
    const { getByRole } = await render(
      <VisuallyHidden>
        <Heading level={2}>Words for today</Heading>
      </VisuallyHidden>,
    );
    await expect.element(getByRole('heading', { level: 2, name: 'Words for today' })).toBeInTheDocument();
  });

  it('320 px’lik ekranın sağ kenarında uzun cümle sayfayı taşırmaz', async () => {
    await page.viewport(320, 640);
    await render(
      <Stack direction="horizontal" justify="between">
        <Text>Listening</Text>
        <Stack direction="horizontal">
          <Text>3 of 5</Text>
          <VisuallyHidden>{long}</VisuallyHidden>
        </Stack>
      </Stack>,
    );
    expect(document.documentElement.scrollWidth).toBeLessThanOrEqual(320);
    await page.viewport(390, 800);
  });

  it('`live` verilirse yazı değiştikçe bütünüyle okunur', async () => {
    const { getByTestId, update } = await render(
      <VisuallyHidden live="polite" testID="live">
        {''}
      </VisuallyHidden>,
    );
    const region = getByTestId('live');
    await expect.element(region).toHaveAttribute('aria-live', 'polite');
    await expect.element(region).toHaveAttribute('aria-atomic', 'true');
    const node = region.element();
    await update(
      <VisuallyHidden live="polite" testID="live">
        {2} words found
      </VisuallyHidden>,
    );
    // Aynı öğe kalmalı: ekran okuyucu yalnızca zaten sayfada duran bölgeyi dinler.
    expect(region.element()).toBe(node);
    expect(node.textContent).toBe('2 words found');
  });

  it('`live` verilmezse canlı bölge değildir', async () => {
    const { getByTestId } = await render(<VisuallyHidden testID="still">Question</VisuallyHidden>);
    expect(getByTestId('still').element().hasAttribute('aria-live')).toBe(false);
  });
});
