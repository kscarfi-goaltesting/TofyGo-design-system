import type { AudioAdapterEvent, VideoSource } from '@ds/core';
import { silentAudio } from './demo-sound.ts';
import { pictures, scenes } from './index.ts';

const file = (lines: readonly string[]) =>
  `data:text/vtt;charset=utf-8,${encodeURIComponent(`WEBVTT\n\n${lines.map((line, at) => `00:${String(at * 4).padStart(2, '0')}.000 --> 00:${String(at * 4 + 3.5).padStart(4, '0')}00\n${line}`).join('\n\n')}`)}`;

/** Örnek filmin altyazısı, iki dilde. */
export const demoCaptions = [
  { source: file(['This is Istanbul.', 'A ferry goes across the water.\nLook at the birds!', 'The tea stand is open.']), lang: 'en', label: 'English' },
  { source: file(['Burası İstanbul.', 'Bir vapur suyun üstünden geçiyor.\nKuşlara bak!', 'Çay tezgâhı açık.']), lang: 'tr', label: 'Türkçe' },
] as const;

const stills: [name: string, picture: string][] = [['london', scenes.london], ['ants', pictures.antNest]];

/** Dosyası olmayan videonun yerine geçer: görüntü tek karedir, yalnızca süre ilerler. */
export const pretendVideo = (source: VideoSource, emit: (event: AudioAdapterEvent) => void) => ({
  ...silentAudio(12)(source, emit),
  setMuted: () => {},
  view: <img src={stills.find(([name]) => String(source).includes(name))?.[1] ?? scenes.istanbul} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />,
});
