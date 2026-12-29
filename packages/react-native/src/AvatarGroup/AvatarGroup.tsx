import { StyleSheet, Text, View } from 'react-native';
import { AvatarGroupTexts, joinList, realLimit, useLocale, useMessages, type AvatarGroupProps as CoreAvatarGroupProps } from '@ds/core';
import { Avatar } from '../Avatar/Avatar.tsx';
import { useTokens } from '../AppProvider/context.ts';
import type { NativeProps } from '../internal/native-props.ts';

export interface AvatarGroupProps extends CoreAvatarGroupProps, NativeProps {}

/** Ekran okuyucu grubu tek durakta okur: "Class 4A: Deniz, Mira and 3 more people". */
export function AvatarGroup({ label, avatars, max = Infinity, size = 'md', shape = 'rounded', testID, style, ref }: AvatarGroupProps) {
  const t = useTokens();
  const messages = useMessages(AvatarGroupTexts);
  const { locale } = useLocale();
  const shown = avatars.slice(0, realLimit(max));
  const rest = avatars.length - shown.length;
  const names = joinList([...shown.map(({ name }) => name).filter(Boolean), ...(rest > 0 ? [messages.more(rest)] : [])], locale);
  const side = t.avatar.size[size];
  const gap = t.avatar.gap[size];
  const type = size === 'sm' ? t.type.helperStrong : size === 'md' ? t.type.label : t.type.number;
  return (
    <View ref={ref} testID={testID} accessible role="img" aria-label={`${label}: ${names}`} style={[styles.row, { gap }, style]}>
      {shown.map(({ id, ...person }) => (
        <Avatar key={id} {...person} size={size} shape={shape} decorative />
      ))}
      {rest > 0 && (
        <View style={[styles.more, { minWidth: side, height: side, paddingHorizontal: gap, borderRadius: t.avatar.radius[shape === 'circle' ? 'circle' : size], backgroundColor: t.avatar.more.fill }]}>
          <Text style={[type, styles.count, { color: t.avatar.more.text }]}>{`+${rest}`}</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', flexWrap: 'wrap' },
  more: { alignItems: 'center', justifyContent: 'center', borderCurve: 'continuous' },
  count: { fontVariant: ['tabular-nums'] },
});
