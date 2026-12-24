import { AvatarGroupTexts, useMessages, type AvatarGroupProps as CoreAvatarGroupProps } from '@tofygo/core';
import { Avatar } from '../Avatar/Avatar.tsx';
import { cx } from '../internal/cx.ts';
import type { WebProps } from '../internal/web-props.ts';

export interface AvatarGroupProps extends CoreAvatarGroupProps, WebProps<HTMLUListElement> {}

export function AvatarGroup({ label, avatars, max = Infinity, size = 'md', testID, className, id, ref }: AvatarGroupProps) {
  const messages = useMessages(AvatarGroupTexts);
  const rest = avatars.length - max;
  return (
    // Safari imi kaldırılmış listeyi liste saymaz; rol onu geri verir.
    <ul ref={ref} id={id} role="list" aria-label={label} className={cx('tg-avatar-group', className)} data-size={size} data-testid={testID}>
      {avatars.slice(0, max).map(({ id: key, ...person }) => (
        <li key={key}>
          <Avatar {...person} size={size} />
        </li>
      ))}
      {rest > 0 && (
        <li className="tg-avatar-group__more">
          <span aria-hidden="true">+{rest}</span>
          <span className="tg-hidden">{messages.more(rest)}</span>
        </li>
      )}
    </ul>
  );
}
