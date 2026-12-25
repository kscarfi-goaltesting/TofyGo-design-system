import { createContext, type RefObject } from 'react';
import type { HostInstance } from 'react-native';

/** Basıştan bu kadar ms sonra açılan pencere o basışın sonucu sayılır. Ağdan yanıt bekleyip açılan pencere sayılmaz. */
const SAME_ACT = 500;

let last: { chain: readonly HostInstance[]; at: number } | null = null;

/** Katmanın içindeki butona basılınca, katman kapanmışsa odağın döneceği dıştaki öğeler: önce menünün butonu. */
export const OpenerContext = createContext<RefObject<readonly HostInstance[]>>({ current: [] });

/** Basılan öğeyi aklında tutar. Dialog ve Sheet açan butonu bilmez; web'de bunu tarayıcının odağı söyler. */
export function rememberPress(target: HostInstance, around: readonly HostInstance[]): void {
  last = { chain: [target, ...around], at: Date.now() };
}

/** Şimdi açılan pencereyi açan basış. Az önce basılmadıysa boştur. */
export const latestPress = (): readonly HostInstance[] => (last && Date.now() - last.at < SAME_ACT ? last.chain : []);

/** Zincirde ekranda duran ilk öğe: menü satırından açılan Dialog kapanınca satır yoktur, odak menünün butonuna döner. */
export const stillThere = (chain: readonly HostInstance[]): HostInstance | null => chain.find((target) => target.isConnected !== false) ?? null;

/** Öğenin ekrandaki ortası. Ölçü bilmeyen test ortamında boştur. */
export function centerOf(target: HostInstance | null) {
  if (!target || !('getBoundingClientRect' in target)) return;
  const { x, y, width, height } = target.getBoundingClientRect();
  return { x: x + width / 2, y: y + height / 2 };
}
