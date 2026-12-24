import { StyleSheet, type ImageStyle, type TextStyle, type ViewStyle } from 'react-native';
import type { Tokens } from '@tofygo/tokens/native';
import { useTokens } from '../TofyProvider/context.ts';

type NamedStyles = Record<string, ViewStyle | TextStyle | ImageStyle>;

/**
 * Token'dan stil: `const useStyles = createStyles((t) => ({ box: { padding: t.space.md } }))`.
 * Aynı kapsam için bir kez hesaplanır. Bileşen hangi temada olduğunu bilmez.
 */
export function createStyles<const T extends NamedStyles>(create: (t: Tokens) => T): () => T {
  const styles = fromTokens((tokens) => StyleSheet.create(create(tokens)) as T);
  return () => styles(useTokens());
}

/** Token'dan hesaplanan her değer: aynı kapsam için bir kez. Anahtar kareler böyle yazılır; her çizimde yeni nesne hareketi baştan başlatırdı. */
export function fromTokens<T>(create: (t: Tokens) => T): (t: Tokens) => T {
  const cache = new WeakMap<Tokens, { value: T }>();
  return (tokens) => {
    let known = cache.get(tokens);
    if (!known) cache.set(tokens, (known = { value: create(tokens) }));
    return known.value;
  };
}
