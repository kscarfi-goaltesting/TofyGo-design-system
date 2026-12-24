import { useId } from 'react';
import { DayDoneTexts, useMessages, type DayDoneProps as CoreDayDoneProps } from '@tofygo/core';
import { Button } from '../Button/Button.tsx';
import { Heading } from '../Heading/Heading.tsx';
import { Text } from '../Text/Text.tsx';
import { TofyStage } from '../TofyStage/TofyStage.tsx';
import { StateScreen } from '../internal/state-screen.tsx';
import type { WebProps } from '../internal/web-props.ts';

export interface DayDoneProps extends CoreDayDoneProps, WebProps<HTMLElement> {}

export function DayDone({ reason = 'day', title, description, actionLabel, onClose, testID, className, id, ref }: DayDoneProps) {
  const messages = useMessages(DayDoneTexts);
  const titleId = useId();
  return (
    <StateScreen
      ref={ref}
      id={id}
      className={className}
      testID={testID}
      tone="night"
      paw="top-right"
      labelledBy={titleId}
      action={
        <Button variant="accent" fullWidth onPress={onClose}>
          {actionLabel ?? messages.action}
        </Button>
      }
    >
      <TofyStage motion="rest" size="xl" />
      <div className="tg-state-screen__text">
        <Heading level={1} align="center" id={titleId}>
          {title ?? messages[reason]}
        </Heading>
        {description && <Text align="center">{description}</Text>}
      </div>
    </StateScreen>
  );
}
