import { useEffect, useEffectEvent, useId, useState, type ReactNode } from 'react';
import { MatchPairTexts, timing, useMatchPairs, useMessages, WordCardTexts, type MatchItemStatus, type MatchPairItem, type MatchPairProps as CoreMatchPairProps, type MatchSide } from '@tofygo/core';
import { useEffects } from '../TofyProvider/context.ts';
import { cx } from '../internal/cx.ts';
import { KeyboardHint } from '../internal/keyboard-hint.tsx';
import { usePress } from '../internal/press.ts';
import { useRoving } from '../internal/roving.ts';
import { withWord } from '../internal/spoken.tsx';
import type { WebProps } from '../internal/web-props.ts';
import { FaceBadge, WordFace } from '../internal/word-face.tsx';

export interface MatchPairProps extends CoreMatchPairProps, WebProps<HTMLDivElement> {}

interface PieceProps {
  item: MatchPairItem;
  status: MatchItemStatus;
  /** Çiftin sonra basan parçası. */
  second: boolean;
  joins: boolean;
  onPress: () => void;
  onFocusChange: (focused: boolean) => void;
  roving: ReturnType<ReturnType<typeof useRoving>['item']>;
}

function Piece({ item, status, second, joins, onPress, onFocusChange, roving }: PieceProps) {
  const words = useMessages(WordCardTexts);
  const matched = status === 'correct';
  // İkinci dokunuşun sesi sonuca bırakılır: iki ses üst üste binmez.
  const { props } = usePress({ onPress, inactive: matched, sound: joins ? null : 'select', ref: roving.ref });
  const picture = item.word !== undefined || item.source !== undefined;
  const mark = status === 'idle' ? null : status;
  return (
    <button
      {...props}
      type="button"
      tabIndex={roving.tabIndex}
      onFocus={() => {
        roving.onFocus();
        onFocusChange(true);
      }}
      onBlur={(event) => {
        props.onBlur?.(event);
        onFocusChange(false);
      }}
      className="tg-match-pair__piece tg-press"
      data-status={status}
      data-lit={status === 'correct' || status === 'not-yet' || undefined}
      data-second={second || undefined}
      lang={mark ? undefined : 'en'}
      aria-disabled={matched || undefined}
    >
      <span className="tg-state" data-visible={mark ? true : undefined} />
      <WordFace text={item.text} word={item.word} source={item.source} size={picture ? 'sm' : 'md'} caption={!picture || matched} spot={status !== 'correct' && status !== 'not-yet'} />
      {mark && <span className="tg-hidden">{words[mark]}</span>}
      <FaceBadge status={mark} />
    </button>
  );
}

export function MatchPair({ label, left, right, onMatch, onDone, testID, className, id, ref }: MatchPairProps) {
  const messages = useMessages(MatchPairTexts);
  const effects = useEffects();
  const keyboardId = useId();
  const [note, setNote] = useState<{ key: string; text: ReactNode } | null>(null);
  /** Çiftin önce dokunulan yanı: önce o basar, eşi hemen ardından. */
  const [firsts, setFirsts] = useState<Record<string, MatchSide>>({});
  const game = useMatchPairs({
    left,
    right,
    onMatch: (pairId) => {
      effects.sound('match');
      effects.haptic('correct');
      setNote({ key: `matched-${pairId}`, text: withWord(messages.matched, left.find((item) => item.pairId === pairId)?.text) });
      onMatch?.(pairId);
    },
    onNotYet: () => setNote({ key: 'not-yet', text: messages['not-yet'] }),
    onDone: (attempts) => {
      setNote({ key: 'done', text: messages.done });
      onDone?.(attempts);
    },
  });
  const { selected, notYet, matched } = game;

  // Eşleşmeyen ikili okunacak kadar durur, sonra sessizce kapanır. Yeni dokunuş beklemez.
  const settle = useEffectEvent(game.settle);
  useEffect(() => {
    if (!notYet) return;
    const timer = setTimeout(settle, timing.memoryHold);
    return () => clearTimeout(timer);
  }, [notYet]);

  // Bulunan parça Tab sırasından çıkar. Odak üstündeyken durağı bırakmaz: yoksa Shift + Tab aynı sütunda kalırdı.
  const [focused, setFocused] = useState<string | null>(null);
  const skips = (items: readonly MatchPairItem[]) => (index: number) => matched.includes(items[index]!.pairId) && items[index]!.id !== focused;
  const rovings = {
    left: useRoving({ count: left.length, isDisabled: skips(left) }),
    right: useRoving({ count: right.length, isDisabled: skips(right) }),
  };
  const line = selected ? { key: selected.id, text: withWord(messages.selected, (selected.side === 'left' ? left : right).find((item) => item.id === selected.id)?.text) } : note;
  const column = (side: MatchSide, items: readonly MatchPairItem[]) => (
    <div className="tg-match-pair__column" role="group" aria-label={messages[side]} aria-describedby={keyboardId} onKeyDown={rovings[side].onKeyDown}>
      {items.map((item, index) => (
        <Piece
          key={item.id}
          item={item}
          status={game.status(side, item)}
          second={(firsts[item.pairId] ?? side) !== side}
          joins={selected !== null && selected.side !== side}
          roving={rovings[side].item(index)}
          onFocusChange={(now) => setFocused(now ? item.id : null)}
          onPress={() => {
            if (selected && selected.side !== side) setFirsts((held) => ({ ...held, [item.pairId]: selected.side }));
            game.select(side, item.id);
          }}
        />
      ))}
    </div>
  );
  return (
    <div ref={ref} id={id} className={cx('tg-match-pair', className)} role="group" aria-label={label} data-testid={testID}>
      <div className="tg-match-pair__columns">
        {column('left', left)}
        {column('right', right)}
        {/* Cümlenin yerinde belirir: orada yazı varken susar. */}
        <KeyboardHint id={keyboardId} quiet={line !== null}>
          {messages.keyboard}
        </KeyboardHint>
      </div>
      <p className="tg-match-pair__message" role="status">
        {line && <span key={line.key}>{line.text}</span>}
      </p>
    </div>
  );
}
