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

/** Uygulama hangi sayfayla açıldı. iOS bağlantıyı açmadan önce soru sorar, orada açılış parametresi de okunur: `-tofy "tour?part=1/3"`. */
export function useAddress(): Address | null {
  const [address, setAddress] = useState<Address | null>(null);
  useEffect(() => {
    const given = Platform.OS === 'ios' ? (Settings.get('tofy') as string | undefined) : undefined;
    if (given) setAddress(readAddress(given));
    else void Linking.getInitialURL().then((url) => setAddress(readAddress(url)));
    const { remove } = Linking.addEventListener('url', ({ url }) => setAddress(readAddress(url)));
    return remove;
  }, []);
  return address;
}
