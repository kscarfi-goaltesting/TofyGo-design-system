import { use, useEffectEvent, useLayoutEffect, useState } from 'react';
import { I18nManager, StyleSheet, useWindowDimensions, type HostInstance } from 'react-native';
import Animated from 'react-native-reanimated';
import { hasCharacter } from '@ds/brand';
import { CharacterHoldContext, PlayerContext, roomBeside, timing, usePresence, type BesideOptions, type SpeechPhase } from '@ds/core';
import { characterMotions } from '@ds/motion';
import { useApp, useTokens } from '../AppProvider/context.ts';
import { CharacterStage } from '../CharacterStage/CharacterStage.tsx';
import { animate, fade, fadeOut, rise } from './motion.ts';
import { fromTokens } from './styles.ts';

export interface ListeningCharacterProps {
  phase: SpeechPhase;
  /** Mikrofonun sahnesi: buton ortasındadır, en yüksek seste halka bu kutuyu doldurur. */
  stage: HostInstance | null;
  /** Mikrofonun çapı. */
  side: number;
}

const arrive = fromTokens((t) => rise(t.offset.enter));

/** Çocuk konuşurken mikrofonun yanında dinleyen karakter. Yetişkin ekranında ve karakteri olmayan markada yoktur. */
export function ListeningCharacter(props: ListeningCharacterProps) {
  const { audience } = useApp();
  return hasCharacter && audience === 'child' ? <Listener {...props} /> : null;
}

function Listener({ phase, stage, side }: ListeningCharacterProps) {
  const t = useTokens();
  // Söz duyulunca renkle aynı sürede söner: çubuktaki karakter geldiğinde burada kimse yoktur.
  const { isMounted, phase: presence } = usePresence(phase === 'listening' || phase === 'processing', timing.answerColor);
  const { top, end, bottom, start } = characterMotions.listen.trim;
  const { ringFull, character } = t.speakButton;
  const across = 1 - start - end;
  const inset = (side * (ringFull - 1)) / 2;
  const room = useRoom(stage, phase === 'asking' || isMounted, { ...character, inset, ratio: (1 - top - bottom) / across, most: t.characterStage.size.lg * across });
  const isHeld = use(CharacterHoldContext);
  if (!isMounted || room === 0) return null;
  // Karenin saydam payı figüre kalan ene eklenir: ayaklar mikrofonun altıyla bir hizada, gövde onun yanındadır.
  const square = room / across;
  const leaves = presence === 'closing';
  return (
    <Animated.View
      aria-hidden
      style={[
        styles.character,
        { width: square, bottom: inset - square * bottom, end: inset + side + character.gap - square * end },
        leaves ? animate([fadeOut, t.motion.state]) : animate([arrive(t), t.motion.open], [fade, t.motion.fade]),
      ]}
    >
      {/* Giderken sahnesini bırakır: aynı anda tek karakter oynar. Kayıt sürerken susar. */}
      <CharacterHoldContext value={isHeld || leaves}>
        <PlayerContext value={null}>
          <CharacterStage motion="listen" size="lg" alt="" style={styles.stage} />
        </PlayerContext>
      </CharacterHoldContext>
    </Animated.View>
  );
}

/** Figüre mikrofonun yanında kalan en. Ekrana çizilmeden ölçülür, ekran dönünce ve yazı büyüyünce yenilenir. */
function useRoom(box: HostInstance | null, on: boolean, options: Omit<BesideOptions, 'screen'>): number {
  const { width, height, fontScale } = useWindowDimensions();
  const [room, setRoom] = useState(0);
  const measure = useEffectEvent(() => {
    // Ölçü bilmeyen ortamda karakter gelmez: bir yazının üstüne gelebilirdi.
    if (box && 'getBoundingClientRect' in box) setRoom(roomBeside(box, { ...options, screen: width, rtl: I18nManager.isRTL }));
  });
  useLayoutEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- kalan yer ancak yerleşince ölçülür; ekrana verilmeden bilinir
    if (on) measure();
  }, [box, on, width, height, fontScale]);
  return room;
}

const styles = StyleSheet.create({
  character: { position: 'absolute', pointerEvents: 'none' },
  stage: { width: '100%' },
});
