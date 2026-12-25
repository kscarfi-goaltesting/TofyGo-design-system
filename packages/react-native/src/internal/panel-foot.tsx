import type { ReactNode, Ref } from 'react';
import { StyleSheet, View, type HostInstance } from 'react-native';
import { commonTexts, useMessages } from '@ds/core';
import { Button } from '../Button/Button.tsx';
import { useTokens } from '../AppProvider/context.ts';
import { restOfRow, RowContext } from './container.tsx';

export interface PanelFootProps {
  /** Seçimin durumu: kaç seçildi, sırada ne var. */
  children?: ReactNode;
  /** Verilmezse silinecek bir şey yoktur, buton çıkmaz. */
  onClear?: (() => void) | false | undefined;
  /** Silme butonunun yazısı, "Temizle" yetmiyorsa. */
  clear?: string | undefined;
  /** Paneli kapatan buton. */
  onDone?: (() => void) | false | undefined;
  done?: Ref<HostInstance> | undefined;
  /** Bölümün boyu: üstündeki liste kalan yere sığar. */
  onHeight?: ((height: number) => void) | undefined;
}

/** Seçimi hemen uygulanan panelin altı: MultiSelect, DateRangePicker ve FilterBar. `ModalLayer`'ın `actions` bölümüne verilir. */
export function PanelFoot({ children, onClear, clear, onDone, done, onHeight }: PanelFootProps) {
  const t = useTokens();
  const common = useMessages(commonTexts);
  return (
    <RowContext value={false}>
      <View onLayout={({ nativeEvent }) => onHeight?.(nativeEvent.layout.height)} style={[styles.foot, { gap: t.overlay.gap }]}>
        {/* Butonun yeri baştan ayrılır: ilk seçimde panel uzamaz. */}
        <View style={[styles.words, { gap: t.space.xs, minHeight: t.size.control.sm }]}>
          <View style={restOfRow}>{children}</View>
          {onClear && (
            <Button variant="quiet" size="sm" onPress={onClear}>
              {clear ?? common.clear}
            </Button>
          )}
        </View>
        {onDone && (
          <Button ref={done} fullWidth onPress={onDone}>
            {common.done}
          </Button>
        )}
      </View>
    </RowContext>
  );
}

const styles = StyleSheet.create({
  foot: { width: '100%' },
  words: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center' },
});
