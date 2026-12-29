import { textSizes, textTones } from '@ds/core';
import { Text, type TextProps } from '@ds/react';
import { spec } from '../spec.ts';

export default spec({
  axes: { size: ['body', ...textSizes.filter((size) => size !== 'body')], tone: textTones, strong: [false, true], align: ['start', 'center', 'end'] },
  // Ötekiler zaten kalındır.
  only: ({ size, strong }) => !strong || size === 'body' || size === 'helper',
  text: { children: 'Which word do you hear?' },
  width: 320,
  draw: ({ children, ...props }) => <Text {...(props as Omit<TextProps, 'children'>)}>{children as string}</Text>,
});
