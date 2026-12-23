import { defineIcon, stroke } from '../build/lib/recipe.ts';

const corner = (x: number, y: number, dx: number, dy: number) =>
  stroke([[x, y + 5.75 * dy], [x, y], [x + 5.75 * dx, y]], { width: 2.75, radius: 2.5 });

export default defineIcon({
  layers: [{ add: [corner(3.75, 3.75, 1, 1), corner(20.25, 3.75, -1, 1), corner(20.25, 20.25, -1, -1), corner(3.75, 20.25, 1, -1)] }],
});
