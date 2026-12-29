import { describe, expect, it, vi } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { hasCharacter } from '@ds/brand';
import { enMessages, hintButtonSizes, useAnswerFlow } from '@ds/core';
import { getTokens } from '@ds/tokens/native';
import { expectNoAxeProblems, render } from '../../test/render.tsx';
import { FeedbackBar } from '../FeedbackBar/FeedbackBar.tsx';
import { HintButton } from './HintButton.tsx';

const hint = 'Look at the sky in the picture.';
const said = `${enMessages.SpeechBubble.says} ${hint}`;

describe('HintButton', () => {
  it.skipIf(!hasCharacter)('yatay telefonda karakter en küçük boyundadır, ipucu ekrana sığar', async () => {
    const { md, sm } = getTokens().characterStage.size;
    for (const [width, height, side] of [[390, 844, md], [844, 390, sm]] as const) {
      await page.viewport(width, height);
      const { container, unmount } = await render(<HintButton hint={hint} defaultOpen />, { motion: 'reduce' });
      expect(container.querySelector('.ds-character-stage')!.getBoundingClientRect().width).toBe(side);
      await unmount();
    }
    await page.viewport(390, 844);
  });

  it('basınca ipucu karakterle gelir ve bir kez duyurulur, yeniden basınca gider', async () => {
    const onOpenChange = vi.fn();
    const { getByRole, getByText, container } = await render(<HintButton hint={hint} onOpenChange={onOpenChange} />);
    expect(container.querySelector('.ds-speech-bubble')).toBeNull();
    await userEvent.click(getByRole('button', { name: 'Show a hint' }));
    await expect.element(getByText(hint, { exact: true })).toBeVisible();
    expect(container.querySelector('.ds-character-stage') !== null).toBe(hasCharacter);
    await expect.element(getByRole('status')).toHaveTextContent(said);
    await userEvent.click(getByRole('button', { name: 'Hide the hint' }));
    await expect.poll(() => container.querySelector('.ds-speech-bubble')).toBeNull();
    expect(onOpenChange.mock.calls).toEqual([[true], [false]]);
  });

  it('klavyeyle açılır, odak butonda kalır', async () => {
    const { getByRole } = await render(<HintButton hint={hint} />);
    await userEvent.tab();
    await userEvent.keyboard('{Enter}');
    await expect.element(getByRole('button', { name: 'Hide the hint' })).toHaveFocus();
    await userEvent.keyboard(' ');
    await expect.element(getByRole('button', { name: 'Show a hint' })).toHaveFocus();
  });

  it('istenildiği kadar açılır: sınırı ve sayacı yoktur', async () => {
    const { getByRole, container } = await render(<HintButton hint={hint} />);
    for (let time = 0; time < 5; time += 1) {
      await userEvent.click(getByRole('button', { name: 'Show a hint' }));
      await userEvent.click(getByRole('button', { name: 'Hide the hint' }));
    }
    expect(getByRole('button', { name: 'Show a hint' }).element().getAttribute('aria-disabled')).toBeNull();
    expect(container.textContent).not.toMatch(/\d/);
  });

  it('dışarıdan yönetilince uygulamanın dediğini gösterir', async () => {
    const { getByRole, container, update } = await render(<HintButton hint={hint} open={false} />);
    await userEvent.click(getByRole('button'));
    expect(container.querySelector('.ds-speech-bubble')).toBeNull();
    await update(<HintButton hint={hint} open />);
    expect(container.querySelector('.ds-speech-bubble')).not.toBeNull();
  });

  it('kapalıyken açılmaz', async () => {
    const { getByRole, container } = await render(<HintButton hint={hint} disabled />);
    await getByRole('button').click({ force: true });
    expect(container.querySelector('.ds-speech-bubble')).toBeNull();
  });

  it('boyu ölçekle aynıdır', async () => {
    const heights = { md: 48, lg: 56 };
    for (const size of hintButtonSizes) {
      const screen = await render(<HintButton hint={hint} size={size} />);
      expect(screen.getByRole('button').element().getBoundingClientRect().height).toBe(heights[size]);
      await screen.unmount();
    }
  });

  it('açıkken ve kapalıyken denetimden geçer', async () => {
    const { container, getByText } = await render(<HintButton hint={hint} defaultOpen />);
    await expect.element(getByText(hint, { exact: true })).toBeVisible();
    await Promise.all(container.getAnimations({ subtree: true }).filter((one) => one instanceof CSSAnimation).map((one) => one.finished));
    await expectNoAxeProblems(container);
  });

  it('çubuktaki "Show a hint" ipucunu açık getirir, duyurur ve ekranın dışında bırakmaz', async () => {
    function Screen() {
      const flow = useAnswerFlow({ answer: 'rainy' });
      return (
        <div data-testid="screen" style={{ height: 320, overflow: 'auto' }}>
          <button onClick={() => flow.choose('sunny')}>sunny</button>
          <button onClick={() => flow.choose('snowy')}>snowy</button>
          <div style={{ height: 400 }} />
          {flow.isHintReady && !flow.feedback && <HintButton hint={hint} defaultOpen />}
          <FeedbackBar kind={flow.feedback} playKey={flow.attempts} hasAudio={false} onAction={flow.proceed} />
        </div>
      );
    }
    const { getByRole, getByText, getByTestId, container } = await render(<Screen />);
    await userEvent.click(getByRole('button', { name: 'sunny' }));
    await userEvent.click(getByRole('button', { name: 'Try again' }));
    await userEvent.click(getByRole('button', { name: 'snowy' }));
    expect(container.querySelector('.ds-hint-button')).toBeNull();
    await userEvent.click(getByRole('button', { name: 'Show a hint' }));
    const words = getByText(hint, { exact: true });
    await expect.element(words).toBeVisible();
    await expect.element(getByRole('status').filter({ hasText: said })).toBeInTheDocument();
    const bottom = () => getByTestId('screen').element().getBoundingClientRect().bottom - words.element().getBoundingClientRect().bottom;
    await expect.poll(bottom).toBeGreaterThanOrEqual(0);
  });

  it('sayfayla birlikte açık gelen ipucu duyurulmaz', async () => {
    const active = vi.spyOn(navigator, 'userActivation', 'get').mockReturnValue({ isActive: false, hasBeenActive: false } as UserActivation);
    const { getByRole } = await render(<HintButton hint={hint} defaultOpen />);
    await new Promise((resolve) => setTimeout(resolve, 200));
    expect(getByRole('status').elements()).toHaveLength(0);
    active.mockRestore();
  });
});
