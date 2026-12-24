import type { CSSProperties } from 'react';
import { StepperTexts, stepState, useMessages, warnOnce, type StepperProps as CoreStepperProps } from '@tofygo/core';
import { CheckIcon } from '@tofygo/icons';
import { cx } from '../internal/cx.ts';
import { Mark } from '../internal/Mark.tsx';
import type { WebProps } from '../internal/web-props.ts';

export interface StepperProps extends CoreStepperProps, WebProps<HTMLOListElement> {}

export function Stepper({ label, steps, current, done, size = 'md', testID, className, id, ref }: StepperProps) {
  const messages = useMessages(StepperTexts);
  const found = steps.findIndex((step) => step.id === current);
  if (found === -1 && !done) warnOnce(`stepper:${current}`, `Stepper: "${current}" adımlar arasında yok.`);
  const at = done ? steps.length : Math.max(0, found);
  const shown = Math.min(at, steps.length - 1);
  return (
    <ol ref={ref} id={id} role="list" aria-label={label} className={cx('tg-stepper', className)} data-size={size} data-testid={testID} style={{ '--_count': steps.length, '--_lines': steps.length - 1 } as CSSProperties}>
      {steps.map((step, index) => {
        const state = stepState(index, at);
        return (
          <li key={step.id} className="tg-stepper__step" data-state={state} data-shown={index === shown || undefined} aria-current={state === 'current' ? 'step' : undefined} style={{ '--_at': index + 1 } as CSSProperties}>
            <span className="tg-stepper__rail" aria-hidden="true">
              <span className="tg-stepper__circle">
                <span className="tg-stepper__number">{index + 1}</span>
                <span className="tg-stepper__done tg-state" data-visible={state === 'done' || undefined} />
                <Mark icon={CheckIcon} visible={state === 'done'} className="tg-stepper__mark" />
              </span>
              {index < steps.length - 1 && (
                <span className="tg-stepper__line">
                  <span className="tg-stepper__fill" data-visible={state === 'done' || undefined} />
                </span>
              )}
            </span>
            <span className="tg-stepper__text">
              <span className="tg-stepper__position">{done ? messages.done : messages.position(index + 1, steps.length)}</span>
              <span className="tg-stepper__label">{step.label}</span>
              {step.description && <span className="tg-stepper__description">{step.description}</span>}
              {!done && <span className="tg-hidden">{messages[state]}</span>}
            </span>
          </li>
        );
      })}
    </ol>
  );
}
