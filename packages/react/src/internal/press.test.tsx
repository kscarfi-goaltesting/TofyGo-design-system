import { useState } from 'react';
import { expect, it, vi } from 'vitest';
import { userEvent } from 'vitest/browser';
import { render } from '../../test/render.tsx';
import { Button } from '../Button/Button.tsx';

it('basılı tutulan Enter tek basıştır, odağın yeni geldiği butona da basmaz', async () => {
  const [first, second] = [vi.fn(), vi.fn()];
  const Steps = () => {
    const [step, setStep] = useState(0);
    const next = () => {
      first();
      setStep(1);
    };
    return step === 0 ? <Button onPress={next}>Start</Button> : <Button ref={(button) => button?.focus()} onPress={second} children="Go on" />;
  };
  const { getByRole } = await render(<Steps />);
  getByRole('button', { name: 'Start' }).element().focus();
  let repeats = 0;
  const look = (event: KeyboardEvent) => {
    if (event.repeat && event.isTrusted && (event.target as Element).textContent === 'Go on') repeats += 1;
  };
  window.addEventListener('keydown', look, true);
  await userEvent.keyboard('{Enter>12/}');
  window.removeEventListener('keydown', look, true);
  // Tekrarın bir bölümü gerçekten yeni butona düştü, yoksa bu deneme bir şey kanıtlamaz.
  expect(repeats).toBeGreaterThan(0);
  expect(first).toHaveBeenCalledOnce();
  expect(second).not.toHaveBeenCalled();
  await userEvent.keyboard('{Enter}');
  expect(second).toHaveBeenCalledOnce();
});
