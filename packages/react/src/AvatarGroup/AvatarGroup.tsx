import { AvatarGroupTexts, realLimit, useMessages, type AvatarGroupProps as CoreAvatarGroupProps } from '@ds/core';
import { Avatar } from '../Avatar/Avatar.tsx';
import { cx } from '../internal/cx.ts';
import type { WebProps } from '../internal/web-props.ts';

export interface AvatarGroupProps extends CoreAvatarGroupProps, WebProps<HTMLUListElement> {}

export function AvatarGroup({ label, avatars, max: most = Infinity, size = 'md', shape = 'rounded', testID, className, id, ref }: AvatarGroupProps) {
  const messages = useMessages(AvatarGroupTexts);
  const max = realLimit(most) ?? avatars.length;
  const rest = avatars.length - max;
  return (
    // Safari imi kaldırılmış listeyi liste saymaz; rol onu geri verir.
    <ul ref={ref} id={id} role="list" aria-label={label} className={cx('ds-avatar-group', className)} data-size={size} data-shape={shape} data-testid={testID}>
      {avatars.slice(0, max).map(({ id: key, ...person }) => (
        <li key={key}>
          <Avatar {...person} size={size} shape={shape} />
        </li>
      ))}
      {rest > 0 && (
        <li className="ds-avatar-group__more">
          <span aria-hidden="true">+{rest}</span>
          <span className="ds-hidden">{messages.more(rest)}</span>
        </li>
      )}
    </ul>
  );
}
