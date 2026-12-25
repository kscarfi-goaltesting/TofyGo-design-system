import { useState, type ReactNode } from 'react';
import { Platform, StyleSheet, View, type ViewStyle } from 'react-native';
import type { Tokens } from '@ds/tokens/native';
import { useTokens } from '../AppProvider/context.ts';

/** Klavyeyle gelen odağın halkası. */
export const focusRing = (t: Tokens): ViewStyle => ({ outlineWidth: t.lineWidth.focus, outlineOffset: t.offset.focus, outlineColor: t.border.focus, outlineStyle: 'solid' });

/** Tarayıcıdaki önizleme kendi halkasını çizmesin. */
export const noRing: ViewStyle = { outlineWidth: 0, outlineStyle: 'solid' };

/** Dokunuşta native zaten odak vermez; web görünümünde tarayıcıya sorulur. */
export const isKeyboardFocus = (event: { target: unknown }): boolean => {
  if (Platform.OS !== 'web') return true;
  const target = event.target as { matches?: (selector: string) => boolean };
  return target.matches?.(':focus-visible') ?? false;
};

/**
 * Kayan alan klavyeyle de kayar. Odak ondayken halkası görünen yerin içinde ve içeriğin üstünde durur: içindekiler halkayı örtmez, çevresi kesmez.
 * `place` görünen yer, kutusundan taşıyorsa kadarını söyler. `focus` ile `noRing` kayan alana, `ring` onun yanına verilir.
 */
export function useScrollRing(place?: ViewStyle): { focus: { onFocus: (event: { target: unknown; currentTarget: unknown }) => void; onBlur: () => void }; ring: ReactNode } {
  const t = useTokens();
  const [focused, setFocused] = useState(false);
  return {
    focus: {
      // İçindeki bir parçanın odağı da buraya çıkar, o sayılmaz.
      onFocus: (event) => setFocused(event.target === event.currentTarget && isKeyboardFocus(event)),
      onBlur: () => setFocused(false),
    },
    ring: focused && <View style={[StyleSheet.absoluteFill, styles.ring, { borderWidth: t.lineWidth.focus, borderColor: t.border.focus, borderRadius: t.radius.inner }, place]} aria-hidden />,
  };
}

const styles = StyleSheet.create({ ring: { pointerEvents: 'none' } });
