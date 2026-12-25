import { use, useRef } from 'react';
import { StyleSheet, View, type HostInstance } from 'react-native';
import Animated from 'react-native-reanimated';
import { hasCharacter } from '@ds/brand';
import { HintButtonTexts, SpeechBubbleTexts, timing, useDisclosure, useMessages, usePresence, type HintButtonProps as CoreHintButtonProps } from '@ds/core';
import { LightbulbIcon } from '@ds/icons';
import { Button } from '../Button/Button.tsx';
import { SpeechBubble } from '../SpeechBubble/SpeechBubble.tsx';
import { CharacterStage } from '../CharacterStage/CharacterStage.tsx';
import { useTokens } from '../AppProvider/context.ts';
import { useAnnounce } from '../internal/announce.ts';
import { RowContext, useRowItem } from '../internal/container.tsx';
import { animate, fade, fadeOut } from '../internal/motion.ts';
import type { NativeProps } from '../internal/native-props.ts';
import { RevealContext } from '../internal/screen.ts';

export interface HintButtonProps extends CoreHintButtonProps, NativeProps {}

export function HintButton({ hint, open, defaultOpen, onOpenChange, size = 'md', disabled, testID, style, ref }: HintButtonProps) {
  const speechBubbleMessages = useMessages(SpeechBubbleTexts);
  const messages = useMessages(HintButtonTexts);
  const t = useTokens();
  const rowItem = useRowItem();
  const { isOpen, toggle } = useDisclosure({ open, defaultOpen, onOpenChange });
  const { phase, isMounted } = usePresence(isOpen, timing.close);
  const { trim } = t.hintButton;
  const closing = phase === 'closing';
  const reveal = use(RevealContext);
  const bubble = useRef<HostInstance>(null);
  // Çubuktaki "Show a hint" ipucunu açık getirir: gelir gelmez de söylenir.
  useAnnounce(isOpen ? `${speechBubbleMessages.says} ${hint}` : undefined, useRef(true));
  return (
    <View style={[styles.box, { gap: t.hintButton.gap }, rowItem, style]}>
      <Button ref={ref} testID={testID} variant="secondary" size={size} icon={LightbulbIcon} onPress={toggle} disabled={disabled}>
        {isOpen ? messages.hide : messages.show}
      </Button>
      {isMounted && (
        <Animated.View ref={bubble} onLayout={() => isOpen && reveal?.(bubble.current)} aria-hidden={closing} style={[styles.hint, animate(closing ? [fadeOut, t.motion.close] : [fade, t.motion.fade])]}>
          {hasCharacter && <CharacterStage motion="think" alt="" style={{ marginVertical: -trim.block, marginHorizontal: -trim.inline, flexShrink: 0 }} />}
          <RowContext value>
            <SpeechBubble size={size} lang="en">
              {hint}
            </SpeechBubble>
          </RowContext>
        </Animated.View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  box: { alignItems: 'flex-start' },
  hint: { flexDirection: 'row', alignItems: 'center', maxWidth: '100%' },
});
