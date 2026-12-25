import { StyleSheet, View } from 'react-native';
import { hasCharacter } from '@ds/brand';
import { isCharacterPose, warnOnce, type EmptyStateProps as CoreEmptyStateProps } from '@ds/core';
import { EmblemIcon } from '@ds/icons';
import { Heading } from '../Heading/Heading.tsx';
import { Icon } from '../Icon/Icon.tsx';
import { Text } from '../Text/Text.tsx';
import { CharacterStage } from '../CharacterStage/CharacterStage.tsx';
import { useApp, useTokens } from '../AppProvider/context.ts';
import { RowContext, useWideItem } from '../internal/container.tsx';
import type { NativeProps } from '../internal/native-props.ts';

export interface EmptyStateProps extends CoreEmptyStateProps, NativeProps {}

export function EmptyState({ title, description, action, icon = EmblemIcon, character, size = 'md', testID, style, ref }: EmptyStateProps) {
  const t = useTokens();
  const { audience } = useApp();
  // Uzun başlık alt satıra iner: hizalı dizide kutunun eni başlıktan değil kaptan gelir.
  const wideItem = useWideItem();
  const sizes = t.emptyState;
  const side = sizes.place[size];
  if (character && audience === 'adult') warnOnce('empty-state:character', `Yetişkin ekranında karakter durmaz, yerine ikon çizildi: "${title}".`);
  return (
    <View ref={ref} testID={testID} style={[styles.box, { gap: sizes.gap, paddingVertical: sizes.padding[size] }, wideItem, style]}>
      {character && hasCharacter && audience === 'child' ? (
        <CharacterStage {...(isCharacterPose(character) ? { pose: character } : { motion: character })} size={size === 'lg' ? 'xl' : size} alt="" />
      ) : (
        // Boş damga yeri: kesik çizgi "burası dolacak" der. Çocuk ekranında elle basılacakmış gibi eğik durur.
        <View
          style={[
            styles.place,
            { width: side, height: side, borderRadius: sizes.radius[size], borderWidth: t.lineWidth.control, borderColor: sizes.border, transform: [{ rotate: `${-t.tilt.mark}deg` }] },
          ]}
        >
          <Icon icon={icon} size={size} tone="primary" />
        </View>
      )}
      <View style={[styles.text, { gap: sizes.textGap, maxWidth: t.size.content.narrow }]}>
        <Heading level={2} size={size === 'lg' ? 'title' : 'card'} align="center">
          {title}
        </Heading>
        {description !== undefined && <Text align="center">{description}</Text>}
      </View>
      <RowContext value="aligned">{action}</RowContext>
    </View>
  );
}

const styles = StyleSheet.create({
  box: { alignItems: 'center', maxWidth: '100%' },
  place: { alignItems: 'center', justifyContent: 'center', borderStyle: 'dashed', borderCurve: 'continuous' },
  text: { width: '100%', alignItems: 'center' },
});
