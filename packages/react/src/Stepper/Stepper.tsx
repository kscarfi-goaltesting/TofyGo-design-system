import type { CSSProperties } from 'react';
import { StepperTexts, stepState, useMessages, warnOnce, type StepperProps as CoreStepperProps } from '@ds/core';
import { CheckIcon } from '@ds/icons';
import { cx } from '../internal/cx.ts';
import { Mark } from '../internal/Mark.tsx';
import type { WebProps } from '../internal/web-props.ts';

export interface StepperProps extends CoreStepperProps, WebProps<HTMLOListElement> {}

export function Stepper({ label, steps, current, done, orientation = 'horizontal', size = 'md', testID, className, id, ref }: StepperProps) {
  const messages = useMessages(StepperTexts);
  const found = steps.findIndex((step) => step.id === current);
  warnOnce(found === -1 && !done && `stepper:${current}`, `Stepper: "${current}" adımlar arasında yok.`);
  const at = done ? steps.length : Math.max(0, found);
  const shown = Math.min(at, steps.length - 1);
  return (
    <div className={cx('ds-stepper', 'ds-wide', className)} data-size={size} data-orientation={orientation}>
      <ol ref={ref} id={id} role="list" aria-label={label} className="ds-stepper__steps" data-testid={testID} style={{ '--_count': steps.length, '--_lines': steps.length - 1 } as CSSProperties}>
        {steps.map((step, index) => {
          const state = stepState(index, at);
          return (
            <li key={step.id} className="ds-stepper__step" data-state={state} data-shown={index === shown || undefined} aria-current={state === 'current' ? 'step' : undefined} style={{ '--_at': index + 1 } as CSSProperties}>
              <span className="ds-stepper__rail" aria-hidden="true">
                <span className="ds-stepper__circle">
                  <span className="ds-stepper__number">{index + 1}</span>
                  <span className="ds-stepper__done ds-state" data-visible={state === 'done' || undefined} />
                  <Mark icon={CheckIcon} visible={state === 'done'} className="ds-stepper__mark" />
                </span>
                {index < steps.length - 1 && (
                  <span className="ds-stepper__line">
                    <span className="ds-stepper__fill" data-visible={state === 'done' || undefined} />
                  </span>
                )}
              </span>
              <span className="ds-stepper__text">
                <span className="ds-stepper__position">{done ? messages.done : messages.position(index + 1, steps.length)}</span>
                <span className="ds-stepper__label">{step.label}</span>
                {step.description && <span className="ds-stepper__description">{step.description}</span>}
                {!done && <span className="ds-hidden">{messages[state]}</span>}
              </span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
