import { useEffect, useState } from 'react';
import { Linking, Platform, Settings } from 'react-native';

export interface Address {
  page: string;
  query: Record<string, string>;
}

/** `tofygo://tour?part=1/3` → `{ page: 'tour', query: { part: '1/3' } }` */
export function readAddress(address: string | null | undefined): Address {
  const [page = '', rest = ''] = (address ?? '').replace(/^\w+:\/\//, '').split('?');
  const pairs = rest
    .split('&')
    .filter(Boolean)
    .map((pair) => pair.split('=').map(decodeURIComponent));
  return { page: page.replace(/\/$/, ''), query: Object.fromEntries(pairs) };
}

/** iOS bağlantıyı açmadan önce soru sorar. Orada sayfa açılış parametresiyle verilir: `-tofy "tour?part=1/3"`. */
const launch = Platform.OS === 'ios' ? (Settings.get('tofy') as string | undefined) : undefined;

/** Uygulama hangi sayfayla açıldı. */
export function useAddress(): Address | null {
  const [address, setAddress] = useState(() => (launch ? readAddress(launch) : null));
  useEffect(() => {
    if (!launch) void Linking.getInitialURL().then((url) => setAddress(readAddress(url)));
    const { remove } = Linking.addEventListener('url', ({ url }) => setAddress(readAddress(url)));
    return remove;
  }, []);
  return address;
}
