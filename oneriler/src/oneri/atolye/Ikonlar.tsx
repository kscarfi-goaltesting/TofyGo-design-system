import { useEffect, useRef, useState } from 'react';
import * as ikonlar from '@ds/icons';
import type { IconData } from '@ds/icons';
import { Ikon } from '../duvar/Kesim.tsx';

/** On iki ikon. Basılan ikon iki saniye onay olur: telefonda söz için yer yoktur. Başka markanın paketinde olmayan ad atlanır. */
const adlar = ['PassportStampIcon', 'ListenIcon', 'FlashcardsIcon', 'StarIcon', 'SpellSprintIcon', 'AirplaneIcon', 'MicrophoneIcon', 'BookIcon', 'GlobeIcon', 'CameraIcon', 'CalendarIcon', 'ClockIcon'] as const;
const hepsi = ikonlar as unknown as Record<string, IconData | undefined>;
const sayi = Object.keys(hepsi).filter((ad) => ad.endsWith('Icon')).length;
const on = adlar.filter((ad) => hepsi[ad]).slice(0, 12);

export function Ikonlar() {
  const [kopyalanan, setKopyalanan] = useState<string>();
  const saat = useRef<number>(undefined);
  useEffect(() => () => clearTimeout(saat.current), []);
  const kopyala = async (ad: string, kap: HTMLElement) => {
    // Portal başka belgededir: pano da o belgenin penceresinden istenir.
    await kap.ownerDocument.defaultView!.navigator.clipboard.writeText(ad);
    setKopyalanan(ad);
    clearTimeout(saat.current);
    saat.current = window.setTimeout(() => setKopyalanan(undefined), 2000);
  };
  return (
    <div className="on-atolye__ikonlar">
      <ul className="on-atolye__izgara">
        {on.map((ad) => (
          <li key={ad}>
            <button type="button" aria-label={`${ad} adını kopyala`} onClick={({ currentTarget }) => void kopyala(ad, currentTarget)}>
              <Ikon ikon={kopyalanan === ad ? ikonlar.CheckCircleIcon : hepsi[ad]!} />
            </button>
          </li>
        ))}
      </ul>
      <p aria-live="polite">{kopyalanan ? `${kopyalanan} kopyalandı.` : `${sayi} ikondan ${on.length} tanesi.`}</p>
    </div>
  );
}
