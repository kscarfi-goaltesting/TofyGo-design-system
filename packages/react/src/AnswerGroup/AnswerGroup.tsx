import { useId } from 'react';
import { AnswerGroupTexts, useAnswerFlow, useFresh, useMessages, type AnswerGroupProps as CoreAnswerGroupProps } from '@ds/core';
import { AnswerOption } from '../AnswerOption/AnswerOption.tsx';
import { cx } from '../internal/cx.ts';
import { useInterrupt } from '../internal/interrupt.ts';
import { KeyboardHint } from '../internal/keyboard-hint.tsx';
import { useRoving } from '../internal/roving.ts';
import type { WebProps } from '../internal/web-props.ts';

export interface AnswerGroupProps extends CoreAnswerGroupProps, WebProps<HTMLDivElement> {}

export function AnswerGroup({ label, lang = 'en', options, flow: shared, onChoose, onResult, answer, hasHint, hintAfter, revealAfter, layout = 'list', size, testID, className, id, ref }: AnswerGroupProps) {
  const messages = useMessages(AnswerGroupTexts);
  const keyboardId = useId();
  const own = useAnswerFlow({ answer, hasHint, hintAfter, revealAfter, onChoose, onResult });
  const flow = shared ?? own;
  const states = options.map((option) => flow.option(option.value));
  // Soru değişince şıklar yeniden doğar ve birlikte belirir: önceki sorunun rengi yeni şıkkın üstünde sönmez.
  const [turn, fresh] = useFresh([label, ...options.map((option) => option.value).sort()].join('|'));
  const anyOpen = states.some((state) => state.isOpen);
  // Ok tuşu yalnızca odağı taşır; cevap Boşluk, Enter ya da dokunuştur. Soru bitince bütün şıklar yeniden gezilir.
  const roving = useRoving({ count: options.length, isDisabled: (index) => anyOpen && !states[index]?.isOpen });
  useInterrupt(flow.feedback !== null && !flow.settled, flow.settle);

  return (
    <div
      ref={ref}
      id={id}
      className={cx('ds-answer-group', 'ds-wide', className)}
      role="radiogroup"
      lang={lang}
      aria-label={label}
      aria-describedby={keyboardId}
      data-size={size}
      data-layout={layout}
      data-count={options.length}
      data-fresh={fresh}
      data-settled={(flow.feedback !== null && flow.settled) || undefined}
      data-testid={testID}
      onKeyDown={roving.onKeyDown}
    >
      {options.map((option, index) => (
        <AnswerOption key={`${turn}|${option.value}`} {...option} {...roving.item(index)} size={size} layout={layout} status={states[index]?.status} onChoose={states[index]?.isOpen ? flow.choose : undefined} />
      ))}
      <KeyboardHint id={keyboardId} quiet={!anyOpen || flow.feedback !== null}>
        {messages.keyboard}
      </KeyboardHint>
    </div>
  );
}
