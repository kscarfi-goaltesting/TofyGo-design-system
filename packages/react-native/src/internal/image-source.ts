import type { ImageSourcePropType } from 'react-native';
import type { ImageSource } from '@ds/core';

/** `require('./cat.png')` olduğu gibi, adres `{ uri }` olarak. */
export const imageSource = (source: ImageSource): ImageSourcePropType => (typeof source === 'number' ? source : { uri: source });
