import { capitalize, isDrawnCity, useLocale, type AvatarProps as CoreAvatarProps } from '@ds/core';
import { loadStamp } from '@ds/art';
import { EmblemIcon } from '@ds/icons';
import { Icon } from '../Icon/Icon.tsx';
import { cx } from '../internal/cx.ts';
import { SvgArt } from '../internal/SvgArt.tsx';
import type { WebProps } from '../internal/web-props.ts';

export interface AvatarProps extends CoreAvatarProps, WebProps<HTMLSpanElement> {}

export function Avatar({ name, size = 'md', color = 1, shape = 'rounded', city, item, decorative, testID, className, id, ref }: AvatarProps) {
  const { locale } = useLocale();
  const [initial] = capitalize(name.trim(), locale);
  const picture = item ?? (initial ? undefined : EmblemIcon);
  // Markanın çizmediği şehirde adın baş harfi durur.
  const stamp = !item && city && isDrawnCity(city) ? city : undefined;
  return (
    <span
      ref={ref}
      id={id}
      className={cx('ds-avatar', className)}
      data-size={size}
      data-color={color}
      data-shape={shape}
      data-testid={testID}
      {...(name && !decorative ? { role: 'img', 'aria-label': name } : { 'aria-hidden': true })}
    >
      {picture ? <Icon icon={picture} size={size === 'lg' ? 'lg' : 'sm'} tone="inherit" /> : <span className="ds-avatar__initial">{initial}</span>}
      {stamp && <SvgArt name={stamp} load={() => loadStamp(stamp)} className="ds-avatar__stamp" />}
    </span>
  );
}
