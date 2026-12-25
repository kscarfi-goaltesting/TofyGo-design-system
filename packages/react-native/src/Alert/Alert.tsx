import { useRef } from 'react';
import { View } from 'react-native';
import type { AlertProps as CoreAlertProps } from '@ds/core';
import { useTokens } from '../AppProvider/context.ts';
import { useAnnounce } from '../internal/announce.ts';
import { ContainerScope, useContainer, useWideItem } from '../internal/container.tsx';
import type { NativeProps } from '../internal/native-props.ts';
import { Notice, noticeBox, useNoticeText } from '../internal/notice.tsx';

export interface AlertProps extends CoreAlertProps, NativeProps {}

export function Alert({ title, children, tone = 'info', icon, action, live, testID, style, ref }: AlertProps) {
  const t = useTokens();
  const { reached, onLayout } = useContainer(t.alert.padding * 2);
  const wideItem = useWideItem();
  const text = useNoticeText(tone, title, children);
  // Sonradan geldiği için ilk çizimde de söylenir.
  const shown = useRef(true);
  useAnnounce(live ? text : undefined, shown);
  return (
    <View ref={ref} testID={testID} onLayout={onLayout} style={[{ maxWidth: t.alert.maxWidth, padding: t.alert.padding, borderRadius: t.alert.radius, backgroundColor: t.alert.fill }, noticeBox(t, tone, t.alert), tone === 'danger' && { padding: t.alert.padding - t.lineWidth.control }, wideItem, style]}>
      <ContainerScope reached={reached}>
        <Notice tone={tone} icon={icon} title={title} action={action}>
          {children}
        </Notice>
      </ContainerScope>
    </View>
  );
}
