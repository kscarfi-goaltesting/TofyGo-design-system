import { useEffect, useEffectEvent, useId, useRef } from 'react';
import { loadPrintedStamp } from '@ds/art';
import { hasCharacter } from '@ds/brand';
import { characterMotions, loadCharacterMotion, loadCharacterStill } from '@ds/motion';
import { celebrationDuration, celebrationTimeline, celebrationMotion, CelebrationTexts, isCharacterPose, PlayerContext, useCelebrationTimeline, useHeldMoment, useMessages, useMoment, type CelebrationProps as CoreCelebrationProps } from '@ds/core';
import { InkIcon } from '@ds/icons';
import { Button } from '../Button/Button.tsx';
import { Heading } from '../Heading/Heading.tsx';
import { Icon } from '../Icon/Icon.tsx';
import { Stamp } from '../Stamp/Stamp.tsx';
import { TaskStars } from '../TaskStars/TaskStars.tsx';
import { Text } from '../Text/Text.tsx';
import { CharacterStage } from '../CharacterStage/CharacterStage.tsx';
import { frame } from '../internal/character-trim.ts';
import { cx } from '../internal/cx.ts';
import { usePlaying } from '../internal/playing.ts';
import { EmblemGlyph } from '../internal/emblem.tsx';
import { useReducedMotion } from '../internal/reduced-motion.ts';
import { SceneContext } from '../internal/scene.ts';
import { StateScreen } from '../internal/state-screen.tsx';
import type { WebProps } from '../internal/web-props.ts';

export interface CelebrationProps extends CoreCelebrationProps, WebProps<HTMLElement> {}

export function Celebration(props: CelebrationProps) {
  // Yeni görev ya da yeni şehir yeni bir kutlamadır: baştan oynar.
  return <Show key={`${props.kind}|${props.taskNumber}|${props.city}`} {...props} />;
}

function Show({ kind, title, stars, city, ink, taskNumber, actionLabel, onAction, testID, className, id, ref }: CelebrationProps) {
  const messages = useMessages(CelebrationTexts);
  const moment = useMoment();
  const reduced = useReducedMotion();
  const titleId = useId();
  const heading = useRef<HTMLDivElement>(null);
  const isCity = kind === 'city';
  const size = isCity ? 'lg' : 'xl';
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

  // Damga, zıplama ve sonda kalan kare vaktini bekler: çizimleri önden gelir.
  useEffect(() => {
    if (isCity && city) void loadPrintedStamp(city);
    if (!hasCharacter) return;
    if (isCity) void loadCharacterMotion('jump');
    void loadCharacterStill(last);
  }, [isCity, city, last]);
  const open = useEffectEvent(() => {
    const goal = heading.current?.querySelector('h1');
    if (!goal || goal.closest('section')?.contains(document.activeElement)) return;
    goal.setAttribute('tabindex', '-1');
    goal.focus({ preventScroll: true });
  });
  useEffect(() => open(), []);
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

  return (
    <StateScreen
      ref={ref}
      id={id}
      testID={testID}
      className={cx('ds-celebration', reduced && 'ds-celebration-still', className)}
      tone={isCity ? 'record' : 'brand'}
      width="default"
      labelledBy={titleId}
      art={
        <div className="ds-celebration__scene" data-kind={kind}>
          {/* Damganın tok sesi de karakterin ıslığı da ezginin içindedir: ikisi ayrıca ses istemez. */}
          <PlayerContext value={null}>
            {isCity && city && <Stamp city={city} size="xl" state={past('stamp') ? 'stamped' : 'empty'} animated={playing} />}
            {hasCharacter && (
              <div className="ds-celebration__character" style={frame}>
                {/* Nefes de sonda kalan kare de damgadaki ya da zıplamadaki karakterin boyundadır. */}
                <SceneContext value={motion}>
                  {playing || reduced || held ? <CharacterStage motion={waits ? 'breathe' : motion} pose={waits ? undefined : souvenir} size={size} /> : <CharacterStage motion={last} pose={souvenir} size={size} paused />}
                </SceneContext>
              </div>
            )}
          </PlayerContext>
        </div>
      }
      action={
        // Yıldızlar sarıdır; ikinci bir sarı alan olmasın diye buton ana rengindedir.
        <Button fullWidth onPress={onAction}>
          {actionLabel ?? messages.action}
        </Button>
      }
    >
      <div className="ds-celebration__emblem" data-kind={kind} data-playing={playing || undefined} aria-hidden="true">
        <EmblemGlyph flat />
      </div>
      {!isCity && stars && (
        <div className="ds-celebration__part" data-shown={past('first') || undefined}>
          <TaskStars key={past('first') ? 'shown' : 'wait'} value={stars} size="lg" animated={playing && past('first')} />
        </div>
      )}
      <div ref={heading} className="ds-state-screen__text">
        <div className="ds-celebration__part ds-celebration__title" data-shown={past('title') || undefined} data-playing={playing || undefined}>
          <Heading level={1} align="center" id={titleId}>
            {title}
          </Heading>
        </div>
        {ink !== undefined && ink > 0 && (
          <div className="ds-celebration__part ds-celebration__ink" data-shown={past('ink') || undefined} data-playing={playing || undefined}>
            <Icon icon={InkIcon} />
            <Text strong>{messages.ink(ink)}</Text>
          </div>
        )}
      </div>
    </StateScreen>
  );
}
