import { indicatorSizes, resetWarnings } from '@tofygo/core';
import { PassportIcon } from '@tofygo/icons';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { expectNoAxeProblems, render } from '../../test/render.tsx';
import { IconButton } from '../IconButton/IconButton.tsx';
import { Indicator } from './Indicator.tsx';

const dotOf = (container: Element) => container.querySelector('.tg-indicator__dot')!;
const middle = (element: Element) => {
  const box = element.getBoundingClientRect();
  return { x: box.x + box.width / 2, y: box.y + box.height / 2 };
};

describe('Indicator', () => {
  afterEach(() => {
    vi.restoreAllMocks();
    resetWarnings();
  });

  it('anlamını ekran okuyucu okur, nokta çizimi okunmaz ve dokunuşu kesmez', async () => {
    const onPress = vi.fn();
    const { container, getByText } = await render(
      <Indicator label="New stamp">
        <IconButton icon={PassportIcon} label="Passport" variant="secondary" onPress={onPress} />
      </Indicator>,
    );
    await expect.element(getByText('New stamp')).toBeInTheDocument();
    expect(dotOf(container)).toHaveAttribute('aria-hidden', 'true');
    const { x, y } = middle(dotOf(container));
    (document.elementFromPoint(x - 2, y + 2) as HTMLElement).click();
    expect(onPress).toHaveBeenCalledOnce();
    await expectNoAxeProblems(container);
  });

  it('yeni bir şey yoksa ne görünür ne okunur, ama yeri kalır', async () => {
    const { container, getByText, update } = await render(<Indicator label="New" testID="dot" />);
    const before = container.querySelector('.tg-indicator')!.getBoundingClientRect();
    await update(<Indicator label="New" testID="dot" visible={false} />);
    await expect.element(getByText('New')).not.toBeInTheDocument();
    expect(getComputedStyle(dotOf(container)).visibility).toBe('hidden');
    expect(container.querySelector('.tg-indicator')!.getBoundingClientRect().width).toBe(before.width);
  });

  it('yetişkinde 9’dan fazlası "9+" yazılır, ekran okuyucu tam sayıyı duyar', async () => {
    const { container, getByText } = await render(<Indicator label="New messages" count={12} />, { audience: 'adult' });
    expect(dotOf(container)).toHaveTextContent('9+');
    await expect.element(getByText('New messages: 12')).toBeInTheDocument();
  });

  it('çocuk ekranında sayı yazılmaz, geliştirici uyarılır', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const { container } = await render(<Indicator label="New stamps" count={3} />);
    expect(container.textContent).toBe('New stamps');
    expect(warn).toHaveBeenCalledOnce();
  });

  it('noktanın merkezi yuvarlak parçanın kenarından en çok 2 px sapar', async () => {
    for (const size of indicatorSizes) {
      for (const button of ['sm', 'md', 'lg', 'xl'] as const) {
        const { container, unmount } = await render(
          <Indicator label="New stamp" size={size}>
            <IconButton icon={PassportIcon} label="Passport" variant="primary" round size={button} />
          </Indicator>,
        );
        const circle = container.querySelector('button')!;
        const [dot, center] = [middle(dotOf(container)), middle(circle)];
        const radius = circle.getBoundingClientRect().width / 2;
        expect(Math.abs(Math.hypot(dot.x - center.x, dot.y - center.y) - radius)).toBeLessThanOrEqual(2);
        await unmount();
      }
    }
  });
});
