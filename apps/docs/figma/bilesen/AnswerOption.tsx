import { answerOptionSizes, answerOptionStatuses } from '@ds/core';
import { AnswerOption, type AnswerOptionProps } from '@ds/react';
import { spec } from '../spec.ts';

export default spec({
  axes: { status: answerOptionStatuses, size: answerOptionSizes, layout: ['list', 'grid'] },
  states: ['hover', 'pressed', 'focus'],
  interactive: ({ status }) => status === 'idle',
  text: { label: 'apple' },
  arts: { word: { name: 'word/apple', optional: true } },
  width: ({ layout }) => (layout === 'grid' ? 165 : 342),
  height: ({ size }) => (size === 'fill' ? 200 : undefined),
  copy: (el) => ({ text: { label: el.querySelector('.ds-answer-option__label')!.textContent!.trim() } }),
  draw: ({ label, state: _, ...props }) => <AnswerOption {...(props as Pick<AnswerOptionProps, 'size'>)} value="apple" label={label as string} word="apple" onChoose={() => {}} />,
});
