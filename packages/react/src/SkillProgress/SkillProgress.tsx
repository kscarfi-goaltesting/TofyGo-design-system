import { useEffect, useEffectEvent, type CSSProperties } from 'react';
import { SkillProgressTexts, skillNames, timing, useMessages, useSkillProgress, useMoment, type SkillProgressProps as CoreSkillProgressProps, type Skill } from '@ds/core';
import { ListeningIcon, ReadingIcon, SpeakingIcon, WritingIcon } from '@ds/icons';
import { Icon } from '../Icon/Icon.tsx';
import { cx } from '../internal/cx.ts';
import { usePlaying } from '../internal/playing.ts';
import { EmblemGlyph } from '../internal/emblem.tsx';
import { useReducedMotion } from '../internal/reduced-motion.ts';
import type { WebProps } from '../internal/web-props.ts';

export interface SkillProgressProps extends CoreSkillProgressProps, WebProps<HTMLSpanElement> {}

const icons = { reading: ReadingIcon, listening: ListeningIcon, speaking: SpeakingIcon, writing: WritingIcon };
/** Dar kapta adlar ikişer iner: hiçbiri alt satırda tek kalmaz. */
const pairs = [skillNames.slice(0, 2), skillNames.slice(2)];

export function SkillProgress({ skills, current, size = 'md', city, cityId, showLabels, testID, className, id, ref }: SkillProgressProps) {
  const messages = useMessages(SkillProgressTexts);
  const moment = useMoment();
  const reduced = useReducedMotion();
  const { done, filling, duration, isDone, has } = useSkillProgress({ skills, cityId });
  // Gövde son parçadan sonra dolar.
  const { playing } = usePlaying(filling.length > 0 ? `${cityId}|${done.join()}` : null, duration + (isDone ? timing.emblemFill : 0));

  const press = useEffectEvent((skill: Skill) => {
    moment(`skill-${skill}`);
  });
  useEffect(() => {
    if (!playing) return;
    // Ses parçayla birlikte kalkar, notası o yere değerken duyulur (`beat.skill`).
    const timers = filling.map(({ skill, delay }) => setTimeout(press, delay, skill));
    return () => timers.forEach(clearTimeout);
  }, [playing, filling]);

  // Biten beceri sıradaki olamaz: uygulama geç kalsa da dolu parça dolu kalır.
  const isNext = (skill: Skill) => skill === current && !has(skill);
  const order = (skill: Skill) => filling.findIndex((fill) => fill.skill === skill);
  return (
    <span
      ref={ref}
      id={id}
      className={cx('ds-skill-progress', className)}
      data-size={size}
      data-done={isDone || undefined}
      data-guided={(current && isNext(current)) || undefined}
      data-playing={playing ? (reduced ? 'fade' : 'press') : undefined}
      data-testid={testID}
      role="img"
      aria-label={messages.summary(done, city)}
      style={{ '--_fill-time': `${timing.emblemFill}ms`, '--_pad-delay': `${duration}ms` } as CSSProperties}
    >
      <span className="ds-skill-progress__emblem">
        <EmblemGlyph
          segment={(index) => {
            const skill = skillNames[index]!;
            const turn = playing ? order(skill) : -1;
            return { 'data-full': has(skill) || undefined, 'data-next': isNext(skill) || undefined, 'data-turn': turn < 0 ? undefined : turn };
          }}
        />
      </span>
      {showLabels && (
        <span className="ds-skill-progress__labels">
          {pairs.map((pair) => (
            <span key={pair[0]} className="ds-skill-progress__pair">
              {pair.map((skill) => (
                <span key={skill} className="ds-skill-progress__label" data-full={has(skill) || undefined} data-next={isNext(skill) || undefined}>
                  <span className="ds-skill-progress__icon">
                    <Icon icon={icons[skill]} tone="inherit" />
                  </span>
                  <span className="ds-skill-progress__name" data-name={messages[skill]}>
                    {messages[skill]}
                  </span>
                </span>
              ))}
            </span>
          ))}
        </span>
      )}
    </span>
  );
}
