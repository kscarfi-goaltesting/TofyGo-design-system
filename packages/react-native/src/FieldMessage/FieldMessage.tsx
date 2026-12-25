import { useRef } from 'react';
import { StyleSheet } from 'react-native';
import { useFresh, type FieldMessageProps as CoreFieldMessageProps } from '@ds/core';
import { useAnnounce } from '../internal/announce.ts';
import { useRowItem } from '../internal/container.tsx';
import { FieldMessage as Message, useStatusRules } from '../internal/field.tsx';
import { MovingGroup, Opening } from '../internal/moving.tsx';
import type { NativeProps } from '../internal/native-props.ts';

export interface FieldMessageProps extends CoreFieldMessageProps, NativeProps {}

/** Hazır alanların sonuç cümlesiyle aynı parçadır, gelişi ve gidişi de oradan gelir. Boşken yeri vardır, boyu yoktur: gelen cümle dizinin aralığını değiştirmez. */
export function FieldMessage({ children, status = 'default', id, testID, style, ref }: FieldMessageProps) {
  const message = [children].flat().join('');
  const turn = useFresh(message);
  const shown = useRef(false);
  const rowItem = useRowItem();
  // Uygulama `status`u hep verir, cümle sonra gelir: boş duran parça bir sonuç göstermez.
  useStatusRules(message ? status : 'default', message);
  useAnnounce(message, shown);
  return (
    <MovingGroup>
      <Opening of={message}>{message !== '' && <Message ref={ref} id={id} testID={testID} message={message} status={status} turn={turn} box={StyleSheet.flatten([rowItem, style]) ?? undefined} />}</Opening>
    </MovingGroup>
  );
}
