import type { AudioAdapterEvent } from '@tofygo/core';
import { silentAudio } from './demo-sound.ts';
import { pictures, scenes } from './index.ts';

const file = (lines: readonly string[]) =>
  `data:text/vtt;charset=utf-8,${encodeURIComponent(`WEBVTT\n\n${lines.map((line, at) => `00:${String(at * 4).padStart(2, '0')}.000 --> 00:${String(at * 4 + 3.5).padStart(4, '0')}00\n${line}`).join('\n\n')}`)}`;

/** İki dilde örnek altyazı. */
export const demoCaptions = [
  { source: file(['This is Istanbul.', 'A ferry goes across the water.\nLook at the birds!', 'Tofy wants a simit.']), lang: 'en', label: 'English' },
  { source: file(['Burası İstanbul.', 'Bir vapur suyun üstünden geçiyor.\nKuşlara bak!', 'Tofy simit istiyor.']), lang: 'tr', label: 'Türkçe' },
] as const;

const stills: [name: string, picture: string][] = [['london', scenes.london], ['ants', pictures.antNest]];

/** Native'de videoyu uygulama oynatır; önizleme `TofyProvider`'a bu örneği verir. Görüntü tek karedir, yalnızca süre ilerler. */
export const pretendVideo = (source: string, emit: (event: AudioAdapterEvent) => void) => ({
  ...silentAudio(12)(source, emit),
  setMuted: () => {},
  view: <img src={stills.find(([name]) => source.includes(name))?.[1] ?? scenes.istanbul} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />,
});
