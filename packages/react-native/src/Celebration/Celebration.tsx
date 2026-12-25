import { useEffect, useEffectEvent, useRef, useState, type ReactNode } from 'react';
import { StyleSheet, useWindowDimensions, View, type HostInstance } from 'react-native';
import Animated from 'react-native-reanimated';
import { hasCharacter } from '@ds/brand';
import { celebrationDuration, celebrationTimeline, celebrationMotion, CelebrationTexts, isCharacterPose, PlayerContext, useCelebrationTimeline, useMessages, useMoment, type CelebrationProps as CoreCelebrationProps } from '@ds/core';
import { InkIcon } from '@ds/icons';
import { characterFrame, characterMotions } from '@ds/motion';
import type { Tokens } from '@ds/tokens/native';
import { Button } from '../Button/Button.tsx';
import { Heading } from '../Heading/Heading.tsx';
import { Icon } from '../Icon/Icon.tsx';
import { Stamp } from '../Stamp/Stamp.tsx';
import { TaskStars } from '../TaskStars/TaskStars.tsx';
import { Text } from '../Text/Text.tsx';
import { useReducedMotion, useTokens } from '../AppProvider/context.ts';
import { CharacterStage } from '../CharacterStage/CharacterStage.tsx';
import { useFocusWhenSeen } from '../internal/announce.ts';
import { useRowItem } from '../internal/container.tsx';
import { usePlaying } from '../internal/playing.ts';
import { animate, fade, rise, type Keyframes } from '../internal/motion.ts';
import type { NativeProps } from '../internal/native-props.ts';
import { EmblemPrint } from '../internal/emblem.tsx';
import { StateScreen } from '../internal/state-screen.tsx';
import { fromTokens } from '../internal/styles.ts';
import { stampIn } from '../internal/word-face.tsx';

export interface CelebrationProps extends CoreCelebrationProps, NativeProps {}

export function Celebration(props: CelebrationProps) {
  // Yeni görev ya da yeni şehir yeni bir kutlamadır: baştan oynar.
  return <Show key={`${props.kind}|${props.taskNumber}|${props.city}`} {...props} />;
}

const percent = (part: number) => `${part * 100}%` as const;
const inkRise = fromTokens((t: Tokens) => rise(t.offset.enter));

function Show({ kind, title, stars, city, ink, taskNumber, actionLabel, onAction, testID, style, ref }: CelebrationProps) {
  const messages = useMessages(CelebrationTexts);
  const moment = useMoment();
  const t = useTokens();
  const token = t.celebration;
  const { height: screen } = useWindowDimensions();
  const side = Math.min(token.stamp, token.tallest * screen);
  const reduced = useReducedMotion();
  const rowItem = useRowItem();
  const heading = useRef<HostInstance>(null);
  const isCity = kind === 'city';
  const size = isCity ? 'lg' : 'xl';
  const tone = isCity ? 'record' : 'brand';
  const motion = celebrationMotion(kind, taskNumber);
  const { playing } = usePlaying(reduced ? null : 'show', celebrationDuration(kind));
  const cheer = () => moment(isCity ? 'city-done' : 'task-done');
  const past = useCelebrationTimeline(celebrationTimeline(motion, hasCharacter ? characterMotions[motion].cues[0] : undefined, stars ?? 0), playing, cheer);
  // Damga basılana kadar karakter nefes alır. Zıplar, sonra şehrin eşyasıyla durur.
  const waits = isCity && !past('first');
  const souvenir = isCity && city && isCharacterPose(city) ? city : undefined;

  const open = useEffectEvent(() => {
    if (reduced) cheer();
  });
  useEffect(() => open(), []);
  // Atlanan kutlamanın ezgisi de susar.
  const hush = useEffectEvent(() => {
    if (!reduced) moment(null);
  });
  useEffect(() => {
    if (!playing) hush();
  }, [playing]);
  // Başlık sırası gelene kadar saydamdır. İmleç ona belirince geçer; bir dokunuş sahneyi atlarsa o an.
  useFocusWhenSeen(heading, past('title'), t.motion.fade.duration);

  return (
    <Animated.View ref={ref} testID={testID} style={[styles.screen, { backgroundColor: t.tone[tone].surface }, rowItem, reduced && animate([fade, t.motion.reduced]), style]}>
      <GiantEmblem left={isCity} color={t.tone[tone].emblem} playing={playing} />
      <StateScreen
        tone={tone}
        width="default"
        style={styles.clear}
        action={
          // Yıldızlar sarıdır; ikinci bir sarı alan olmasın diye buton ana rengindedir.
          <Button fullWidth onPress={onAction}>
            {actionLabel ?? messages.action}
          </Button>
        }
      >
        {/* Şehirde damga sahnenin tamamıdır. Karakter bir adım önünde, köşesinde durur ve onunla birlikte küçülür. */}
        <View style={isCity ? { width: '100%', maxWidth: side, paddingBottom: percent(token.below) } : styles.scene}>
          {/* Damganın tok sesi de karakterin ıslığı da ezginin içindedir: ikisi ayrıca ses istemez. */}
          <PlayerContext value={null}>
            {isCity && city && <Stamp city={city} size="xl" state={past('stamp') ? 'stamped' : 'empty'} animated={playing} style={styles.stamp} />}
            {hasCharacter && (
              <View style={isCity ? { position: 'absolute', width: percent(token.character), right: percent(-token.aside), bottom: percent((-characterFrame.bottom * token.character) / (1 + token.below)) } : undefined}>
                {/* Şehirde karakter damgayı bekler, sonra zıplar. Kutlama bitince sevinçli kare kalır. */}
                {playing || reduced ? <CharacterStage motion={waits ? 'breathe' : motion} pose={waits ? undefined : souvenir} size={size} /> : <CharacterStage motion="correct" pose={souvenir} size={size} paused />}
              </View>
            )}
          </PlayerContext>
        </View>
        {!isCity && stars && (
          <Part shown={past('first')}>
            <TaskStars key={past('first') ? 'shown' : 'wait'} value={stars} size="lg" animated={playing && past('first')} />
          </Part>
        )}
        <View style={[styles.text, { gap: t.stateScreen.textGap }]}>
          {/* Başlık sayfaya basılır: eğik gelir, düz oturur. */}
          <Part shown={past('title')} motion={playing && animate([stampIn(t), t.motion.place], [fade, t.motion.fade])}>
            <Heading ref={heading} level={1} align="center">
              {title}
            </Heading>
          </Part>
          {ink !== undefined && ink > 0 && (
            <Part shown={past('ink')} motion={playing && animate([inkRise(t), t.motion.open], [fade, t.motion.fade])}>
              <View style={[styles.ink, { gap: t.space.xs }]}>
                <Icon icon={InkIcon} />
                <Text strong>{messages.ink(ink)}</Text>
              </View>
            </Part>
          )}
        </View>
      </StateScreen>
    </Animated.View>
  );
}

/** Yeri baştan ayrılır: gelince hiçbir şey kaymaz. */
const Part = ({ shown, motion, children }: { shown: boolean; motion?: ReturnType<typeof animate> | false; children: ReactNode }) => (
  <Animated.View style={[styles.part, { opacity: shown ? 1 : 0 }, shown && motion]}>{children}</Animated.View>
);

const settle = fromTokens((t: Tokens): Record<'left' | 'right', Keyframes> => {
  const from = (side: number) => ({ from: { transform: [{ rotate: `${side * t.tilt.emblem * 2.5}deg` }, { scale: t.scale.pressed }] }, to: { transform: [{ rotate: `${side * t.tilt.emblem}deg` }, { scale: 1 }] } });
  return { left: from(1), right: from(-1) };
});

/** Tek dev iz: ilk karede köşededir, birkaç derece dönerek yerleşir. */
function GiantEmblem({ left, color, playing }: { left: boolean; color: string; playing: boolean }) {
  const t = useTokens();
  const [box, setBox] = useState({ width: 0, height: 0 });
  const side = Math.min(box.width, box.height);
  const place = left ? 'left' : 'right';
  return (
    <View aria-hidden onLayout={({ nativeEvent: { layout } }) => setBox({ width: layout.width, height: layout.height })} style={styles.emblem}>
      {side > 0 && (
        <Animated.View style={[styles.print, { top: side * -0.22, [place]: side * -0.34, transform: [{ rotate: `${left ? t.tilt.emblem : -t.tilt.emblem}deg` }, { scale: 1 }] }, playing && animate([settle(t)[place], t.motion.place])]}>
          <EmblemPrint size={side * (box.width >= t.breakpoint.md ? 0.9 : 1.2)} color={color} />
        </Animated.View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  // 320 px telefonda karakter karesinin saydam payı ekrandan taşar.
  screen: { flexGrow: 1, width: '100%', overflow: 'hidden' },
  clear: { backgroundColor: 'transparent' },
  emblem: { ...StyleSheet.absoluteFill, overflow: 'hidden', pointerEvents: 'none' },
  print: { position: 'absolute' },
  scene: { flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'center' },
  stamp: { width: '100%' },
  part: { maxWidth: '100%', alignItems: 'center' },
  text: { alignItems: 'center' },
  ink: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
});
