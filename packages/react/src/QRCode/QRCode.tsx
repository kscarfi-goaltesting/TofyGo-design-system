import { useMemo } from 'react';
import { letterWidth, qrCode, QRCodeTexts, qrCorners, qrPath, qrView, useMessages, warnOnce, type QRCodeProps as CoreQRCodeProps } from '@ds/core';
import { QrCodeIcon } from '@ds/icons';
import { Icon } from '../Icon/Icon.tsx';
import { Text } from '../Text/Text.tsx';
import { cx } from '../internal/cx.ts';
import type { WebProps } from '../internal/web-props.ts';
import { Whole } from '../internal/whole.tsx';

export interface QRCodeProps extends CoreQRCodeProps, WebProps<HTMLElement> {}

/** Alt yazının harfleri aralıklıdır: en küçük yazıda aralık, harfin enine bu kadar ekler. */
const SPACED = 0.13;

export function QRCode({ value, label, caption, size = 'md', level = 'M', testID, className, id, ref }: QRCodeProps) {
  const texts = useMessages(QRCodeTexts);
  const code = useMemo(() => (value ? qrCode(value, level) : undefined), [value, level]);
  warnOnce(code === null && 'qrcode:long', `Kare koda sığmayan bağlantı çizilmedi (${value.length} harf): ${label}. Kısa bir bağlantı ver.`);
  return (
    <figure ref={ref} id={id} className={cx('ds-qrcode', className)} data-size={size} data-empty={!code || undefined} data-testid={testID}>
      {code ? (
        <svg className="ds-qrcode__code" viewBox={qrView(code)} role="img" aria-label={label}>
          <path className="ds-qrcode__squares" d={qrPath(code, { skipCorners: true })} />
          <path d={qrCorners(code)} />
        </svg>
      ) : (
        <div className="ds-qrcode__place">
          {code === null ? (
            <Text size="helper" align="center">
              <Whole>{texts.tooLong}</Whole>
            </Text>
          ) : (
            <Icon icon={QrCodeIcon} size="lg" tone="soft" />
          )}
        </div>
      )}
      {caption && (
        <figcaption className="ds-qrcode__caption">
          <Whole letter={letterWidth + SPACED}>{caption}</Whole>
        </figcaption>
      )}
    </figure>
  );
}
