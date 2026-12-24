import { capitalize, useLocale, type AvatarProps as CoreAvatarProps } from '@tofygo/core';
import { loadStamp } from '@tofygo/art';
import { PawIcon } from '@tofygo/icons';
import { Icon } from '../Icon/Icon.tsx';
import { cx } from '../internal/cx.ts';
import { SvgArt } from '../internal/SvgArt.tsx';
import type { WebProps } from '../internal/web-props.ts';

export interface AvatarProps extends CoreAvatarProps, WebProps<HTMLSpanElement> {}

export function Avatar({ name, size = 'md', ink = 'passport', city, item, decorative, testID, className, id, ref }: AvatarProps) {
  const { locale } = useLocale();
  const [initial] = capitalize(name.trim(), locale);
  const picture = item ?? (initial ? undefined : PawIcon);
  const stamp = item ? undefined : city;
  return (
    <span
      ref={ref}
      id={id}
      className={cx('tg-avatar', className)}
      data-size={size}
      data-ink={ink}
      data-testid={testID}
      {...(name && !decorative ? { role: 'img', 'aria-label': name } : { 'aria-hidden': true })}
    >
      {picture ? <Icon icon={picture} size={size === 'lg' ? 'lg' : 'sm'} tone="inherit" /> : <span className="tg-avatar__initial">{initial}</span>}
      {stamp && <SvgArt name={stamp} load={() => loadStamp(stamp)} className="tg-avatar__stamp" />}
    </span>
  );
}
