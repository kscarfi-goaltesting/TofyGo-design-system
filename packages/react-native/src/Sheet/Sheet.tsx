import type { SheetProps as CoreSheetProps } from '@ds/core';
import { useTokens } from '../AppProvider/context.ts';
import type { NativeProps } from '../internal/native-props.ts';
import { ModalLayer } from '../internal/overlay.tsx';

export interface SheetProps extends CoreSheetProps, NativeProps {}

export function Sheet({ size = 'lg', ...props }: SheetProps) {
  const t = useTokens();
  return <ModalLayer {...props} form="sheet" tallest={t.sheet.tallest[size]} width={t.size.content.default} />;
}
