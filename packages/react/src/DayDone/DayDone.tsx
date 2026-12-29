import { useId } from 'react';
import { hasCharacter } from '@ds/brand';
import { DayDoneTexts, useMessages, type DayDoneProps as CoreDayDoneProps } from '@ds/core';
import { MoonStarsIcon } from '@ds/icons';
import { Button } from '../Button/Button.tsx';
import { Heading } from '../Heading/Heading.tsx';
import { Text } from '../Text/Text.tsx';
import { CharacterStage } from '../CharacterStage/CharacterStage.tsx';
import { EmptyArt } from '../internal/empty-art.tsx';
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
      tone="finale"
      labelledBy={titleId}
      figure={hasCharacter}
      art={hasCharacter ? <CharacterStage motion="rest" size="xl" /> : <EmptyArt icon={MoonStarsIcon} character={undefined} size="lg" />}
      action={
        <Button variant="accent" size="xl" fullWidth onPress={onClose}>
          {actionLabel ?? messages.action}
        </Button>
      }
    >
      <div className="ds-state-screen__text">
        <Heading level={1} align="center" id={titleId}>
          {title ?? messages[reason]}
        </Heading>
        {description && <Text align="center">{description}</Text>}
      </div>
    </StateScreen>
  );
}
