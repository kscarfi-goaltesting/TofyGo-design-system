import { cityNames, scenes } from '@ds/art';
import { describe, expect, it } from 'vitest';
import { hasScene } from '../src/logic/scene-card.ts';

describe('sahne kartı', () => {
  it('ekran markanın hangi şehrin sahnesini çizdiğini önceden bilir', () => {
    for (const city of cityNames) expect(hasScene(city), city).toBe(Object.hasOwn(scenes, city));
    for (const unknown of ['new-carthage', 'toString']) expect(hasScene(unknown), unknown).toBe(false);
  });
});
