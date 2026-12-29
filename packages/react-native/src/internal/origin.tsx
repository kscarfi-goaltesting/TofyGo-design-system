import { createContext, use, useCallback, useImperativeHandle, useLayoutEffect, useMemo, useRef, useState, type ReactNode, type Ref, type RefCallback, type RefObject } from 'react';
import type { HostInstance } from 'react-native';
import type { ScreenBox } from '@ds/core';

/** Ekran geçişinin aradığı parça. Büyüttükleri: karakterin uzattığı pasaport, günün izi, damga. Yalnızca var mı diye baktığı: alt menü. */
export type OriginName = 'passport' | 'print' | 'stamp' | 'bar';
/** Geçişin yerini aldığı parça: ekrandaki eşi çekilir. */
export type Taken = OriginName | 'character';
interface Origin {
  name: OriginName;
  part: RefObject<HostInstance | null>;
}
/** Bir ekranın kendini bildiren parçaları, ekrandaki sırayla. */
export type Origins = ReadonlySet<Origin>;

const OriginContext = createContext<{ areas: readonly Set<Origin>[]; taken: Taken | undefined }>({ areas: [], taken: undefined });

/** Bir ekranın çevresinde durur, içindeki parçaları toplar. `taken`: geçişin yerini aldığı parça. Geçiş geçişin içinde durabilir: içtekinin parçasını dıştaki de bilir. */
export function OriginArea({ ref, taken, children }: { ref?: Ref<Origins> | undefined; taken?: Taken | undefined; children: ReactNode }) {
  const around = use(OriginContext);
  const [parts] = useState(() => new Set<Origin>());
  const areas = useMemo(() => [...around.areas, parts], [around.areas, parts]);
  const held = taken ?? around.taken;
  useImperativeHandle(ref, () => parts, [parts]);
  return <OriginContext value={useMemo(() => ({ areas, taken: held }), [areas, held])}>{children}</OriginContext>;
}

/** Parça kendini bildirir: geçiş onu bulur, ekran `ref` ve ölçüm yazmaz. Web'de aynı işi sınıf adı görür. */
export function useOrigin(name: OriginName | null): { ref: RefCallback<HostInstance>; isTaken: boolean } {
  const { areas, taken } = use(OriginContext);
  const part = useRef<HostInstance>(null);
  const ref = useCallback((box: HostInstance | null) => {
    part.current = box;
  }, []);
  useLayoutEffect(() => {
    if (!name) return;
    const origin = { name, part };
    areas.forEach((parts) => parts.add(origin));
    return () => areas.forEach((parts) => parts.delete(origin));
  }, [areas, name]);
  return { ref, isTaken: name !== null && taken === name };
}

/** Geçişte yürüyen karakter ekrandakinin yerini aldı mı? */
export const useCharacterTaken = (): boolean => use(OriginContext).taken === 'character';

/** Ekranda bu parça var mı? */
export const hasOrigin = (parts: Origins | null, wanted: OriginName): boolean => [...(parts ?? [])].some(({ name }) => name === wanted);

/** Ekrandaki ilk parça. */
export const findOrigin = (parts: Origins | null, wanted: OriginName): HostInstance | null => [...(parts ?? [])].find(({ name }) => name === wanted)?.part.current ?? null;

/** Parçanın penceredeki kutusu. Ölçü bilmeyen test ortamında `null`. */
export function boxOf(part: HostInstance | null | undefined): ScreenBox | null {
  if (!part || !('getBoundingClientRect' in part)) return null;
  const { x, y, width, height } = part.getBoundingClientRect();
  return width > 0 ? { x, y, width, height } : null;
}
