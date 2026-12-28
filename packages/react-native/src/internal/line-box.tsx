import type { ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import type { TypeStyle } from '@ds/tokens/native';

// Bölünmeyen boşluk: tek satıra sıkışınca da yer tutar.
const BLANK = '\u00A0';

/**
 * Bir satır yazı kadar yüksek kutu; içindeki parça satırın ortasında durur. Android'de büyük yazı doğrusal büyümez:
 * satırın boyu `fontScale` ile çarpılarak bulunmaz. Görünmeyen bir satır onu telefonun kendisine ölçtürür.
 */
export function LineBox({ type, children }: { type: TypeStyle; children?: ReactNode }) {
  return (
    <View>
      <Text aria-hidden style={[type, styles.line]}>
        {BLANK}
      </Text>
      <View style={styles.middle}>{children}</View>
    </View>
  );
}

/**
 * Yazının yanında duran parça: kutu, ikon. Kendi eni kadar yer tutar ve yazının ilk satırıyla ortalanır. Satırdan uzunsa
 * üstten ve alttan eşit taşar; satırın yeri değişmez.
 */
export function BesideLine({ type, gap, children }: { type: TypeStyle; gap?: number | undefined; children: ReactNode }) {
  return (
    <View style={styles.beside}>
      <Text aria-hidden numberOfLines={1} style={[type, styles.line, styles.strut]}>
        {BLANK}
      </Text>
      <View style={[styles.still, { gap }]}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  line: { opacity: 0 },
  // Satırla birlikte uzamaz: uzasaydı ikon iki satırlık cümlenin ortasına inerdi.
  beside: { flexDirection: 'row', alignItems: 'center', alignSelf: 'flex-start' },
  // Yalnızca boyu vardır, eni yoktur.
  strut: { width: 1, marginEnd: -1 },
  still: { height: 0, flexDirection: 'row', alignItems: 'center' },
  middle: { ...StyleSheet.absoluteFill, justifyContent: 'center' },
});
