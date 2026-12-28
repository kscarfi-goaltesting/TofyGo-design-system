import { useEffect, useEffectEvent, useLayoutEffect, useRef, useState } from 'react';
import { StyleSheet, Text, View, type LayoutChangeEvent } from 'react-native';
import Animated from 'react-native-reanimated';
import { AudioButtonTexts, formatDuration, inHalves, LetterTileTexts, spellGroups, SpellRowTexts, timing, useLandingMoment, useMessages, useSpell, useStopwatch, useMoment, type SpellRowProps as CoreSpellRowProps } from '@ds/core';
import { ClockIcon } from '@ds/icons';
import { AudioButton } from '../AudioButton/AudioButton.tsx';
import { Icon } from '../Icon/Icon.tsx';
import { useReducedMotion, useTokens } from '../AppProvider/context.ts';
import { announce } from '../internal/announce.ts';
import { useUpTo } from '../internal/container.tsx';
import { LetterBox, type Flight } from '../internal/letter.tsx';
import { animate, fade, rise } from '../internal/motion.ts';
import type { NativeProps } from '../internal/native-props.ts';

export interface SpellRowProps extends CoreSpellRowProps, NativeProps {}

const slotKey = (slot: number) => `slot-${slot}`;
const wordKey = (first: number) => `word-${first}`;
const partKey = (first: number) => `part-${first}`;
const trayKey = (id: string) => `tray-${id}`;
const halfKey = (id: string) => `half-${id}`;

/** İleri sayan süre. Kendi parçasıdır: saniye değişince yalnızca o yeniden çizilir, harfler değil. */
function Time({ running }: { running: boolean }) {
  const { time } = useMessages(SpellRowTexts);
  const { spellRow: token } = useTokens();
  const shown = formatDuration(useStopwatch({ running }));
  return (
    <View accessible role="img" aria-label={time(shown)} style={[styles.time, { gap: token.timeGap }]}>
      <Icon icon={ClockIcon} size="sm" />
      <Text style={[token.time, styles.digits, { color: token.text }]}>{shown}</Text>
    </View>
  );
}

export function SpellRow({ word, letters, audio, onCorrect, onNotYet, showTime, testID, style, ref }: SpellRowProps) {
  const messages = useMessages(SpellRowTexts);
  const letterTileMessages = useMessages(LetterTileTexts);
  const audioButtonMessages = useMessages(AudioButtonTexts);
  const t = useTokens();
  const moment = useMoment();
  const reduced = useReducedMotion();
  const land = useLandingMoment('letter', reduced);
  const token = t.spellRow;
  const upTo = useUpTo(token.maxWidth);
  const spell = useSpell({ word, letters, onCorrect, onNotYet });
  const { slots, phase, isDone, settle } = spell;
  const groups = spellGroups(word);
  const order = groups.flat(2);
  const position = (slot: number) => order.indexOf(slot) + 1;
  const next = isDone ? -1 : slots.indexOf(null);
  // "Henüz değil" cümlesi yeni bir harf konana kadar okunur kalır.
  const outcome = isDone ? 'correct' : spell.attempts > 0 && slots.every((held, slot) => phase === 'not-yet' || held === null || spell.fixed[slot]) ? 'not-yet' : null;

  // Harf yuvadan yuvaya gider: yuvaların yeri `onLayout` ile bilinir, taş eski yuvasından kalkıp yenisine basar.
  const places = useRef(new Map<string, { x: number; y: number }>());
  const hold = (key: string) => (event: LayoutChangeEvent) => {
    places.current.set(key, event.nativeEvent.layout);
  };
  const before = useRef(slots);
  const [flights, setFlights] = useState<Record<string, Flight>>({});
  useLayoutEffect(() => {
    const was = before.current;
    before.current = slots;
    if (was === slots) return;
    const at = (keys: readonly string[]) => keys.map((key) => places.current.get(key)).reduce<{ x: number; y: number } | null>((sum, place) => (sum && place ? { x: sum.x + place.x, y: sum.y + place.y } : null), { x: 0, y: 0 });
    const where = (id: string, held: readonly (string | null)[]) => {
      const slot = held.indexOf(id);
      if (slot < 0) return at(['tray', halfKey(inHalves(letters).find((half) => half.some((letter) => letter.id === id))![0]!.id), trayKey(id)]);
      const parts = spellGroups(word).find((list) => list.flat().includes(slot))!;
      return at(['word', wordKey(parts[0]![0]!), partKey(parts.find((part) => part.includes(slot))![0]!), slotKey(slot)]);
    };
    const moved = letters.filter(({ id }) => was.indexOf(id) !== slots.indexOf(id));
    setFlights((held) => {
      const now = { ...held };
      for (const { id } of moved) {
        const [from, to] = [where(id, was), where(id, slots)];
        if (from && to) now[id] = { key: (held[id]?.key ?? 0) + 1, x: from.x - to.x, y: from.y - to.y };
      }
      return now;
    });
  }, [slots, letters, word]);
  // Tepsi kelimenin altında ve sonra çizilir; kelimeye giden harf onun üstünden geçsin.
  const last = slots.reduce((held, letter, slot) => (letter !== null && !spell.fixed[slot] ? slot : held), -1);
  const rising = last >= 0 || isDone;

  const said = outcome ? messages[outcome] : last >= 0 ? `${spell.letterAt(last)?.letter}, ${letterTileMessages.position(position(last), order.length)}` : '';
  useEffect(() => {
    if (said) announce(said);
  }, [said, spell.attempts]);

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

  const lines = { columnGap: token.letterGap, rowGap: token.lineGap };
  return (
    <View ref={ref} testID={testID} style={[upTo, styles.root, { gap: token.gap }, style]}>
      {showTime && <Time running={!isDone} />}
      {/* Ad kelimeyi söylemez: çocuk onu dinleyerek bulur. */}
      {audio !== undefined && <AudioButton text={word} label={audioButtonMessages.play} source={audio} style={styles.middle} />}
      <View role="group" aria-label={messages.word} onLayout={hold('word')} style={[styles.row, { columnGap: token.wordGap, rowGap: token.lineGap }, rising && styles.above]}>
        {groups.map((parts) => (
          <View key={parts[0]![0]} onLayout={hold(wordKey(parts[0]![0]!))} style={[styles.row, lines]}>
            {parts.map((part) => (
              <View key={part[0]} onLayout={hold(partKey(part[0]!))} style={[styles.row, lines]}>
                {part.map((slot) => {
                  const held = spell.letterAt(slot);
                  const status = spell.slotStatus(slot);
                  const place = letterTileMessages.position(position(slot), order.length);
                  return (
                    <LetterBox
                      key={slot}
                      onLayout={hold(slotKey(slot))}
                      letter={held?.letter ?? null}
                      status={status === 'correct' || status === 'not-yet' ? status : 'idle'}
                      name={!held ? `${place}, ${messages.empty}` : status === 'filled' ? `${messages.takeBackLetter(held.letter)}, ${place}` : `${letterTileMessages.letter(held.letter)}, ${letterTileMessages[status === 'correct' ? 'correct' : 'not-yet']}`}
                      next={slot === next}
                      wave={isDone ? position(slot) - 1 : undefined}
                      flight={held ? flights[held.id] : undefined}
                      flies
                      onPress={() => {
                        spell.remove(slot);
                        land();
                      }}
                    />
                  );
                })}
              </View>
            ))}
          </View>
        ))}
      </View>
      <View role="group" aria-label={messages.tray} onLayout={hold('tray')} style={[styles.row, { gap: token.letterGap }]}>
        {/* Tepsi de kelime gibi ortasından bölünür: son harf tek başına alt satırda kalmaz. */}
        {inHalves(letters).map((half) => (
          <View key={half[0]!.id} onLayout={hold(halfKey(half[0]!.id))} style={[styles.row, { gap: token.letterGap }]}>
            {half.map(({ id, letter }) => {
              const placed = spell.isPlaced(id);
              return (
                <LetterBox
                  key={id}
                  onLayout={hold(trayKey(id))}
                  letter={letter}
                  status={placed ? 'placed' : isDone ? 'disabled' : 'idle'}
                  name={placed ? `${letterTileMessages.letter(letter)}, ${letterTileMessages.placed}` : letterTileMessages.letter(letter)}
                  flight={flights[id]}
                  flies
                  onPress={() => {
                    spell.place(id);
                    land();
                  }}
                />
              );
            })}
          </View>
        ))}
      </View>
      {/* Cümlenin yeri hep hazırdır: gelince ekran kaymaz. O da harfin inişini bekler: "Yes!" harf yoldayken söylenmez. */}
      <View style={{ minHeight: token.message.lineHeight }}>
        {outcome && (
          <Animated.Text key={outcome + spell.attempts} textBreakStrategy="balanced" lineBreakStrategyIOS="push-out" style={[token.message, styles.message, { color: token.text }, animate([rise(t.offset.enter), t.motion.open, { delay: t.delay.land }], [fade, t.motion.fade, { delay: t.delay.land }])]}>
            {messages[outcome]}
          </Animated.Text>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { alignItems: 'center' },
  middle: { alignSelf: 'center' },
  // `maxWidth`: iç içe satır kabına sığmayınca o da bölünür.
  row: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', maxWidth: '100%', flexShrink: 1 },
  above: { zIndex: 1 },
  time: { flexDirection: 'row', alignItems: 'center', alignSelf: 'flex-end' },
  digits: { fontVariant: ['tabular-nums'] },
  message: { textAlign: 'center' },
});
