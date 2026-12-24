import type { ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import type { TypeStyle } from '@tofygo/tokens/native';

/**
 * Bir satır yazı kadar yüksek kutu; içindeki parça satırın ortasında durur. Android'de büyük yazı doğrusal büyümez:
 * satırın boyu `fontScale` ile çarpılarak bulunmaz. Görünmeyen bir satır onu telefonun kendisine ölçtürür.
 */
export function LineBox({ type, children }: { type: TypeStyle; children: ReactNode }) {
  return (
    <View>
      <Text aria-hidden style={[type, styles.line]}>
        {' '}
      </Text>
      <View style={styles.middle}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  line: { opacity: 0 },
  middle: { ...StyleSheet.absoluteFill, justifyContent: 'center' },
});
