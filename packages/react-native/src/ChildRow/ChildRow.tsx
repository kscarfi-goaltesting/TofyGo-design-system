import type { ChildRowProps as CoreChildRowProps } from '@tofygo/core';
import { Avatar } from '../Avatar/Avatar.tsx';
import { ListItem } from '../ListItem/ListItem.tsx';
import type { NativeProps } from '../internal/native-props.ts';

export interface ChildRowProps extends CoreChildRowProps, NativeProps {}

export function ChildRow({ name, activity, avatar, size, ...row }: ChildRowProps) {
  // Ad satırda yazıyor; işaret onu yineler, okunmaz.
  return <ListItem {...row} size={size} title={name} description={activity} leading={<Avatar {...avatar} name={name} size={size === 'sm' ? 'sm' : 'md'} decorative />} />;
}
