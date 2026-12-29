import { useEffect, useEffectEvent, useRef, type ReactNode } from 'react';
import { StyleSheet, useWindowDimensions, View, type HostInstance } from 'react-native';
import Animated from 'react-native-reanimated';
import { hasCharacter } from '@ds/brand';
import { celebrationDuration, celebrationTimeline, celebrationMotion, CelebrationTexts, isCharacterPose, PlayerContext, useCelebrationTimeline, useHeldMoment, useMessages, useMoment, type CelebrationProps as CoreCelebrationProps } from '@ds/core';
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
import { useAtLeast, useRowItem, useShort } from '../internal/container.tsx';
import { usePlaying } from '../internal/playing.ts';
import { animate, fade, rise } from '../internal/motion.ts';
import type { NativeProps } from '../internal/native-props.ts';
import { SceneContext } from '../internal/scene.ts';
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
  const short = useShort();
  const size = useAtLeast('md') ? 'wide' : 'narrow';
  // Damga ile karakter birlikte ortalanır: sahne, damganın eni ile karakterin yanından taşan kısmıdır.
  const pair = 1 + token.beside[size];
  const figure = token.character[size];
  // Yatay telefonda damga cümlenin yanındadır: enini satırdan değil ekranın boyundan alır.
  const widest = pair * Math.min(token.stamp[size], token.tallest[short ? 'short' : size] * screen);
  const reduced = useReducedMotion();
  const rowItem = useRowItem();
  const heading = useRef<HostInstance>(null);
  const isCity = kind === 'city';
  const tone = isCity ? 'record' : 'brand';
  const motion = celebrationMotion(kind, taskNumber);
  // Kutlama bitince sevinçli kare kalır. Damgada bu onun kendi duran karesidir: bastığı iz silinmez.
  const last = motion === 'stamp' ? motion : 'correct';
  // Son doğru cevabın sesi sürüyorsa sahne onun bitmesini bekler: hareket ezgisinden önce başlamaz.
  const held = useHeldMoment(isCity ? 'city-done' : 'task-done');
  const { playing: runs } = usePlaying(held ? null : 'show', celebrationDuration(kind));
  const playing = runs && !reduced;
  const cheer = () => moment(isCity ? 'city-done' : 'task-done');
  const arrived = useCelebrationTimeline(celebrationTimeline(motion, hasCharacter ? characterMotions[motion].cues[0] : undefined, stars ?? 0), playing, cheer);
  const past = (step: Parameters<typeof arrived>[0]) => !held && arrived(step);
  // Sırası gelene ve damga basılana kadar karakter nefes alır. Zıplar, sonra şehrin eşyasıyla durur.
  const waits = held || (isCity && !past('first'));
  const souvenir = isCity && city && isCharacterPose(city) ? city : undefined;
  // Şehirde karakterin boyunu damga verir: kutusunu doldurur, sahnenin kendi `lg` boyunda kalmaz.
  const sized = isCity ? ({ size: 'lg', style: styles.fitted } as const) : ({ size: 'xl' } as const);

  // Azaltılmış harekette sahne baştan tamamdır, ezgi hemen başlar. Atlanan ya da ekrandan kalkan kutlamanın ezgisi de susar.
  const begin = useEffectEvent(() => {
    if (reduced) cheer();
  });
  const hush = useEffectEvent(() => {
    moment(null);
  });
  useEffect(() => {
    if (!runs) return;
    begin();
    return () => hush();
  }, [runs]);
  // Başlık sırası gelene kadar saydamdır. İmleç ona belirince geçer; bir dokunuş sahneyi atlarsa o an.
  useFocusWhenSeen(heading, past('title'), t.motion.fade.duration);

  return (
    <Animated.View ref={ref} testID={testID} style={[styles.screen, { backgroundColor: t.tone[tone].surface }, rowItem, reduced && animate([fade, t.motion.reduced]), style]}>
      <StateScreen
        tone={tone}
        width="default"
        style={styles.clear}
        figure={hasCharacter && !isCity}
        art={
          // Şehirde karakter damganın bir adım önünde, köşesinde durur ve onunla birlikte küçülür.
          <View style={isCity ? (short ? { width: widest } : { width: '100%', maxWidth: widest }) : styles.scene}>
            {/* Damganın tok sesi de karakterin ıslığı da ezginin içindedir: ikisi ayrıca ses istemez. */}
            <PlayerContext value={null}>
              {isCity && city && <Stamp city={city} size="xl" state={past('stamp') ? 'stamped' : 'empty'} animated={playing} style={{ width: percent(1 / pair), marginBottom: percent(token.below / pair) }} />}
              {hasCharacter && (
                <View style={isCity ? { position: 'absolute', width: percent(figure / pair), right: percent((-characterFrame.inline * figure) / pair), bottom: percent((-characterFrame.bottom * figure) / (1 + token.below)) } : undefined}>
                  {/* Nefes de sonda kalan kare de damgadaki ya da zıplamadaki karakterin boyundadır. */}
                  <SceneContext value={motion}>
                    {playing || reduced || held ? <CharacterStage motion={waits ? 'breathe' : motion} pose={waits ? undefined : souvenir} {...sized} /> : <CharacterStage motion={last} pose={souvenir} {...sized} paused />}
                  </SceneContext>
                </View>
              )}
            </PlayerContext>
          </View>
        }
        action={
          // Yıldızlar sarıdır; ikinci bir sarı alan olmasın diye buton ana rengindedir.
          <Button fullWidth onPress={onAction}>
            {actionLabel ?? messages.action}
          </Button>
        }
      >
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

const styles = StyleSheet.create({
  // 320 px telefonda karakter karesinin saydam payı ekrandan taşar.
  screen: { flexGrow: 1, width: '100%', overflow: 'hidden' },
  clear: { backgroundColor: 'transparent' },
  scene: { flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'center' },
  fitted: { width: '100%' },
  part: { maxWidth: '100%', alignItems: 'center' },
  text: { alignItems: 'center' },
  ink: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
});
