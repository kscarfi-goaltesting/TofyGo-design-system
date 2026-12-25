import type { QrLevel } from '../logic/qr.ts';
import type { CommonProps } from './shared.ts';

export const qrCodeSizes = ['sm', 'md', 'lg'] as const;
export type QRCodeSize = (typeof qrCodeSizes)[number];

/** Telefonla okunan kare kod: sınıfa katılma, uygulamayı indirme. Zemini her temada beyazdır, yoksa okunmaz. @adult */
export interface QRCodeProps extends CommonProps {
  /** Kodun taşıdığı yazı: bağlantı ya da sınıf kodu. */
  value: string;
  /** Ne işe yaradığı: "Scan to join class 4A". Ekran okuyucu söyler. */
  label: string;
  /** Kodun altındaki yazı: okutamayan elle yazsın. Sınıf kodunda her zaman verilir. */
  caption?: string | undefined;
  /** Kenar: 128, 192 ya da 240 px. Dar kapta kabına sığar. */
  size?: QRCodeSize | undefined;
  /** Kirlenen ya da uzaktan okunan kodun payı. `M` ekranda, `Q` baskıda. */
  level?: QrLevel | undefined;
}
