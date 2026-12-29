import { useId } from 'react';
import { arrangeStamps, PassportPageTexts, useMessages, usePassportOpening, type PassportPageProps as CorePassportPageProps } from '@ds/core';
import { Heading } from '../Heading/Heading.tsx';
import { Text } from '../Text/Text.tsx';
import { Passport } from '../internal/passport.tsx';
import { useReducedMotion } from '../internal/reduced-motion.ts';
import type { WebProps } from '../internal/web-props.ts';

export interface PassportPageProps extends CorePassportPageProps, WebProps<HTMLElement> {}

export function PassportPage({ title, stamps, children, size = 'lg', ...page }: PassportPageProps) {
  const messages = useMessages(PassportPageTexts);
  const heading = useId();
  const count = stamps.filter(({ stamped }) => stamped).length;
  // Yeni damga sayfa yatışınca iner; o ana dek yeri boştur.
  const settled = usePassportOpening(useReducedMotion());
  // Elle basılan ve altında iş duran sayfada damgalar ikişerdir: yanına ya da altına ne gelirse gelsin izin yeri değişmez.
  const paired = !!children || stamps.some(({ mark }) => mark);
  return (
    <Passport
      {...page}
      size={size}
      stamps={paired ? arrangeStamps(stamps) : stamps}
      paired={paired}
      settled={settled}
      work={children}
      labelledBy={heading}
      head={
        <>
          <Heading level={2} id={heading}>
            {title}
          </Heading>
          <Text tone="soft">{count === 0 ? messages.empty : messages.count(count)}</Text>
        </>
      }
    />
  );
}
