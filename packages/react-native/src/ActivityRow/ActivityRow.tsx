import type { ActivityRowProps as CoreActivityRowProps } from '@tofygo/core';
import { ListItem } from '../ListItem/ListItem.tsx';
import type { NativeProps } from '../internal/native-props.ts';

export interface ActivityRowProps extends CoreActivityRowProps, NativeProps {}

export function ActivityRow({ time, result, ...row }: ActivityRowProps) {
  return <ListItem {...row} description={time} trailing={result} />;
}
