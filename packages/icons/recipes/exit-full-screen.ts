import { defineIcon, stroke } from '../build/lib/recipe.ts';

const corner = (x: number, y: number, dx: number, dy: number) =>
  stroke([[x, y + 5.5 * dy], [x, y], [x + 5.5 * dx, y]], { width: 2.75, radius: 2.5 });

export default defineIcon({
  layers: [{ add: [corner(9, 9, -1, -1), corner(15, 9, 1, -1), corner(15, 15, 1, 1), corner(9, 15, -1, 1)] }],
});
