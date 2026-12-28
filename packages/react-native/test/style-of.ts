import { StyleSheet, type ViewStyle } from 'react-native';
import type { CSSAnimationProperties, CSSTransitionProperties } from 'react-native-reanimated';
import type { TestInstance } from 'test-renderer';

/**
 * Öğeye yazılan stil. Testte arayüz iş parçacığı yoktur, hareket kareyle ölçülemez: yolu, süresi ve iki ucu buradan okunur.
 * Reanimated kendi alanlarını çizilen öğeden ayıklar, testte ilk yazılanı `jestInlineStyle` olarak bırakır.
 */
export const styleOf = ({ props }: TestInstance) => (StyleSheet.flatten((props.jestInlineStyle ?? props.style) as ViewStyle) ?? {}) as ViewStyle & CSSTransitionProperties & CSSAnimationProperties;
