import { Text, View } from 'react-native';
import type { LearningImageProps as CoreLearningImageProps } from '@tofygo/core';
import { useTokens } from '../TofyProvider/context.ts';
import { useUpTo } from '../internal/container.tsx';
import { useInk } from '../internal/ink.ts';
import type { NativeProps } from '../internal/native-props.ts';
import { Picture } from '../internal/picture.tsx';

export interface LearningImageProps extends CoreLearningImageProps, NativeProps {}

export function LearningImage({ source, word, scene, alt, caption, ratio = scene ? '16:9' : '4:3', size = 'lg', testID, style, ref }: LearningImageProps) {
  const t = useTokens();
  const ink = useInk();
  const token = t.learningImage;
  const upTo = useUpTo(token.width[size]);
  return (
    <View ref={ref} testID={testID} style={[upTo, { gap: token.gap }, style]}>
      <Picture source={source} word={word} scene={scene} alt={alt} ratio={ratio} corner="card" />
      {caption !== undefined && (
        <Text accessibilityLanguage="en" style={[token.caption, { color: ink }]}>
          {caption}
        </Text>
      )}
    </View>
  );
}
