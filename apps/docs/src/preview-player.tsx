import { useEffect } from 'react';
import { createPlayer } from '@ds/player';
import { createMusic } from '@ds/player/music';

/** Önizlemenin tek oynatıcısı; iki Storybook da bunu kullanır. Kapalı başlar: araç çubuğundan açılana kadar hiçbir ses dosyası inmez. */
export const previewPlayer = createPlayer();
createMusic(previewPlayer);

let heard = 'off';
/** Araç çubuğundaki ses anahtarı. Yalnızca değişince yazar: ses ayarı örneğinde kişinin kendi seçimi bozulmaz. */
export function Sound({ value = 'off' }: { value?: string | undefined }) {
  useEffect(() => {
    if (value === heard) return;
    heard = value;
    document.documentElement.dataset.sound = value;
    previewPlayer.settings.set({ effects: value === 'on', haptics: value === 'on' });
  }, [value]);
  return null;
}
