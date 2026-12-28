import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated from 'react-native-reanimated';
import { totalVisitedDays, useLocale, useMessages, VisitedDaysTexts, visitedWeek, weekdayNames, type VisitedDaysProps as CoreVisitedDaysProps } from '@ds/core';
import { useTokens } from '../AppProvider/context.ts';
import { useRowItem } from '../internal/container.tsx';
import { animate, fade, settleFrom } from '../internal/motion.ts';
import type { NativeProps } from '../internal/native-props.ts';
import { EmblemPrint, emblemRatio } from '../internal/emblem.tsx';
import { shareOf, useRuler } from '../internal/room.tsx';
import { fromTokens } from '../internal/styles.ts';
import { useTextScale } from '../internal/text-scale.ts';

export interface VisitedDaysProps extends CoreVisitedDaysProps, NativeProps {}

const settle = fromTokens((t) => settleFrom(t.scale.mark));

export function VisitedDays({ days, today, total, size = 'md', testID, style, ref }: VisitedDaysProps) {
  const messages = useMessages(VisitedDaysTexts);
  const { locale } = useLocale();
  const t = useTokens();
  const token = t.visitedDays;
  const rowItem = useRowItem();
  // Açılışta duran izler kıpırdamaz, yalnızca gözün önünde basılan iz oynar.
  const [known] = useState(days);
  // Dar kapta yedi yer birlikte daralır; iz yerinin içinde kalır.
  const [width, setWidth] = useState(0);
  const names = weekdayNames(locale);
  const short = weekdayNames(locale, 'short');
  const { gap } = token;
  // Adın eni fonta, dile ve yazı boyuna bağlıdır. Dar kapta uzun ad kendi yerini genişletir; büyük yazıda yedisi sığmaz, hafta dört ve üç gün olarak iki satıra iner.
  const grown = useTextScale(t.type.helper.fontSize);
  const nameOf = (text: string) => [text, grown].join();
  const { of, ruler } = useRuler(short.map((text) => ({ name: nameOf(text), text, style: t.type.helperStrong })));
  // Ölçü aşağı yuvarlanmış olabilir. Bir piksellik pay olmazsa son harf kesilir.
  const least = short.map((text) => Math.ceil(of(nameOf(text)) ?? 0) + 1); // token-dışı: yuvarlama payı
  const week = 7 * token.spot[size] + 6 * gap;
  const room = width === 0 ? week : Math.min(width, week);
  const inRow = least.reduce((sum, each) => sum + each, 6 * gap) <= room ? 7 : 4;
  /** Sütunun istediği en: alt satırda duran gün de sayılır. */
  const needs = least.slice(0, inRow).map((_, column) => Math.max(...least.filter((_, index) => index % inRow === column)));
  const share = Math.floor(shareOf(needs, room - (inRow - 1) * gap));
  // Kap daha açılmamışken en birkaç pikseldir: eksi boylu iz çizilmez.
  const spot = Math.max(0, Math.min(share, token.spot[size]));
  const inner = Math.max(0, spot - 2 * t.lineWidth.control);
  const sway = token.sway[size];
  return (
    <View ref={ref} testID={testID} style={[{ gap: t.space.sm }, rowItem, style]}>
      <Text style={[t.type.bodyStrong, { color: t.text.default }]}>{messages.total(total ?? totalVisitedDays(days))}</Text>
      {ruler}
      <View role="list" aria-label={messages.week} style={[styles.week, { gap }]} onLayout={({ nativeEvent }) => setWidth(nativeEvent.layout.width)}>
        {visitedWeek(days, today).map(({ day, weekday, visited, isToday }) => {
          const name = names[weekday]!;
          const said = isToday ? (visited ? messages.todayVisited(name) : messages.today(name)) : visited ? messages.visited(name) : name;
          const waiting = isToday && !visited;
          const emblem = waiting ? inner * 0.6 : Math.min(inner, token.emblem[size]);
          const isNew = visited && !known.includes(day);
          return (
            <View key={day} role="listitem" accessible aria-label={said} style={[styles.day, { width: Math.max(spot, share, needs[weekday % inRow]!), gap: token.textGap }]}>
              {/* Bugünün boş yeri, basılmamış damga gibi kesik çizgiyle bekler. */}
              <View style={[styles.spot, { width: spot, height: spot, borderRadius: spot / 2, borderWidth: t.lineWidth.control, borderColor: waiting ? token.today : 'transparent' }]}>
                {/* Sol ayak, sağ ayak: izler yürüyen bir yol gibi dizilir. */}
                <View style={{ width: emblem, height: emblem / emblemRatio, transform: [{ translateY: waiting ? 0 : weekday % 2 ? -sway : sway }] }}>
                  <EmblemPrint size={emblem} color={token.empty} />
                  {visited && (
                    <Animated.View style={[StyleSheet.absoluteFill, isNew && animate([settle(t), t.motion.place], [fade, t.motion.fade])]}>
                      <EmblemPrint size={emblem} color={token.full} />
                    </Animated.View>
                  )}
                </View>
              </View>
              <Text numberOfLines={1} style={isToday ? [t.type.helperStrong, { color: t.text.default }] : [t.type.helper, { color: t.text.soft }]}>
                {short[weekday]}
              </Text>
            </View>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  week: { flexDirection: 'row', flexWrap: 'wrap' },
  day: { alignItems: 'center' },
  spot: { alignItems: 'center', justifyContent: 'center', borderStyle: 'dashed' },
});
