import { createContext, type RefObject } from 'react';
import { StyleSheet, useWindowDimensions, View, type HostInstance } from 'react-native';
import type { CalendarSize } from '@ds/core';
import type { TypeStyle } from '@ds/tokens/native';
import { useTokens } from '../AppProvider/context.ts';
import { textScale } from './text-scale.ts';
import { fitType } from './whole-words.ts';

/** Kutu yazının bu katından darsa sayının yanında noktaya yer kalmaz. Web'deki ölçüyle aynı. */
const CROWDED = 2.6;

/** Takvimi açan panelin göstereceği gün: seçili olan, yoksa bugün. Takvimin sığmadığı alçak ekranda panel ona kayar. */
export const FirstDayContext = createContext<RefObject<HostInstance | null> | undefined>(undefined);

/** Bir ayın bütün günlerinde aynı olan görünüş. */
export interface DayLook {
  size: CalendarSize;
  /** Kutunun en az boyu. */
  height: number;
  /** Günün adı. */
  name: TypeStyle;
  type: TypeStyle;
  /** Seçili gün. */
  strong: TypeStyle;
  /** Büyük yazıda sayının yanında noktaya yer kalmaz: nokta sayının üstüne çıkar, yazı üstten ve alttan `padding` kadar içeride durur. */
  crowded: boolean;
  padding: number;
}

/** Calendar ile DateRangePicker aynı günü çizer. `cell` kutunun eni; `narrow` hafta satırı olmayan, günün adı sayının altında yazan biçim. */
export function useDayLook(size: CalendarSize, cell: number, narrow: boolean): DayLook {
  const t = useTokens();
  const { calendar: token } = t;
  const { fontScale } = useWindowDimensions();
  const shown = ({ fontSize }: TypeStyle) => fontSize * textScale(fontSize, fontScale);
  // Sayı yastığın içinde kalır: büyük yazıda iki hanesi sığana kadar küçülür.
  const number = (type: TypeStyle) => fitType(type, fontScale, cell / (token.numberWidth * shown(type)));
  const crowded = narrow && cell <= CROWDED * shown(token.type[size]);
  return {
    size,
    // Dar kapta `lg` kutusunun eni `md` kadar iner. Boyu da onunla iner: yastık uzamaz, bütün boylarda aynı biçimdedir.
    height: narrow ? token.day[size] : Math.max(token.day.md, Math.min(token.day[size], cell)),
    // Gün adı kısaltılmaz: büyük yazıda en geniş ad kutusuna sığana kadar yedisi birlikte küçülür. Dar biçimde ad da bugünün çerçevesinin içindedir.
    name: fitType(token.weekday, fontScale, (cell - (narrow ? 2 * (token.inset + t.lineWidth.control) : 0)) / (token.weekdayWidth * shown(token.weekday))),
    type: number(token.type[size]),
    strong: number(token.strong[size]),
    crowded,
    padding: crowded ? token.dot + token.dotGap : 0,
  };
}

export interface TodayMarkProps {
  look: Pick<DayLook, 'size' | 'crowded'>;
  /** Günün adı sayının altında mı? O zaman nokta sayının yanındadır. */
  named: boolean;
  selected: boolean;
}

/** Bugün: ince çerçeve ve bir nokta. Seçili günde çerçeve gider, nokta yazının rengine geçer. */
export function TodayMark({ look, named, selected }: TodayMarkProps) {
  const t = useTokens();
  const { calendar: token } = t;
  const at = look.crowded
    ? ({ top: token.inset, alignSelf: 'center' } as const)
    : named
      ? { top: token.gap + token.inset, right: token.dotBeside }
      : ({ bottom: token.dotGap, alignSelf: 'center' } as const);
  return (
    <View style={[styles.frame, { borderWidth: t.lineWidth.control, borderRadius: token.radius[look.size], borderColor: selected ? 'transparent' : token.today }]}>
      <View style={[styles.dot, { width: token.dot, height: token.dot, borderRadius: t.radius.full, backgroundColor: selected ? token.text.selected : token.today }, at]} />
    </View>
  );
}

const styles = StyleSheet.create({
  frame: { ...StyleSheet.absoluteFill, pointerEvents: 'none' },
  dot: { position: 'absolute' },
});
