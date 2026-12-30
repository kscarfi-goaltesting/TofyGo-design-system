// Markanın çizim dosyaları ve Figma'daki adları. Ekrandaki çizim dosyasıyla yollarından eşleşir.
import { readFileSync, readdirSync } from 'node:fs';
import { artKey } from '../../apps/docs/figma/cizim-kimligi.ts';
import { root } from './yuk.ts';

export const folders = { 'pictures/word': 'word', 'character/still': 'tofy', 'character/pose': 'tofy-pose', logo: 'logo', 'logo/lockup': 'lockup', 'app-icon': 'app-icon', 'pictures/scene': 'scene', 'pictures/neighbour': 'neighbour', 'pictures/city-view': 'city-view', 'pictures/stamp': 'stamp', 'pictures/printed-stamp': 'printed-stamp', 'pictures/arrow': 'arrow', 'pictures/pattern': 'pattern' } as const;
export const artNames = new Map(
  Object.entries(folders).flatMap(([folder, name]) =>
    readdirSync(new URL(`brands/tofygo/${folder}`, root)).filter((file) => file.endsWith('.svg')).map((file): [string, string] => {
      const svg = readFileSync(new URL(`brands/tofygo/${folder}/${file}`, root), 'utf8');
      return [artKey([...svg.matchAll(/<path[^>]*? d="([^"]+)"/g)].map(([, d]) => d!), svg.includes('<filter')), `${name}/${file.slice(0, -4)}`] as [string, string];
    }).flatMap(([key, name]) => (key.startsWith('d:1-') ? ['', '-cizgi', '-kesik'] : ['']).map((line): [string, string] => [key + line, name])),
  ),
);
