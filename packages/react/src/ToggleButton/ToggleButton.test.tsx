import { useState } from 'react';
import { userEvent } from 'vitest/browser';
import { ControlGroupContext, controlSizes, resetWarnings } from '@ds/core';
import { BookBookmarkIcon, BookmarkIcon, SubtitlesIcon } from '@ds/icons';
import { describe, expect, it, vi } from 'vitest';
import { canForceColors, withForcedColors } from '../../test/forced.ts';
import { expectNoAxeProblems, render, touchSize } from '../../test/render.tsx';
import { Button } from '../Button/Button.tsx';
import { ToggleButton } from './ToggleButton.tsx';

const box = (element: Element) => element.getBoundingClientRect();

describe('ToggleButton', () => {
  it('dokunuş, Boşluk ve Enter açar ya da kapatır; durumunu söyler, sesi ister', async () => {
    const onChange = vi.fn();
    const { getByRole, play } = await render(
      <ToggleButton icon={SubtitlesIcon} onChange={onChange}>
        Captions
      </ToggleButton>,
    );
    const button = getByRole('button', { name: 'Captions' });
    await expect.element(button).toHaveAttribute('aria-pressed', 'false');
    await userEvent.click(button);
    await expect.element(button).toHaveAttribute('aria-pressed', 'true');
    await userEvent.keyboard(' ');
    await userEvent.keyboard('{Enter}');
    expect(onChange.mock.calls).toEqual([[true], [false], [true]]);
    expect(play.mock.calls).toEqual([['select'], ['select'], ['select']]);
  });

  it('açılınca adı ve boyu değişmez, ikonun yerini onay işareti alır', async () => {
    const { container, getByRole } = await render(<ToggleButton icon={SubtitlesIcon}>Captions</ToggleButton>);
    const button = getByRole('button', { name: 'Captions' });
    const before = box(button.element());
    const mark = container.querySelector('.ds-mark')!;
    expect(mark).not.toHaveAttribute('data-visible');
    await userEvent.click(button);
    await expect.element(getByRole('button', { name: 'Captions', exact: true })).toBeVisible();
    const after = box(button.element());
    expect([after.width, after.height]).toEqual([before.width, before.height]);
    expect(mark).toHaveAttribute('data-visible');
    await expect.poll(() => getComputedStyle(container.querySelector('.ds-icon-swap__first')!).opacity).toBe('0');
  });

  it('açık hâlinin kendi ikonu varsa onay işaretinin yerine o gelir', async () => {
    const { container } = await render(
      <>
        <ToggleButton icon={BookmarkIcon} selectedIcon={BookBookmarkIcon} defaultSelected>
          My words
        </ToggleButton>
        <ToggleButton icon={BookmarkIcon} defaultSelected>
          My words
        </ToggleButton>
      </>,
    );
    const [own, check] = [...container.querySelectorAll('.ds-mark svg')].map((svg) => svg.innerHTML);
    expect(own).not.toBe(check);
  });

  it('değeri uygulama veriyorsa kendi başına açılmaz', async () => {
    const onChange = vi.fn();
    const { getByRole } = await render(
      <ToggleButton icon={SubtitlesIcon} selected={false} onChange={onChange}>
        Captions
      </ToggleButton>,
    );
    await userEvent.click(getByRole('button'));
    expect(onChange).toHaveBeenCalledExactlyOnceWith(true);
    await expect.element(getByRole('button')).toHaveAttribute('aria-pressed', 'false');
  });

  it('kapalıyken odak alır, açık olduğu görünür ama basılmaz', async () => {
    const onChange = vi.fn();
    const { container, getByRole } = await render(
      <ToggleButton icon={SubtitlesIcon} disabled defaultSelected onChange={onChange}>
        Captions
      </ToggleButton>,
    );
    const button = getByRole('button', { name: 'Captions' });
    await expect.element(button).toHaveAttribute('aria-disabled', 'true');
    await expect.element(button).toHaveAttribute('aria-pressed', 'true');
    expect(container.querySelector('.ds-mark')).toHaveAttribute('data-visible');
    await userEvent.tab();
    await expect.element(button).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    await button.click({ force: true });
    expect(onChange).not.toHaveBeenCalled();
  });

  it('her boyda ve iki biçimde yanındaki butonla aynı ölçüdedir, dokunma alanı en az 48 px', async () => {
    const { getByTestId } = await render(
      controlSizes.flatMap((size) =>
        (['rounded', 'pill'] as const).map((shape) => (
          <div key={`${size}-${shape}`}>
            <Button testID={`b-${size}-${shape}`} size={size} shape={shape} variant="quiet" icon={SubtitlesIcon}>
              Captions
            </Button>
            <ToggleButton testID={`t-${size}-${shape}`} size={size} shape={shape} icon={SubtitlesIcon} defaultSelected>
              Captions
            </ToggleButton>
          </div>
        )),
      ),
    );
    for (const size of controlSizes)
      for (const shape of ['rounded', 'pill']) {
        const [button, toggle] = [getByTestId(`b-${size}-${shape}`).element(), getByTestId(`t-${size}-${shape}`).element()];
        // Firefox aynı yazıyı iki yerde yüz binde bir piksel ayrı ölçer.
        expect(box(toggle).width).toBeCloseTo(box(button).width, 2);
        expect(box(toggle).height).toBeCloseTo(box(button).height, 2);
        expect(getComputedStyle(toggle).borderRadius).toBe(getComputedStyle(button).borderRadius);
        expect(touchSize(toggle).height).toBeGreaterThanOrEqual(48);
      }
  });

  it('grubun boyu butonun kendi boyunun önüne geçer', async () => {
    const { getByRole } = await render(
      <ControlGroupContext value={{ shape: 'pill', size: 'sm' }}>
        <ToggleButton size="xl" icon={SubtitlesIcon}>
          Captions
        </ToggleButton>
      </ControlGroupContext>,
    );
    const button = getByRole('button').element();
    expect(box(button).height).toBe(40);
    expect(getComputedStyle(button).borderRadius).toBe('20px');
  });

  it('basılı ton açık zeminin üstünde kalır', async () => {
    const { container, getByRole } = await render(
      <ToggleButton icon={SubtitlesIcon} defaultSelected>
        Captions
      </ToggleButton>,
    );
    const button = getByRole('button').element();
    const [tone, state] = [getComputedStyle(button, '::before'), getComputedStyle(container.querySelector('.ds-state')!)];
    expect(Number(tone.zIndex)).toBeGreaterThan(Number(state.zIndex));
    expect(tone.backgroundColor).not.toBe(state.backgroundColor);
    // Ton zeminin tamamını örter: kenarında açık bir halka kalmaz.
    expect([tone.width, tone.height]).toEqual([state.width, state.height]);
  });

  it('uzun yazı kabını taşırmaz, alt satıra iner', async () => {
    const { getByRole } = await render(
      <div style={{ width: 200 }}>
        <ToggleButton icon={SubtitlesIcon}>Show the meaning of every new word</ToggleButton>
      </div>,
    );
    expect(box(getByRole('button').element()).width).toBeLessThanOrEqual(200);
    expect(box(getByRole('button').element()).height).toBeGreaterThan(56);
  });

  it('adı görünen yazıdan uzun olabilir', async () => {
    const { getByRole } = await render(
      <ToggleButton icon={SubtitlesIcon} accessibilityLabel="Captions for the film">
        Captions
      </ToggleButton>,
    );
    await expect.element(getByRole('button', { name: 'Captions for the film' })).toBeVisible();
  });

  it('erişilebilirlik sorunu yok', async () => {
    const { container } = await render(
      <>
        <ToggleButton icon={SubtitlesIcon}>Captions</ToggleButton>
        <ToggleButton icon={SubtitlesIcon} defaultSelected>
          Captions
        </ToggleButton>
        <ToggleButton icon={SubtitlesIcon} disabled defaultSelected>
          Captions
        </ToggleButton>
      </>,
    );
    await expectNoAxeProblems(container);
  });

  it.skipIf(!canForceColors)('sistemin yüksek karşıtlığında açık hâli çerçeve anlatır, genişlik değişmez', async () => {
    const Both = () => {
      const [on, setOn] = useState(false);
      return (
        <ToggleButton icon={SubtitlesIcon} selected={on} onChange={setOn}>
          Captions
        </ToggleButton>
      );
    };
    const { container, getByRole } = await render(<Both />);
    await withForcedColors(async () => {
      const button = getByRole('button').element();
      const { width } = box(button);
      await userEvent.click(button);
      expect(box(button).width).toBe(width);
      expect(getComputedStyle(container.querySelector('.ds-state')!).borderTopWidth).toBe('3px');
    });
  });

  it('çocuk ekranında "xs" geliştiriciyi uyarır, yetişkin ekranında susar', async () => {
    resetWarnings();
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const small = (
      <ToggleButton size="xs" icon={SubtitlesIcon}>
        Captions
      </ToggleButton>
    );
    await render(small, { audience: 'adult' });
    expect(warn).not.toHaveBeenCalled();
    await render(small);
    expect(warn).toHaveBeenCalledTimes(1);
    warn.mockRestore();
  });
});
