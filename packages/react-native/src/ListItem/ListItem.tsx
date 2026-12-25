import { Children, Fragment, use, useState } from 'react';
import { StyleSheet, Text as NativeText, useWindowDimensions, View } from 'react-native';
import { letterWidth, longestWord, type ListItemProps as CoreListItemProps, type ListProps as CoreListProps } from '@ds/core';
import { CheckCircleIcon, ChevronRightIcon } from '@ds/icons';
import { overrideColors, type Tokens, type TypeStyle } from '@ds/tokens/native';
import { Divider } from '../Divider/Divider.tsx';
import { Icon } from '../Icon/Icon.tsx';
import { TokensContext, useTokens } from '../AppProvider/context.ts';
import { restOfRow, RowContext, useRowItem } from '../internal/container.tsx';
import { InkContext, InTextContext } from '../internal/ink.ts';
import { ListContext } from '../internal/list.ts';
import { Mark } from '../internal/Mark.tsx';
import type { NativeProps } from '../internal/native-props.ts';
import { PressBox, pressedState } from '../internal/press.tsx';
import { StateLayer } from '../internal/StateLayer.tsx';
import { fromTokens } from '../internal/styles.ts';
import { textScale } from '../internal/text-scale.ts';

export interface ListProps extends CoreListProps, NativeProps {}
export interface ListItemProps extends CoreListItemProps, NativeProps {}

/** Kapalı satırda ikonlar ve verilen parçalar da yazının rengindedir. */
const disabledTokens = fromTokens((t: Tokens) => {
  const ink = t.listItem.text.disabled;
  return overrideColors(t, { 'text.soft': ink, 'icon.default': ink, 'icon.soft': ink, 'icon.primary': ink, 'icon.reward': ink });
});

export function List({ children, label, divided, testID, style, ref }: ListProps) {
  const t = useTokens();
  const rowItem = useRowItem();
  const gap = t.listItem.rowGap;
  return (
    <ListContext value={true}>
      <View ref={ref} testID={testID} role="list" aria-label={label} style={[{ gap: divided ? (gap - t.lineWidth.divider) / 2 : gap }, rowItem, style]}>
        {divided
          ? Children.toArray(children).map((row, index) => (
              // Süs çizgisi iki satırın tam ortasındadır, satırların yerini değiştirmez.
              <Fragment key={index}>
                {index > 0 && <Divider />}
                {row}
              </Fragment>
            ))
          : children}
      </View>
    </ListContext>
  );
}

export function ListItem({ title, description, icon, leading, trailing, onPress, selected, disabled, size, accessibilityLabel, testID, style, ref }: ListItemProps) {
  const t = useTokens();
  const rowItem = useRowItem();
  const listed = use(ListContext);
  const { fontScale } = useWindowDimensions();
  const [tight, setTight] = useState(false);
  const key = size ?? 'default';
  const token = t.listItem;
  const selectable = selected !== undefined;
  const ink = disabled ? token.text.disabled : token.text.title;
  const soft = disabled ? token.text.disabled : token.text.description;
  const words = typeof trailing === 'string' || typeof trailing === 'number';
  const hasTrailing = trailing !== undefined && trailing !== null && trailing !== false;
  const leads = onPress && !selectable && !disabled;
  /** Yazının en uzun kelimesinin eni. */
  const word = (text: unknown, { fontSize }: TypeStyle) => (typeof text === 'string' ? longestWord(text) * letterWidth * fontSize * textScale(fontSize, fontScale) : 0);
  const end = selectable || leads ? token.gap[key] + t.size.icon.sm - (leads ? token.arrowPull : 0) : 0;
  const least = Math.max(word(title, token.title[key]), word(description, token.description[key]), word(trailing, token.trailing)) + end;

  const box = [
    styles.row,
    tight && styles.wrap,
    {
      columnGap: token.gap[key],
      rowGap: token.wrapGap,
      // Basılan satırlar aralıksız dizilir: dokunma alanı komşuya taşamaz, satırın kendisi 48 px olur.
      minHeight: onPress ? Math.max(token.height[key], t.size.touch) : token.height[key],
      paddingVertical: description ? token.paddingBlock[key] : token.inset,
      // Yazı kabın öbür içeriğiyle hizalıdır; basılı ve seçili zemin iki yana taşar.
      paddingHorizontal: token.bleed,
      marginHorizontal: -token.bleed,
      borderRadius: token.radius,
    },
  ];
  const inside = (
    <TokensContext value={disabled ? disabledTokens(t) : t}>
      <InkContext value={ink}>
        {selectable && <StateLayer under visible={selected} fill={token.fill.selected} border={token.border.selected} line={t.lineWidth.selected} radius={token.radius} />}
        {(leading || icon) && (
          <View style={[styles.center, { minWidth: token.tile[key] }, !leading && { height: token.tile[key], borderRadius: token.tileRadius, backgroundColor: size === 'sm' ? 'transparent' : token.fill.tile }]}>{leading ? <RowContext value="aligned">{leading}</RowContext> : <Icon icon={icon!} />}</View>
        )}
        {/* En uzun kelime ikonun yanına sığmıyorsa yazı ikonun altına iner; işaret ve ok yazının yanında kalır. */}
        <View onLayout={({ nativeEvent: { layout } }) => layout.width > 0 && layout.width < least && setTight(true)} style={[styles.main, { gap: token.gap[key] }, tight && [styles.whole, { width: least }]]}>
          {/* Başlık tek satırda kalırsa sondaki bilgi yanında durur, kalmazsa altına iner. Kural her boyda aynıdır; ok satırın sonunda kalır. */}
          <View style={[styles.body, { columnGap: token.gap[key], rowGap: token.wrapGap }]}>
            <View style={[styles.text, description ? { minWidth: token.textBasis } : undefined]}>
              <NativeText style={[token.title[key], { color: ink }]}>{title}</NativeText>
              {description && (
                <View style={styles.across}>
                  <NativeText style={[token.description[key], styles.quiet, { color: soft }]}>
                    <InTextContext value={token.description[key]}>{description}</InTextContext>
                  </NativeText>
                </View>
              )}
            </View>
            {hasTrailing && <View style={styles.shrink}>{words ? <NativeText style={[token.trailing, { color: soft }]}>{trailing}</NativeText> : trailing}</View>}
          </View>
          {selectable && <Mark icon={CheckCircleIcon} visible={selected} tone="primary" />}
          {leads && <Icon icon={ChevronRightIcon} tone="soft" style={{ marginEnd: -token.arrowPull }} />}
        </View>
      </InkContext>
    </TokensContext>
  );

  return (
    <View role={listed ? 'listitem' : undefined} style={[rowItem, style]}>
      {onPress ? (
        <PressBox
          ref={ref}
          testID={testID}
          still
          onPress={onPress}
          inactive={disabled}
          moment={selectable ? 'select' : 'tap'}
          pressedFill={selected ? token.fill.selectedPressed : token.fill.pressed}
          radius={token.radius}
          within={selected ? t.lineWidth.selected : 0}
          aria-label={accessibilityLabel}
          {...pressedState(selected)}
          style={box}
        >
          {inside}
        </PressBox>
      ) : (
        // Yalnızca yazıdan oluşan satır tek seferde okunur. İçinde başka bir parça varsa ekran okuyucu ona da ulaşabilmelidir.
        <View ref={ref} testID={testID} accessible={!hasTrailing || words} aria-label={accessibilityLabel} aria-selected={selected} style={box}>
          {inside}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center' },
  // Dar kap bir kez ölçülünce en, en uzun kelimeninkidir: Yoga yazıyı ancak o da sığmazsa alta indirir. Baştan yazılmaz,
  // yazısı kadar duran kapta uzun ad kelime kelime bölünürdü.
  wrap: { flexWrap: 'wrap', alignContent: 'center' },
  whole: { flexShrink: 0, maxWidth: '100%' },
  main: { ...restOfRow, flexDirection: 'row', alignItems: 'center' },
  center: { flexShrink: 0, alignItems: 'center', justifyContent: 'center' },
  body: { ...restOfRow, flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center' },
  text: { flexGrow: 1, flexShrink: 1, flexBasis: 'auto' },
  // Uzun açıklama yer istemez, kalan yere sarılır: bilginin yerini yalnızca başlık belirler. Satırın içinde sıfırdan büyür;
  // `minWidth: '100%'` ile olmaz: Yoga yazının boyunu sıfır enle ölçer ve satır ekran boyu uzar.
  across: { flexDirection: 'row' },
  quiet: { width: 0, flexGrow: 1 },
  shrink: { flexShrink: 1 },
});
