import { defineIcon, rule, stroke } from '../build/lib/recipe.ts';
import { speaker } from './fallback/listen.ts';

const width = rule.line;

// Hoparlörün gövdesi `listen` ikonununkidir: ikisi yan yana durur.
export default defineIcon(({ drawnPart }) => ({
  layers: [
    { part: 'body', add: drawnPart('listen', 'body') ?? speaker },
    { part: 'mark', add: [stroke([[15.75, 9.25], [20.75, 14.75]], { width }), stroke([[20.75, 9.25], [15.75, 14.75]], { width })] },
  ],
}));
