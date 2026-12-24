import { View } from 'react-native';
import { DayDoneTexts, useMessages, type DayDoneProps as CoreDayDoneProps } from '@tofygo/core';
import { Button } from '../Button/Button.tsx';
import { Heading } from '../Heading/Heading.tsx';
import { Text } from '../Text/Text.tsx';
import { TofyStage } from '../TofyStage/TofyStage.tsx';
import { useTokens } from '../TofyProvider/context.ts';
import type { NativeProps } from '../internal/native-props.ts';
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
      tone="night"
      paw="top-right"
      action={
        <Button variant="accent" fullWidth onPress={onClose}>
          {actionLabel ?? messages.action}
        </Button>
      }
    >
      <TofyStage motion="rest" size="lg" />
      <View style={{ gap: t.stateScreen.textGap, maxWidth: '100%' }}>
        <Heading level={1} align="center">
          {title ?? messages[reason]}
        </Heading>
        {description !== undefined && <Text align="center">{description}</Text>}
      </View>
    </StateScreen>
  );
}
