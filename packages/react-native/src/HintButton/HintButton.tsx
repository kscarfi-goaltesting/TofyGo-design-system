import { use, useRef } from 'react';
import { StyleSheet, View, type HostInstance } from 'react-native';
import Animated from 'react-native-reanimated';
import { hasCharacter } from '@ds/brand';
import { HintButtonTexts, PlayerContext, SpeechBubbleTexts, timing, useDisclosure, useMessages, usePresence, type HintButtonProps as CoreHintButtonProps } from '@ds/core';
import { LightbulbIcon } from '@ds/icons';
import { characterMotions } from '@ds/motion';
import { Button } from '../Button/Button.tsx';
import { SpeechBubble } from '../SpeechBubble/SpeechBubble.tsx';
import { CharacterStage } from '../CharacterStage/CharacterStage.tsx';
import { useTokens } from '../AppProvider/context.ts';
import { useAnnounce } from '../internal/announce.ts';
import { RowContext, useRowItem, useShort } from '../internal/container.tsx';
import { animate, fade, fadeOut } from '../internal/motion.ts';
import type { NativeProps } from '../internal/native-props.ts';
import { useTight } from '../internal/room.tsx';
import { RevealContext } from '../internal/screen.ts';
import { useWordWidth, wordOrBelow } from '../internal/word-width.ts';

export interface HintButtonProps extends CoreHintButtonProps, NativeProps {}

export function HintButton({ hint, open, defaultOpen, onOpenChange, size = 'md', disabled, testID, style, ref }: HintButtonProps) {
  const speechBubbleMessages = useMessages(SpeechBubbleTexts);
  const messages = useMessages(HintButtonTexts);
  const t = useTokens();
  const { isOpen, toggle } = useDisclosure({ open, defaultOpen, onOpenChange });
  const { phase, isMounted } = usePresence(isOpen, timing.close);
  // Yan yana dizide buton yazısını korur; açılınca yer isteyen balondur, o daralır.
  const rowItem = useRowItem(!isMounted);
  // Yatay telefon: karakter en küçük boyuna iner, ipucu sorunun altında ekrana sığar.
  const side = t.characterStage.size[useShort() ? 'sm' : 'md'];
  const trim = hasCharacter && characterMotions.think.trim;
  const closing = phase === 'closing';
  const { type, paddingInline } = t.speechBubble;
  const least = useWordWidth()(hint, type[size]) + 2 * paddingInline[size];
  const { tight, probe } = useTight(least);
  const reveal = use(RevealContext);
  const bubble = useRef<HostInstance>(null);
  // Çubuktaki "Show a hint" ipucunu açık getirir: gelir gelmez de söylenir.
  useAnnounce(isOpen ? `${speechBubbleMessages.says} ${hint}` : undefined, useRef(true));
  return (
    <View style={[styles.box, { gap: t.hintButton.gap }, rowItem, style]}>
      <Button ref={ref} testID={testID} variant="secondary" size={size} icon={LightbulbIcon} moment={isOpen ? 'tap' : 'hint'} onPress={toggle} disabled={disabled}>
        {isOpen ? messages.hide : messages.show}
      </Button>
      {isMounted && (
        <Animated.View ref={bubble} onLayout={() => isOpen && reveal?.(bubble.current)} aria-hidden={closing} style={[styles.hint, tight && styles.wrap, animate(closing ? [fadeOut, t.motion.close] : [fade, t.motion.fade])]}>
          {/* İpucunun sesi çalar, karakter susar. */}
          <PlayerContext value={null}>{trim && <CharacterStage motion="think" alt="" style={{ marginTop: -side * trim.top, marginBottom: -side * trim.bottom, marginLeft: -side * trim.start, marginRight: t.hintButton.beside - side * trim.end, flexShrink: 0, width: side }} />}</PlayerContext>
          {/* Uzun kelime karakterin yanına sığmıyorsa balon altına iner. */}
          <View style={tight ? wordOrBelow(least) : styles.bubble}>
            {probe}
            <RowContext value={false}>
              <SpeechBubble size={size} lang="en">
                {hint}
              </SpeechBubble>
            </RowContext>
          </View>
        </Animated.View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  box: { alignItems: 'flex-start' },
  hint: { flexDirection: 'row', alignItems: 'center', maxWidth: '100%' },
  wrap: { flexWrap: 'wrap', alignSelf: 'stretch' },
  bubble: { flexShrink: 1 },
});
