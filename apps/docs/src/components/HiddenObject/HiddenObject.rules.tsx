import type { HiddenObjectTarget } from '@tofygo/core';
import { HiddenObject } from '@tofygo/ui';
import type { RuleExamples } from '../../doc.ts';

const at = (text: string, x: number, y: number, width: number, height: number): HiddenObjectTarget => ({ id: text, text, x, y, width, height });
const bus = at('bus', 0, 0.455, 0.245, 0.5);
const lamp = at('lamp', 0.66, 0.155, 0.075, 0.17);
const flowers = at('flowers', 0.5, 0.67, 0.125, 0.13);
const postbox = at('postbox', 0.325, 0.63, 0.075, 0.22);
const window = at('window', 0.4, 0.35, 0.05, 0.13);
const roof = at('roof', 0.42, 0.22, 0.17, 0.1);
const door = at('door', 0.4, 0.57, 0.05, 0.16);
const rain = at('rain', 0.7, 0.02, 0.06, 0.08);
const road = at('road', 0, 0.91, 0.43, 0.09);

const game = (objects: readonly HiddenObjectTarget[]) => <HiddenObject label="Find the objects" scene="london" alt="A street in the rain." objects={objects} />;

export default {
  'clear-things': { do: game([postbox, bus]), dont: game([window, bus]) },
  'few-objects': { do: game([flowers, lamp, postbox]), dont: game([flowers, lamp, postbox, bus, window, roof, door, rain, road]) },
  'one-word': { do: game([lamp, bus]), dont: game([{ ...lamp, text: 'lamp on the right' }, { ...bus, text: 'bus on the left' }]) },
} satisfies RuleExamples;
