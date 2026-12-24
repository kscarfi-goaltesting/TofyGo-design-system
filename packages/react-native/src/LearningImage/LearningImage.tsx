import { StyleSheet, Text, View } from 'react-native';
import type { LearningImageProps as CoreLearningImageProps } from '@tofygo/core';
import { useTokens } from '../TofyProvider/context.ts';
import { useRowItem } from '../internal/container.tsx';
import { useInk } from '../internal/ink.ts';
import type { NativeProps } from '../internal/native-props.ts';
import { Picture } from '../internal/picture.tsx';

export interface LearningImageProps extends CoreLearningImageProps, NativeProps {}

export function LearningImage({ source, word, scene, alt, caption, ratio = scene ? '16:9' : '4:3', size = 'lg', testID, style, ref }: LearningImageProps) {
  const t = useTokens();
  const ink = useInk();
  const rowItem = useRowItem();
  const token = t.learningImage;
  return (
    <View ref={ref} testID={testID} style={[styles.figure, rowItem, { gap: token.gap, maxWidth: token.width[size] }, style]}>
      <Picture source={source} word={word} scene={scene} alt={alt} ratio={ratio} corner="card" />
      {caption !== undefined && (
        <Text accessibilityLanguage="en" style={[token.caption, { color: ink }]}>
          {caption}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({ figure: { width: '100%' } });
