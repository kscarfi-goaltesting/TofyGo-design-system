import { useEffect, useEffectEvent, useId, useRef } from 'react';
import { hasCharacter } from '@ds/brand';
import { loadCharacterMotion, characterMotions } from '@ds/motion';
import { celebrationDuration, celebrationMoments, celebrationMotion, CelebrationTexts, isCharacterPose, useCelebrationMoments, useMessages, type CelebrationProps as CoreCelebrationProps } from '@ds/core';
import { InkIcon } from '@ds/icons';
import { Button } from '../Button/Button.tsx';
import { Heading } from '../Heading/Heading.tsx';
import { Icon } from '../Icon/Icon.tsx';
import { Stamp } from '../Stamp/Stamp.tsx';
import { TaskStars } from '../TaskStars/TaskStars.tsx';
import { Text } from '../Text/Text.tsx';
import { useEffects } from '../AppProvider/context.ts';
import { CharacterStage } from '../CharacterStage/CharacterStage.tsx';
import { cx } from '../internal/cx.ts';
import { useMoment } from '../internal/moment.ts';
import { EmblemGlyph } from '../internal/emblem.tsx';
import { useReducedMotion } from '../internal/reduced-motion.ts';
import { StateScreen } from '../internal/state-screen.tsx';
import type { WebProps } from '../internal/web-props.ts';

export interface CelebrationProps extends CoreCelebrationProps, WebProps<HTMLElement> {}

export function Celebration(props: CelebrationProps) {
  // Yeni görev ya da yeni şehir yeni bir kutlamadır: baştan oynar.
  return <Show key={`${props.kind}|${props.taskNumber}|${props.city}`} {...props} />;
}

function Show({ kind, title, stars, city, ink, taskNumber, actionLabel, onAction, testID, className, id, ref }: CelebrationProps) {
  const messages = useMessages(CelebrationTexts);
  const effects = useEffects();
  const reduced = useReducedMotion();
  const titleId = useId();
  const heading = useRef<HTMLDivElement>(null);
  const isCity = kind === 'city';
  const size = isCity ? 'lg' : 'xl';
  const motion = celebrationMotion(kind, taskNumber);
  const { playing } = useMoment(reduced ? null : 'show', celebrationDuration(kind));
  const { reached, shown } = useCelebrationMoments(celebrationMoments(motion, (hasCharacter && characterMotions[motion].cues[0]) || 0, stars ?? 0), playing);
  // Damga basılana kadar karakter nefes alır. Zıplar, sonra şehrin eşyasıyla durur.
  const waits = isCity && !reduced && reached < 1;
  const souvenir = isCity && city && isCharacterPose(city) ? city : undefined;

  // Zıplama damganın ardından hemen başlasın diye çizimi önden gelir.
  useEffect(() => {
    if (isCity && hasCharacter) void loadCharacterMotion('jump');
  }, [isCity]);
  const cheer = useEffectEvent(() => {
    effects.sound(isCity ? 'city-done' : 'task-done');
    effects.haptic('celebrate');
  });
  const open = useEffectEvent(() => {
    if (reduced) cheer();
    const goal = heading.current?.querySelector('h1');
    if (!goal || goal.closest('section')?.contains(document.activeElement)) return;
    goal.setAttribute('tabindex', '-1');
    goal.focus({ preventScroll: true });
  });
  useEffect(() => open(), []);
  // Atlanan kutlamanın sesi de susar.
  useEffect(() => {
    if (reached === 2) cheer();
  }, [reached]);

  return (
    <StateScreen
      ref={ref}
      id={id}
      testID={testID}
      className={cx('ds-celebration', reduced && 'ds-celebration-still', className)}
      tone={isCity ? 'record' : 'brand'}
      width="default"
      labelledBy={titleId}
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
      <div className="ds-celebration__scene" data-kind={kind}>
        {isCity && city && <Stamp city={city} size="xl" animated={playing} />}
        {hasCharacter && (
          <div className="ds-celebration__character">
            {/* Şehirde karakter damgayı bekler, sonra zıplar. Kutlama bitince sevinçli kare kalır. */}
            {playing || reduced ? <CharacterStage motion={waits ? 'breathe' : motion} pose={waits ? undefined : souvenir} size={size} /> : <CharacterStage motion="correct" pose={souvenir} size={size} paused />}
          </div>
        )}
      </div>
      {!isCity && stars && (
        <div className="ds-celebration__part" data-shown={shown >= 1 || undefined}>
          <TaskStars key={shown >= 1 ? 'shown' : 'wait'} value={stars} size="lg" animated={playing && shown >= 1} />
        </div>
      )}
      <div ref={heading} className="ds-state-screen__text">
        <div className="ds-celebration__part ds-celebration__title" data-shown={shown >= 2 || undefined} data-playing={playing || undefined}>
          <Heading level={1} align="center" id={titleId}>
            {title}
          </Heading>
        </div>
        {ink !== undefined && ink > 0 && (
          <div className="ds-celebration__part ds-celebration__ink" data-shown={shown >= 3 || undefined} data-playing={playing || undefined}>
            <Icon icon={InkIcon} />
            <Text strong>{messages.ink(ink)}</Text>
          </div>
        )}
      </div>
    </StateScreen>
  );
}
