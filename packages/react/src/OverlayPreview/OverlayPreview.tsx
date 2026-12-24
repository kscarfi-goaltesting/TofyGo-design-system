import type { ReactNode } from 'react';
import { PreviewContext } from '../internal/preview.ts';

/** Açık katmanı gövdeye değil bulunduğu yere çizer: belge, kural çizimi, görsel test. Perde, odak tuzağı ve kaydırma kilidi yoktur; ürün ekranında kullanılmaz. */
export function OverlayPreview({ children }: { children: ReactNode }) {
  return <PreviewContext value>{children}</PreviewContext>;
}
