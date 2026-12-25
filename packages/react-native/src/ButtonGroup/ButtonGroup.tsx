import { Children, cloneElement, Fragment, isValidElement, useState, type ReactElement, type ReactNode } from 'react';
import { StyleSheet, useWindowDimensions, View, type LayoutChangeEvent, type StyleProp, type ViewStyle } from 'react-native';
import { ControlGroupContext, useGroupSize, useShape, type ButtonGroupProps as CoreButtonGroupProps, type ControlSize } from '@ds/core';
import { Button } from '../Button/Button.tsx';
import { IconButton } from '../IconButton/IconButton.tsx';
import { ToggleButton } from '../ToggleButton/ToggleButton.tsx';
import { useTokens } from '../AppProvider/context.ts';
import { RowContext, useRowItem } from '../internal/container.tsx';
import type { NativeProps } from '../internal/native-props.ts';
import { JointContext } from '../internal/press.tsx';
import { useRoom } from '../internal/room.ts';

export interface ButtonGroupProps extends CoreButtonGroupProps, NativeProps {}

type Part = ReactElement<{ children?: ReactNode; trigger?: ReactNode; icon?: unknown; size?: ControlSize; style?: StyleProp<ViewStyle> }>;
const isPart = (node: ReactNode): node is Part => isValidElement(node);

/** Grubun butonları. Koşula bağlı butonları saran fragment da açılır. */
function partsOf(children: ReactNode, at = ''): { key: string; part: Part }[] {
  return Children.toArray(children).flatMap((part) => {
    if (!isPart(part)) return [];
    const key = `${at}${part.key}`;
    return part.type === Fragment ? partsOf(part.props.children, key) : [{ key, part }];
  });
}

/** Butonun kendisi. Tooltip'in `children`'ı ve menünün `trigger`'ı içinde de aranır. */
function buttonIn(part: Part): Part | null {
  if (part.type === Button || part.type === IconButton || part.type === ToggleButton) return part;
  const next = part.props.trigger ?? part.props.children;
  return isPart(next) ? buttonIn(next) : null;
}

/** Aynı butonu bulur ve ona yeni bir stil giydirir. */
function dress(part: Part, style: ViewStyle): Part {
  if (buttonIn(part) === part) return cloneElement(part, { style: [part.props.style, style] });
  const slot = part.props.trigger === undefined ? 'children' : 'trigger';
  const next = part.props[slot];
  return isPart(next) ? cloneElement(part, { [slot]: dress(next, style) }) : part;
}

/** Butonun enini belirleyen her yazı ve ikon. Değişince buton yeniden ölçülür; açılıp kapanması enini değiştirmez. */
function faceOf(value: unknown): string {
  if (typeof value === 'string' || typeof value === 'number') return `${value},`;
  if (Array.isArray(value)) return value.map(faceOf).join('');
  if (isValidElement<object>(value)) return faceOf(Object.values(value.props));
  return value && typeof value === 'object' ? '+' : '';
}

/** Eşit pay: ihtiyacı paydan büyük olan kendi enini alır, kalanı öbürleri bölüşür. */
function shareOf(needs: readonly number[], room: number): number {
  const share = room / needs.length;
  const small = needs.filter((need) => need <= share);
  if (small.length === needs.length || small.length === 0) return share;
  return shareOf(small, needs.reduce((left, need) => (need > share ? left - need : left), room));
}

export function ButtonGroup({ label, children, layout = 'joined', size: own, orientation = 'horizontal', fullWidth = false, shape: ownShape, testID, style, ref }: ButtonGroupProps) {
  const t = useTokens();
  const shape = useShape(ownShape);
  const size = useGroupSize(own);
  const rowItem = useRowItem();
  const { width: screen, fontScale } = useWindowDimensions();
  const { room, onLayout } = useRoom();
  const [sizes, setSizes] = useState<Readonly<Record<string, { width: number; room: number }>>>({});
  /** Odaktaki butonun halkası komşusunun altında kalmaz. */
  const [focused, setFocused] = useState<string | null>(null);

  const joined = layout === 'joined';
  const gap = joined ? t.buttonGroup.seam : t.buttonGroup.gap[size ?? 'md'];
  const parts = partsOf(children).map(({ key, part }) => {
    const button = buttonIn(part);
    return { key, part, face: `${faceOf(part)}${size},${fontScale}`, icon: button?.type === IconButton, side: t.button.height[size ?? button?.props.size ?? 'default'] };
  });

  // Ayrı duran butonlar tek tek alt satıra iner. Bitişik ya da eşit olanlar ya hep yan yanadır ya hep alt alta.
  const whole = joined || fullWidth;
  // Ölçü yuvarlanmış olabilir. Eni elle verilen butonda bir piksellik pay olmazsa son harf alt satıra düşer.
  const slack = 1; // token-dışı: yuvarlama payı
  /** Satır kadar geniş ölçülen butonun asıl eni bilinmez: yer genişleyince yeniden ölçülür. */
  const isMeasured = ({ face }: { face: string }) => {
    const held = sizes[face];
    return held !== undefined && (held.room >= room || held.width < (held.room || room) - slack);
  };
  const known = room > 0 && parts.every(isMeasured);
  const need = ({ face }: { face: string }) => (sizes[face]?.width ?? 0) + (fullWidth ? slack : 0);
  const free = room - (parts.length - 1) * gap;
  const fits = parts.reduce((sum, part) => sum + need(part), 0) <= free + (fullWidth ? 0 : slack);
  const column = orientation === 'vertical' || (whole && known && !fits);
  const equal = fullWidth && known && !column;
  // İlk ölçü gelene kadar yeri ayrılır ama görünmez: grup bir an bölünmüş belirip toplanmaz. Sonraki ölçülerde gizlenmez, butonlar yanıp sönmez.
  const [settled, setSettled] = useState(false);
  if (known && !settled) setSettled(true);
  const waiting = whole && !column && !known && !settled;
  // Alt alta duran ikonlar bir sütunda, yazılar bir sütunda durur. İkonsuz grupta yazı ortada kalır.
  const lined = column && parts.some(({ part, icon }) => !icon && buttonIn(part)?.props.icon);

  // Yazılı butonun yanındaki ikon kare kalır, yer yazınındır.
  const mixed = parts.some(({ icon }) => !icon);
  const isFixed = ({ icon }: { icon: boolean }) => mixed && icon;
  const sharing = parts.filter((part) => !isFixed(part));
  const share = shareOf(sharing.map(need), parts.reduce((left, part) => (isFixed(part) ? left - need(part) : left), free));

  return (
    <ControlGroupContext value={{ shape, size }}>
      <View ref={ref} testID={testID} role="group" aria-label={label} style={[rowItem, fullWidth && styles.full, style]}>
        {/* Yeri bu kutu ölçer ve pencerenin eni değişince yeniden doğar. Eni aynı kalan kutu ölçü bildirmez: sığmayan grup ikiye bölünmüş kalırdı. */}
        <View key={screen} onLayout={onLayout} style={styles.probe} />
        <View style={[styles.parts, { gap }, column ? styles.column : [styles.row, !(whole && known) && styles.wrap], fullWidth && styles.stretch, waiting && { opacity: t.opacity.hidden }]}>
          {parts.map((item, index) => {
            const { key, part, face, icon, side } = item;
            const grows = equal && !isFixed(item);
            const touch = Math.max(side, t.size.touch);
            const measuredIn = isMeasured(item) ? sizes[face]!.room : room;
            return (
              <View
                key={key}
                onFocus={joined ? () => setFocused(key) : undefined}
                onBlur={joined ? () => setFocused(null) : undefined}
                style={[
                  // Butonun boyu buradan gerilir. `flexGrow` ile büyütülseydi Yoga onu ekranın altına kadar uzatabilirdi.
                  column ? styles.column : styles.row,
                  !column && (whole && known ? styles.natural : styles.shrink),
                  equal && (grows && need(item) <= share ? styles.share : { width: need(item) }),
                  focused === key && styles.above,
                ]}
              >
                <JointContext value={joined ? { first: index === 0, last: index === parts.length - 1, vertical: column, inner: t.buttonGroup.radius } : null}>
                  <RowContext value={column ? 'aligned' : grows ? 'fill' : true}>
                    {whole || column ? dress(part, { minWidth: touch, minHeight: joined && column ? touch : side, ...(icon ? { width: 'auto', height: 'auto', flexGrow: grows ? 1 : 0 } : lined && { alignItems: 'flex-start' }) }) : part}
                  </RowContext>
                </JointContext>
                {/* Buton yalnızca yazısı kadar dururken ölçülür. Ölçen kutu yazıyla birlikte yeniden doğar: en aynı kalsa bile ölçüsü gelir. */}
                {whole && !column && !equal && (
                  <View
                    key={`${face}${measuredIn}`}
                    onLayout={({ nativeEvent }: LayoutChangeEvent) => {
                      const { width } = nativeEvent.layout;
                      setSizes((held) => (held[face]?.width === width && held[face].room === measuredIn ? held : { ...held, [face]: { width, room: measuredIn } }));
                    }}
                    style={styles.probe}
                  />
                )}
              </View>
            );
          })}
        </View>
      </View>
    </ControlGroupContext>
  );
}

const styles = StyleSheet.create({
  full: { width: '100%' },
  parts: { alignSelf: 'flex-start', maxWidth: '100%' },
  stretch: { alignSelf: 'stretch' },
  row: { flexDirection: 'row' },
  wrap: { flexWrap: 'wrap' },
  column: { flexDirection: 'column' },
  natural: { flexShrink: 0 },
  shrink: { flexShrink: 1, maxWidth: '100%' },
  // Taban `width` ile verilir: telefon ilk düzenden sonra değişen `flexBasis` değerini okumaz.
  share: { flexGrow: 1, flexShrink: 1, width: 0 },
  above: { zIndex: 1 },
  probe: { ...StyleSheet.absoluteFill, pointerEvents: 'none' },
});
