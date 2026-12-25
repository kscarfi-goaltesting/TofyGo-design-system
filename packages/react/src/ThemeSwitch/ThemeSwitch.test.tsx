import { ControlGroupContext, controlShapes } from '@ds/core';
import { userEvent } from 'vitest/browser';
import { describe, expect, it, vi } from 'vitest';
import { expectNoAxeProblems, render } from '../../test/render.tsx';
import { ThemeSwitch } from './ThemeSwitch.tsx';

describe('ThemeSwitch', () => {
  it('üç seçenek adıyla okunur; seçim bildirilir, değer dışarıdan gelir', async () => {
    const onChange = vi.fn();
    const { getByRole, getByText, update } = await render(<ThemeSwitch value="auto" onChange={onChange} />);
    await expect.element(getByRole('radiogroup', { name: 'Theme' })).toBeInTheDocument();
    await expect.element(getByRole('radio', { name: 'Automatic' })).toBeChecked();
    await userEvent.click(getByText('Dark'), { force: true });
    expect(onChange).toHaveBeenCalledExactlyOnceWith('dark');
    await expect.element(getByRole('radio', { name: 'Automatic' })).toBeChecked();
    await update(<ThemeSwitch value="light" onChange={onChange} label="Look" />);
    await expect.element(getByRole('radiogroup', { name: 'Look' }).getByRole('radio', { name: 'Light' })).toBeChecked();
  });

  it('ok tuşu yandaki temayı seçer', async () => {
    const onChange = vi.fn();
    await render(<ThemeSwitch value="light" onChange={onChange} />);
    await userEvent.keyboard('{Tab}{ArrowRight}');
    expect(onChange).toHaveBeenCalledExactlyOnceWith('dark');
  });

  it('erişilebilirlik sorunu yok', async () => {
    const { container } = await render(<ThemeSwitch value="auto" onChange={() => {}} />, { audience: 'adult' });
    await expectNoAxeProblems(container);
  });

  it('yazının iki yanı boyun payı kadardır; dar ekranda ikon gider, pay kalır', async () => {
    for (const [size, padding] of [['md', 16], ['lg', 20]] as const) {
      const { container, unmount } = await render(
        <div style={{ inlineSize: 342 }}>
          <ControlGroupContext value={{ shape: 'rounded' }}>
            <ThemeSwitch label="Look" value="light" onChange={() => {}} size={size} />
          </ControlGroupContext>
        </div>,
      );
      const parts = [...container.querySelectorAll('label')];
      for (const part of parts) {
        const style = getComputedStyle(part);
        expect([parseFloat(style.paddingLeft), parseFloat(style.paddingRight)]).toEqual([padding, padding]);
      }
      expect(new Set(parts.map((part) => part.getBoundingClientRect().top)).size).toBe(1);
      expect(parts.filter((part) => part.querySelector('.ds-icon')?.checkVisibility())).toEqual([]);
      await unmount();
    }
  });

  it.each(controlShapes)('320 px telefonda da tek satırdır: %s', async (shape) => {
    const { container } = await render(
      <div style={{ inlineSize: 272 }}>
        <ControlGroupContext value={{ shape }}>
          <ThemeSwitch label="Look" value="light" onChange={() => {}} />
          <ThemeSwitch label="Look" value="light" onChange={() => {}} size="lg" />
        </ControlGroupContext>
      </div>,
    );
    for (const track of container.querySelectorAll('.ds-segmented-control__track')) expect(new Set([...track.querySelectorAll('label')].map((part) => part.getBoundingClientRect().top)).size).toBe(1);
  });

  it('yer varsa ikonlar görünür', async () => {
    const { container } = await render(
      <div style={{ inlineSize: 700 }}>
        <ThemeSwitch label="Look" value="light" onChange={() => {}} />
      </div>,
    );
    expect([...container.querySelectorAll('.ds-icon')].filter((icon) => icon.checkVisibility())).toHaveLength(3);
  });
});
