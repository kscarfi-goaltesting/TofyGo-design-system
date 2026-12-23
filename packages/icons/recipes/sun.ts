import { circle, defineIcon, stroke } from '../build/lib/recipe.ts';

const ray = (deg: number) => {
  const a = (deg * Math.PI) / 180;
  const at = (r: number): [number, number] => [12 + r * Math.cos(a), 12 + r * Math.sin(a)];
  return stroke([at(8), at(8.9)], { width: 2.2 });
};

export default defineIcon({
  layers: [
    { part: 'disc', add: circle(12, 12, 4.75) },
    { part: 'rays', add: [0, 45, 90, 135, 180, 225, 270, 315].map(ray) },
  ],
});
