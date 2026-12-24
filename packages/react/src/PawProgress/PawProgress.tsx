import { useEffect, useEffectEvent, type CSSProperties } from 'react';
import { PawProgressTexts, pawSkills, timing, useMessages, usePawProgress, type PawProgressProps as CorePawProgressProps, type PawSkill } from '@tofygo/core';
import { ListeningIcon, ReadingIcon, SpeakingIcon, WritingIcon } from '@tofygo/icons';
import { Icon } from '../Icon/Icon.tsx';
import { useEffects } from '../TofyProvider/context.ts';
import { cx } from '../internal/cx.ts';
import { useMoment } from '../internal/moment.ts';
import { PawGlyph } from '../internal/paw.tsx';
import { useReducedMotion } from '../internal/reduced-motion.ts';
import type { WebProps } from '../internal/web-props.ts';

export interface PawProgressProps extends CorePawProgressProps, WebProps<HTMLSpanElement> {}

const icons = { reading: ReadingIcon, listening: ListeningIcon, speaking: SpeakingIcon, writing: WritingIcon };

export function PawProgress({ skills, current, size = 'md', city, cityId, showLabels, testID, className, id, ref }: PawProgressProps) {
  const messages = useMessages(PawProgressTexts);
  const effects = useEffects();
  const reduced = useReducedMotion();
  const { done, filling, duration, isDone, has } = usePawProgress({ skills, cityId });
  // Yastık son parmaktan sonra dolar.
  const { playing } = useMoment(filling.length > 0 ? `${cityId}|${done.join()}` : null, duration + (isDone ? timing.pawFill : 0));

  const press = useEffectEvent((skill: PawSkill) => {
    effects.sound(`paw-${skill}`);
    effects.haptic('stamp');
  });
  useEffect(() => {
    if (!playing) return;
    // Nota parmak yere değerken çalar: kalkış ve basışın ortası.
    const timers = filling.map(({ skill, delay }) => setTimeout(press, delay + timing.pawFill / 2, skill));
    return () => timers.forEach(clearTimeout);
  }, [playing, filling]);

  // Biten beceri sıradaki olamaz: uygulama geç kalsa da dolu parmak dolu kalır.
  const isNext = (skill: PawSkill) => skill === current && !has(skill);
  const order = (skill: PawSkill) => filling.findIndex((fill) => fill.skill === skill);
  return (
    <span
      ref={ref}
      id={id}
      className={cx('tg-paw-progress', className)}
      data-size={size}
      data-done={isDone || undefined}
      data-guided={(current && isNext(current)) || undefined}
      data-playing={playing ? (reduced ? 'fade' : 'press') : undefined}
      data-testid={testID}
      role="img"
      aria-label={messages.summary(done, city)}
      style={{ '--_fill-time': `${timing.pawFill}ms`, '--_pad-delay': `${duration}ms` } as CSSProperties}
    >
      <span className="tg-paw-progress__paw">
        <PawGlyph
          toe={(index) => {
            const skill = pawSkills[index]!;
            const turn = playing ? order(skill) : -1;
            return { 'data-full': has(skill) || undefined, 'data-next': isNext(skill) || undefined, 'data-turn': turn < 0 ? undefined : turn };
          }}
        />
      </span>
      {showLabels && (
        <span className="tg-paw-progress__labels">
          {pawSkills.map((skill) => (
            <span key={skill} className="tg-paw-progress__label" data-full={has(skill) || undefined} data-next={isNext(skill) || undefined}>
              <span className="tg-paw-progress__icon">
                <Icon icon={icons[skill]} tone="inherit" />
              </span>
              {messages[skill]}
            </span>
          ))}
        </span>
      )}
    </span>
  );
}
