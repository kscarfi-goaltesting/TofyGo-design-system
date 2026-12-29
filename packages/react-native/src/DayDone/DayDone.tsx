import { View } from 'react-native';
import { hasCharacter } from '@ds/brand';
import { DayDoneTexts, useMessages, type DayDoneProps as CoreDayDoneProps } from '@ds/core';
import { MoonStarsIcon } from '@ds/icons';
import { Button } from '../Button/Button.tsx';
import { Heading } from '../Heading/Heading.tsx';
import { Text } from '../Text/Text.tsx';
import { CharacterStage } from '../CharacterStage/CharacterStage.tsx';
import { useTokens } from '../AppProvider/context.ts';
import type { NativeProps } from '../internal/native-props.ts';
import { EmptyArt } from '../internal/empty-art.tsx';
import { StateScreen } from '../internal/state-screen.tsx';

export interface DayDoneProps extends CoreDayDoneProps, NativeProps {}

export function DayDone({ reason = 'day', title, description, actionLabel, onClose, testID, style, ref }: DayDoneProps) {
  const messages = useMessages(DayDoneTexts);
  const t = useTokens();
  return (
    <StateScreen
      ref={ref}
      testID={testID}
      style={style}
      tone="finale"
      figure={hasCharacter}
      art={hasCharacter ? <CharacterStage motion="rest" size="xl" /> : <EmptyArt icon={MoonStarsIcon} character={undefined} size="lg" />}
      action={
        <Button variant="accent" size="xl" fullWidth onPress={onClose}>
          {actionLabel ?? messages.action}
        </Button>
      }
    >
      <View style={{ gap: t.stateScreen.textGap, maxWidth: '100%' }}>
        <Heading level={1} align="center">
          {title ?? messages[reason]}
        </Heading>
        {description !== undefined && <Text align="center">{description}</Text>}
      </View>
    </StateScreen>
  );
}
