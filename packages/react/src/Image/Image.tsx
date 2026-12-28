import { useCallback, useState, type CSSProperties } from 'react';
import type { ImageProps as CoreImageProps, ImageSource } from '@ds/core';
import { ImageIcon } from '@ds/icons';
import { Icon } from '../Icon/Icon.tsx';
import { Text } from '../Text/Text.tsx';
import { cx } from '../internal/cx.ts';
import type { WebProps } from '../internal/web-props.ts';

export interface ImageProps extends CoreImageProps, WebProps<HTMLDivElement> {}

type Outcome = 'ready' | 'empty';

export function Image({ source, alt, ratio = '4:3', width, fit = 'cover', corner = 'inner', fallback, priority, onLoad, onError, testID, className, id, ref }: ImageProps) {
  const [known, setKnown] = useState<{ source: ImageSource; outcome: Outcome }>();
  const state = source === '' ? 'empty' : known?.source === source ? known.outcome : 'loading';
  const settle = useCallback((outcome: Outcome) => setKnown((last) => (last?.source === source && last.outcome === outcome ? last : { source, outcome })), [source]);

  // Önbellekteki görsel ilk karede hazırdır, zemin hiç görünmez. Sunucudan gelen sayfada ise görsel, bileşen uyanmadan
  // inmiş ya da inememiş olabilir: o olay bir daha gelmez, sonucu buradan okunur.
  const check = useCallback(
    (image: HTMLImageElement | null) => {
      if (!image?.complete) return;
      if (image.naturalWidth > 0) settle('ready');
      else image.decode().then(() => settle('ready'), () => settle('empty'));
    },
    [settle],
  );

  return (
    <div
      ref={ref}
      id={id}
      className={cx('ds-image', className)}
      style={{ '--_ratio': ratio.replace(':', '/') } as CSSProperties}
      data-state={state}
      data-width={width}
      data-fit={fit}
      data-corner={corner}
      data-priority={priority || undefined}
      data-testid={testID}
    >
      <img
        key={source}
        ref={check}
        className="ds-image__art"
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : undefined}
        decoding="async"
        draggable={false}
        src={source === '' ? undefined : String(source)}
        onLoad={() => {
          settle('ready');
          onLoad?.();
        }}
        onError={() => {
          settle('empty');
          onError?.();
        }}
      />
      {state === 'empty' && fallback !== undefined && <div className="ds-image__fallback">{fallback}</div>}
      {/* Adı `img` söylemeyi sürdürür; ekrandaki yazı ikinci kez okunmaz. */}
      {state === 'empty' && fallback === undefined && alt && (
        <div className="ds-image__fallback" aria-hidden>
          <div className="ds-image__icon">
            <Icon icon={ImageIcon} tone="soft" />
          </div>
          <Text size="helper" align="center">
            {alt}
          </Text>
        </div>
      )}
    </div>
  );
}
