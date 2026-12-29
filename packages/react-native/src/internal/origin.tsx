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

interface Around {
  areas: readonly Set<Origin>[];
  taken: Taken | undefined;
  /** Ekranda duran karakter kendini haber verir. */
  onCharacter: (() => void) | undefined;
}
const OriginContext = createContext<Around>({ areas: [], taken: undefined, onCharacter: undefined });

interface OriginAreaProps {
  ref?: Ref<Origins> | undefined;
  /** Geçişin yerini aldığı parça. */
  taken?: Taken | undefined;
  /** Bu ekranda bir karakter var: baştan ya da sonradan gelir. */
  onCharacter?: (() => void) | undefined;
  children: ReactNode;
}

/** Bir ekranın çevresinde durur, içindeki parçaları toplar. Geçiş geçişin içinde durabilir: içtekinin parçasını ve karakterini dıştaki de bilir. */
export function OriginArea({ ref, taken, onCharacter, children }: OriginAreaProps) {
  const around = use(OriginContext);
  const [parts] = useState(() => new Set<Origin>());
  const areas = useMemo(() => [...around.areas, parts], [around.areas, parts]);
  const held = taken ?? around.taken;
  const met = useMemo(() => (onCharacter && around.onCharacter ? () => [onCharacter, around.onCharacter].forEach((tell) => tell?.()) : (onCharacter ?? around.onCharacter)), [onCharacter, around.onCharacter]);
  useImperativeHandle(ref, () => parts, [parts]);
  return <OriginContext value={useMemo(() => ({ areas, taken: held, onCharacter: met }), [areas, held, met])}>{children}</OriginContext>;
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

/** Karakter ekranda durduğunu haber verir. Yerini geçişte yürüyen ya da yeni ekrandaki karakter aldıysa `true`. */
export function useCharacterTaken(): boolean {
  const { taken, onCharacter } = use(OriginContext);
  useLayoutEffect(() => onCharacter?.(), [onCharacter]);
  return taken === 'character';
}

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
