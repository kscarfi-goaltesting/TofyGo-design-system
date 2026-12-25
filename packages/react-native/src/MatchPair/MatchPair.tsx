import { useEffect, useEffectEvent, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated from 'react-native-reanimated';
import { MatchPairTexts, timing, useMatchPairs, useMessages, WordCardTexts, useMoment, type MatchItemStatus, type MatchPairItem, type MatchPairProps as CoreMatchPairProps, type MatchSide } from '@ds/core';
import { useTokens } from '../AppProvider/context.ts';
import { announce } from '../internal/announce.ts';
import { useUpTo } from '../internal/container.tsx';
import { Lit, useLitTokens } from '../internal/lit.tsx';
import { StateLayer } from '../internal/StateLayer.tsx';
import { animate, fade, rise } from '../internal/motion.ts';
import type { NativeProps } from '../internal/native-props.ts';
import { PressBox } from '../internal/press.tsx';
import { FaceBadge, faceState, pat, WordFace } from '../internal/word-face.tsx';

export interface MatchPairProps extends CoreMatchPairProps, NativeProps {}

interface PieceProps {
  item: MatchPairItem;
  status: MatchItemStatus;
  /** Çiftin sonra basan parçası. */
  second: boolean;
  joins: boolean;
  /** Satırın boyu: en uzun yazılı parçanınki. */
  height: number;
  /** Parçanın kendi içeriğiyle istediği boy. */
  onNeed: (height: number) => void;
  onPress: () => void;
}

function Piece({ item, status, second, joins, height, onNeed, onPress }: PieceProps) {
  const words = useMessages(WordCardTexts);
  const lit = status === 'correct' || status === 'not-yet';
  const t = useLitTokens(lit);
  const token = t.matchPair;
  const matched = status === 'correct';
  const picture = item.word !== undefined || item.source !== undefined;
  const mark = status === 'idle' ? null : status;
  const line = t.lineWidth.control;
  const delay = matched && second ? t.delay.pair : 0;
  const state = faceState(t, mark);
  return (
    <Animated.View style={[styles.grow, matched && animate([pat(t), t.motion.place, { delay }])]}>
      <PressBox
        onPress={onPress}
        inactive={matched}
        // İkinci dokunuşun sesi sonuca bırakılır: iki ses üst üste binmez.
        moment={joins ? null : 'select'}
        pressedFill={t.wordFace.fill.pressed}
        radius={token.radius}
        line={line}
        aria-label={mark ? `${item.text}, ${words[mark]}` : item.text}
        accessibilityLanguage={mark ? undefined : 'en'}
        style={[styles.piece, { minHeight: height, padding: token.padding - line, borderWidth: line, borderColor: t.wordFace.border.default, backgroundColor: t.wordFace.fill.default }]}
      >
        <Lit on={lit}>
          <StateLayer {...state} radius={token.radius} boxLine={line} delay={delay} />
          <View onLayout={({ nativeEvent }) => onNeed(nativeEvent.layout.height + 2 * token.padding)} style={styles.face}>
            <WordFace text={item.text} word={item.word} source={item.source} size={picture ? 'sm' : 'md'} caption={!picture || matched} spot={!lit} />
          </View>
          <FaceBadge status={mark} delay={delay} />
        </Lit>
      </PressBox>
    </Animated.View>
  );
}

export function MatchPair({ label, left, right, onMatch, onDone, testID, style, ref }: MatchPairProps) {
  const messages = useMessages(MatchPairTexts);
  const t = useTokens();
  const token = t.matchPair;
  const upTo = useUpTo(token.maxWidth);
  const moment = useMoment();
  const [note, setNote] = useState('');
  /** Çiftin önce dokunulan yanı: önce o basar, eşi hemen ardından. */
  const [firsts, setFirsts] = useState<Record<string, MatchSide>>({});
  const game = useMatchPairs({
    left,
    right,
    onMatch: (pairId) => {
      moment('match');
      setNote(messages.matched(left.find((item) => item.pairId === pairId)?.text ?? ''));
      onMatch?.(pairId);
    },
    onNotYet: () => setNote(messages['not-yet']),
    onDone: (attempts) => {
      setNote(messages.done);
      onDone?.(attempts);
    },
  });
  const { selected, notYet } = game;
  // Satırlar eşittir: bir yazı alt satıra inse de iki sütun hizada kalır. Web'de `grid-auto-rows: 1fr`.
  const [needs, setNeeds] = useState<Record<string, number>>({});
  const height = Math.max(token.height, ...left.map(({ id }) => needs[`left ${id}`] ?? 0), ...right.map(({ id }) => needs[`right ${id}`] ?? 0));
  const need = (key: string, tall: number) => setNeeds((held) => (held[key] === tall ? held : { ...held, [key]: tall }));

  // Eşleşmeyen ikili okunacak kadar durur, sonra sessizce kapanır. Yeni dokunuş beklemez.
  const settle = useEffectEvent(game.settle);
  useEffect(() => {
    if (!notYet) return;
    const timer = setTimeout(settle, timing.memoryHold);
    return () => clearTimeout(timer);
  }, [notYet]);

  const line = selected ? messages.selected((selected.side === 'left' ? left : right).find((item) => item.id === selected.id)?.text ?? '') : note;
  useEffect(() => {
    if (line) announce(line);
  }, [line]);

  const column = (side: MatchSide, items: readonly MatchPairItem[]) => (
    <View role="group" aria-label={messages[side]} accessibilityHint={messages.keyboard} style={[styles.column, { gap: token.gap }]}>
      {items.map((item) => (
        <Piece
          key={item.id}
          item={item}
          status={game.status(side, item)}
          second={(firsts[item.pairId] ?? side) !== side}
          joins={selected !== null && selected.side !== side}
          height={height}
          onNeed={(tall) => need(`${side} ${item.id}`, tall)}
          onPress={() => {
            if (selected && selected.side !== side) setFirsts((held) => ({ ...held, [item.pairId]: selected.side }));
            game.select(side, item.id);
          }}
        />
      ))}
    </View>
  );
  return (
    <View ref={ref} testID={testID} role="group" aria-label={label} style={[upTo, { gap: token.sectionGap }, style]}>
      <View style={[styles.columns, { gap: token.columnGap }]}>
        {column('left', left)}
        {column('right', right)}
      </View>
      {/* Cümlenin yeri hep hazırdır: gelince ekran kaymaz. */}
      <View style={{ minHeight: token.message.lineHeight }}>
        {line !== '' && (
          <Animated.Text key={line} textBreakStrategy="balanced" lineBreakStrategyIOS="push-out" style={[token.message, styles.message, { color: token.text }, animate([rise(t.offset.enter), t.motion.open], [fade, t.motion.fade])]}>
            {line}
          </Animated.Text>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  columns: { flexDirection: 'row' },
  column: { flex: 1 },
  grow: { flexGrow: 1 },
  piece: { flexGrow: 1, alignItems: 'center', justifyContent: 'center' },
  face: { alignSelf: 'stretch' },
  message: { textAlign: 'center' },
});
