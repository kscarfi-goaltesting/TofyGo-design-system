import { createContext, use, useCallback, useImperativeHandle, useLayoutEffect, useMemo, useRef, useState, type ReactNode, type Ref, type RefCallback, type RefObject } from 'react';
import type { HostInstance } from 'react-native';
import type { ScreenBox } from '@ds/core';

/** Ekran geçişinin büyüttüğü parça: karakterin uzattığı pasaport, günün izi, damga. */
export type OriginName = 'passport' | 'print' | 'stamp';
interface Origin {
  name: OriginName;
  part: RefObject<HostInstance | null>;
}
/** Bir ekranın kendini bildiren parçaları, ekrandaki sırayla. */
export type Origins = ReadonlySet<Origin>;

const OriginContext = createContext<{ parts: Set<Origin> | null; isTaken: boolean }>({ parts: null, isTaken: false });

/** Bir ekranın çevresinde durur, içindeki parçaları toplar. `isTaken`: geçiş ekrandaki izin yerini aldı. */
export function OriginArea({ ref, isTaken = false, children }: { ref?: Ref<Origins> | undefined; isTaken?: boolean; children: ReactNode }) {
  const [parts] = useState(() => new Set<Origin>());
  useImperativeHandle(ref, () => parts, [parts]);
  return <OriginContext value={useMemo(() => ({ parts, isTaken }), [parts, isTaken])}>{children}</OriginContext>;
}

/** Parça kendini bildirir: geçiş onu bulur, ekran `ref` ve ölçüm yazmaz. Web'de aynı işi sınıf adı görür. */
export function useOrigin(name: OriginName | null): { ref: RefCallback<HostInstance>; isTaken: boolean } {
  const { parts, isTaken } = use(OriginContext);
  const part = useRef<HostInstance>(null);
  const ref = useCallback((box: HostInstance | null) => {
    part.current = box;
  }, []);
  useLayoutEffect(() => {
    if (!parts || !name) return;
    const origin = { name, part };
    parts.add(origin);
    return () => {
      parts.delete(origin);
    };
  }, [parts, name]);
  return { ref, isTaken };
}

/** Ekrandaki ilk parça. */
export const findOrigin = (parts: Origins | null, wanted: OriginName): HostInstance | null => [...(parts ?? [])].find(({ name }) => name === wanted)?.part.current ?? null;

/** Parçanın penceredeki kutusu. Ölçü bilmeyen test ortamında `null`. */
export function boxOf(part: HostInstance | null | undefined): ScreenBox | null {
  if (!part || !('getBoundingClientRect' in part)) return null;
  const { x, y, width, height } = part.getBoundingClientRect();
  return width > 0 ? { x, y, width, height } : null;
}
