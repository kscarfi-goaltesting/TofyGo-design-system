import { characterSpot, journeyRoad, printsPerRoad } from '/home/user/tofygo-design-system/packages/core/src/logic/journey-path.ts';
for (const shape of ['tall','wide'] as const) for (const count of [3,4,5,7,8]) {
  const road = journeyRoad(count, shape); let wrong = 0, all = 0, most = 0; const single: string[] = [];
  for (let at = 0; at < count; at++) for (let to = 0; to < count; to++) if (at !== to) {
    const steps = printsPerRoad * Math.abs(to - at); let last = road.stops[at]!; let turns = 0, before: number | null = null;
    for (let step = 0; step < steps; step++) { const s = characterSpot(road, { at, to, step, reached: Math.max(at, to), ratio: 0 } as never, steps); const dx = s.x - last.x; all++; if (Math.abs(dx) > road.print && Math.sign(dx) !== s.faces) wrong++; if (before !== null && before !== s.faces) turns++; before = s.faces; last = s as never; }
    if (Math.abs(to - at) === 1 && turns) single.push(`${at}→${to}:${turns}`);
    most = Math.max(most, turns / Math.abs(to - at));
  }
  console.log(shape, count, 'yanlış', wrong, '/', all, 'yol başına en çok dönüş', most, 'tek yolda dönen', single.join(' ') || 'yok');
}
