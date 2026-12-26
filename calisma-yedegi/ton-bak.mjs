import { getTokens } from '/home/user/tofygo-design-system/packages/tokens/dist/native.js';
for (const theme of ['light', 'dark']) for (const audience of ['child', 'adult']) {
  const t = getTokens({ theme, audience });
  console.log(theme, audience, 'card.fill', t.card.fill, 'card.border', t.card.border, 'canvas', t.surface.canvas, 'lifted', t.surface.lifted, 'raised', t.surface.raised);
  console.log('  ', Object.entries(t.tone).map(([name, v]) => `${name} ${v.surface}/${v.emblem}`).join('  '));
}
