import { useEffect, useEffectEvent, useLayoutEffect, useRef, type KeyboardEvent } from 'react';
import { AudioButtonTexts, formatDuration, inHalves, LetterTileTexts, spellGroups, SpellRowTexts, timing, useLandingMoment, useMessages, useSpell, useStopwatch, useMoment, type SpellRowProps as CoreSpellRowProps } from '@ds/core';
import { ClockIcon } from '@ds/icons';
import { AudioButton } from '../AudioButton/AudioButton.tsx';
import { Icon } from '../Icon/Icon.tsx';
import { cx } from '../internal/cx.ts';
import { LetterBox } from '../internal/letter.tsx';
import { useReducedMotion } from '../internal/reduced-motion.ts';
import { withWord } from '../internal/spoken.tsx';
import type { WebProps } from '../internal/web-props.ts';

export interface SpellRowProps extends CoreSpellRowProps, WebProps<HTMLDivElement> {}

const slotKey = (slot: number) => `slot-${slot}`;
const trayKey = (id: string) => `tray-${id}`;

/** İleri sayan süre. Kendi parçasıdır: saniye değişince yalnızca o yeniden çizilir, harfler değil. */
function Time({ running }: { running: boolean }) {
  const { time } = useMessages(SpellRowTexts);
  const shown = formatDuration(useStopwatch({ running }));
  return (
    <span className="ds-spell-row__time" role="img" aria-label={time(shown)}>
      <Icon icon={ClockIcon} size="sm" />
      {shown}
    </span>
  );
}

export function SpellRow({ word, letters, audio, onCorrect, onNotYet, showTime, testID, className, id, ref }: SpellRowProps) {
  const messages = useMessages(SpellRowTexts);
  const letterTileMessages = useMessages(LetterTileTexts);
  const audioButtonMessages = useMessages(AudioButtonTexts);
  const moment = useMoment();
  const reduced = useReducedMotion();
  const land = useLandingMoment('letter', reduced);
  const spell = useSpell({ word, letters, onCorrect, onNotYet });
  const { slots, phase, isDone, settle } = spell;
  const groups = spellGroups(word);
  const order = groups.flat(2);
  const count = order.length;
  const next = isDone ? -1 : slots.indexOf(null);
  // "Henüz değil" cümlesi yeni bir harf konana kadar okunur kalır.
  const outcome = isDone ? 'correct' : spell.attempts > 0 && slots.every((held, slot) => phase === 'not-yet' || held === null || spell.fixed[slot]) ? 'not-yet' : null;

  // Harf yuvadan yuvaya gider: eski yuvasının yeri ölçülür, taş oradan kalkıp yeni yuvasına basar.
  const nodes = useRef(new Map<string, HTMLElement>());
  const before = useRef(slots);
  const hold = (key: string) => (node: HTMLElement | null) => {
    if (node) nodes.current.set(key, node);
    return () => {
      nodes.current.delete(key);
    };
  };
  useLayoutEffect(() => {
    const was = before.current;
    before.current = slots;
    if (was === slots) return;
    for (const { id: letter } of letters) {
      const from = nodes.current.get(was.includes(letter) ? slotKey(was.indexOf(letter)) : trayKey(letter));
      const to = nodes.current.get(slots.includes(letter) ? slotKey(slots.indexOf(letter)) : trayKey(letter));
      if (!from || !to || from === to) continue;
      const [start, end] = [from.getBoundingClientRect(), to.getBoundingClientRect()];
      to.style.setProperty('--_dx', `${start.x - end.x}px`);
      to.style.setProperty('--_dy', `${start.y - end.y}px`);
      to.dataset['flying'] = reduced ? 'fade' : 'move';
    }
  }, [slots, letters, reduced]);
  // Odaklı buton adını değiştirince okuyucu onu her zaman söylemez; konan harf ayrıca duyurulur.
  const last = slots.reduce((held, letter, slot) => (letter !== null && !spell.fixed[slot] ? slot : held), -1);
  const said = outcome === null && last >= 0 && withWord((text) => `${text}, ${letterTileMessages.position(position(last), count)}`, spell.letterAt(last)?.letter);

  const answered = useEffectEvent((now: 'correct' | 'not-yet') => {
    moment(now);
  });
  const send = useEffectEvent(settle);
  // Sonuç son harfin inişini bekler: önce harfin sesi duyulur, sonra kelimeninki.
  // İşaret renkten sonra belirir. "Henüz değil"in tek notası onu da bekler; "doğru"nun ikinci notası zaten ona düşer.
  // Azaltılmış harekette harf yol almaz, işaret beklemez; ses de beklemez.
  const wait = useEffectEvent((time: number) => (reduced ? 0 : time));
  useEffect(() => {
    if (phase === 'filling') return;
    const timers = [setTimeout(answered, wait(phase === 'correct' ? timing.land : timing.land + timing.answerColor), phase)];
    if (phase === 'not-yet') timers.push(setTimeout(send, wait(timing.land) + timing.memoryHold));
    return () => timers.forEach(clearTimeout);
  }, [phase]);

  function position(slot: number) {
    return order.indexOf(slot) + 1;
  }
  const type = (event: KeyboardEvent) => {
    if (event.altKey || event.ctrlKey || event.metaKey || isDone) return;
    if (event.key === 'Backspace') {
      event.preventDefault();
      spell.back();
    } else if (letters.some(({ id: letter, letter: text }) => text.toLowerCase() === event.key.toLowerCase() && (phase === 'not-yet' || !spell.isPlaced(letter)))) {
      event.preventDefault();
      spell.type(event.key);
      land();
    }
  };

  return (
    <div
      ref={ref}
      id={id}
      className={cx('ds-spell-row', className)}
      data-testid={testID}
      data-timed={showTime || undefined}
      onKeyDown={type}
      onAnimationEnd={(event) => {
        // Yol biter, oturma sürer: iz ancak ikisi de bitince silinir.
        const face = event.target as HTMLElement;
        if (face.classList.contains('ds-letter__face') && face.getAnimations().length === 0) delete face.parentElement?.dataset['flying'];
      }}
    >
      {showTime && <Time running={!isDone} />}
      {/* Ad kelimeyi söylemez: çocuk onu dinleyerek bulur. */}
      {audio !== undefined && <AudioButton text={word} label={audioButtonMessages.play} source={audio} />}
      <div className="ds-spell-row__word" role="group" aria-label={messages.word}>
        {groups.map((parts) => (
          <span key={parts[0]![0]} className="ds-spell-row__part">
            {parts.map((part) => (
              <span key={part[0]} className="ds-spell-row__part">
                {part.map((slot) => {
                  const held = spell.letterAt(slot);
                  const status = spell.slotStatus(slot);
                  const place = letterTileMessages.position(position(slot), count);
                  return (
                    <LetterBox
                      key={slot}
                      ref={hold(slotKey(slot))}
                      letter={held?.letter ?? null}
                      status={status === 'correct' || status === 'not-yet' ? status : 'idle'}
                      name={
                        !held
                          ? `${place}, ${messages.empty}`
                          : withWord((text) => (status === 'filled' ? `${messages.takeBackLetter(text)}, ${place}` : `${letterTileMessages.letter(text)}, ${letterTileMessages[status === 'correct' ? 'correct' : 'not-yet']}`), held.letter)
                      }
                      next={slot === next}
                      wave={isDone ? position(slot) - 1 : undefined}
                      flies
                      onPress={() => {
                        spell.remove(slot);
                        land();
                      }}
                    />
                  );
                })}
              </span>
            ))}
          </span>
        ))}
      </div>
      <div className="ds-spell-row__tray" role="group" aria-label={messages.tray}>
        {inHalves(letters).map((half) => (
          <span key={half[0]!.id}>
            {half.map(({ id: letter, letter: text }) => {
              const placed = spell.isPlaced(letter);
              return (
                <LetterBox
                  key={letter}
                  ref={hold(trayKey(letter))}
                  letter={text}
                  status={placed ? 'placed' : isDone ? 'disabled' : 'idle'}
                  name={withWord((own) => (placed ? `${letterTileMessages.letter(own)}, ${letterTileMessages.placed}` : letterTileMessages.letter(own)), text)}
                  flies
                  onPress={() => {
                    spell.place(letter);
                    land();
                  }}
                />
              );
            })}
          </span>
        ))}
      </div>
      <p className="ds-spell-row__message" role="status">
        {outcome ? <span key={outcome + spell.attempts}>{messages[outcome]}</span> : <span className="ds-hidden">{said}</span>}
      </p>
    </div>
  );
}
