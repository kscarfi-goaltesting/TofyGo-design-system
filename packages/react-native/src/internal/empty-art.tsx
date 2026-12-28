import { StyleSheet, View } from 'react-native';
import { isCharacterPose, type EmptyStateProps } from '@ds/core';
import { useTokens } from '../AppProvider/context.ts';
import { CharacterStage } from '../CharacterStage/CharacterStage.tsx';
import { Icon } from '../Icon/Icon.tsx';

export type EmptyArtProps = Pick<EmptyStateProps, 'character'> & Required<Pick<EmptyStateProps, 'icon' | 'size'>>;

/** Boş ekranın çizimi: karakter ya da "burası dolacak" diyen kesik çizgili damga yeri. Çocuk ekranında elle basılacakmış gibi eğik durur. */
export function EmptyArt({ icon, character, size }: EmptyArtProps) {
  const t = useTokens();
  const { place, radius, border } = t.emptyState;
  if (character) return <CharacterStage {...(isCharacterPose(character) ? { pose: character } : { motion: character })} size={size === 'lg' ? 'xl' : size} alt="" />;
  return (
    <View style={[styles.place, { width: place[size], height: place[size], borderRadius: radius[size], borderWidth: t.lineWidth.control, borderColor: border, transform: [{ rotate: `${-t.tilt.mark}deg` }] }]}>
      <Icon icon={icon} size={size} tone="primary" />
    </View>
  );
}

const styles = StyleSheet.create({
  place: { alignItems: 'center', justifyContent: 'center', borderStyle: 'dashed', borderCurve: 'continuous' },
});
