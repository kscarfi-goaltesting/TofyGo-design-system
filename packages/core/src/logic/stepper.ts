import { useControllableState } from './controllable.ts';
import { clampNumber } from './number-input.ts';

/** Adımın hâli. */
export type StepState = 'done' | 'current' | 'ahead';

/** Sırası verilen adımın hâli. */
export function stepState(index: number, current: number): StepState {
  if (index < current) return 'done';
  return index === current ? 'current' : 'ahead';
}

/** `useStepper` ayarları. Adımlar 0'dan sayılır. */
export interface StepperOptions {
  count: number;
  step?: number | undefined;
  defaultStep?: number | undefined;
  onStepChange?: ((step: number) => void) | undefined;
  /** Son adım da bitince. */
  onDone?: (() => void) | undefined;
}

/** Kurulum adımları. Geri dönmek serbesttir; bu bir kazanım değildir. */
export function useStepper(options: StepperOptions) {
  const { count, step: value, defaultStep = 0, onStepChange, onDone } = options;
  const [held, setHeld] = useControllableState({ value, defaultValue: defaultStep, onChange: onStepChange });
  const step = clampNumber(held, { min: 0, max: clampNumber(count, { min: 0 }) });
  const isDone = step >= count;
  return {
    step,
    isDone,
    canPrevious: step > 0,
    state: (index: number) => stepState(index, step),
    go: (to: number) => setHeld(Math.min(count, Math.max(0, to))),
    previous: () => setHeld(Math.max(0, step - 1)),
    next: () => {
      if (isDone) return;
      setHeld(step + 1);
      if (step + 1 >= count) onDone?.();
    },
  };
}
