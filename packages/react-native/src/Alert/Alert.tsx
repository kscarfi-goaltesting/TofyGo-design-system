import { useRef } from 'react';
import Animated from 'react-native-reanimated';
import type { AlertProps as CoreAlertProps } from '@ds/core';
import { useTokens } from '../AppProvider/context.ts';
import { useAnnounce } from '../internal/announce.ts';
import { ContainerScope, useContainer, useWideItem } from '../internal/container.tsx';
import { useMoves } from '../internal/moving.tsx';
import type { NativeProps } from '../internal/native-props.ts';
import { Notice, useNoticeBox, useNoticeText } from '../internal/notice.tsx';

export interface AlertProps extends CoreAlertProps, NativeProps {}

export function Alert({ title, children, tone = 'info', variant, icon, action, live, testID, style, ref }: AlertProps) {
  const t = useTokens();
  const { reached, onLayout } = useContainer(t.alert.padding * 2);
  const wideItem = useWideItem();
  // Sonradan ortaya çıkan uyarı yukarıdan iner. Giderken beklemez: onu kaldıran uygulamadır, bekleseydi içinde durduğu ekranı da tutardı.
  const { arriving } = useMoves('descend');
  const { tint } = useNoticeBox(tone, variant);
  const text = useNoticeText(tone, title, children);
  // Sonradan geldiği için ilk çizimde de söylenir.
  const shown = useRef(true);
  useAnnounce(live ? text : undefined, shown);
  return (
    <Animated.View ref={ref as never} testID={testID} onLayout={onLayout} style={[{ maxWidth: t.alert.maxWidth, padding: t.alert.padding, borderRadius: t.alert.radius, backgroundColor: t.alert.fill }, tint && { padding: t.alert.padding - t.lineWidth.control, borderWidth: t.lineWidth.control, borderColor: tint.edge, backgroundColor: tint.fill }, wideItem, live && arriving, style]}>
      <ContainerScope reached={reached}>
        <Notice tone={tone} variant={variant} icon={icon} title={title} action={action} arrives={live}>
          {children}
        </Notice>
      </ContainerScope>
    </Animated.View>
  );
}
