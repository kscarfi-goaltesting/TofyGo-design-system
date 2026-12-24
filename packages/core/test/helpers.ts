import type { Clock } from '../src/logic/clock.ts';
import type { MachineSpec } from '../src/logic/machine.ts';

/** Elle ilerletilen saat. Zamanı gelen işler sırasıyla çalışır. */
export function fakeClock(start = 0) {
  let now = start;
  let count = 0;
  const jobs = new Map<number, { at: number; run: () => void }>();
  const clock: Clock = {
    now: () => now,
    setTimeout(run, ms) {
      count += 1;
      jobs.set(count, { at: now + ms, run });
      return count;
    },
    clearTimeout: (handle) => {
      jobs.delete(handle as number);
    },
  };
  return {
    ...clock,
    /** Bekleyen iş sayısı. */
    pending: () => jobs.size,
    advance(ms: number) {
      const end = now + ms;
      for (;;) {
        const [next] = [...jobs].filter(([, job]) => job.at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0]);
        if (!next) break;
        const [id, job] = next;
        jobs.delete(id);
        now = job.at;
        job.run();
      }
      now = end;
    },
  };
}

/** Sırayla verilen sayıları döner, bitince başa sarar. */
export function fixedRandom(...values: number[]) {
  let at = 0;
  return () => values[at++ % values.length] ?? 0;
}

/** Aynı sırayı üreten rastgele sayı; testi her seferinde aynı kılar. */
export function seededRandom(seed: number) {
  let state = seed;
  return () => {
    state = (state * 1_103_515_245 + 12_345) % 2_147_483_648;
    return state / 2_147_483_648;
  };
}

/** Olayları tek tek uygular, her adımdaki durumu döner. */
export function trail<S, E>(spec: MachineSpec<S, E>, events: readonly E[], from: S = spec.initial): S[] {
  const states = [from];
  for (const event of events) states.push(spec.reduce(states[states.length - 1] as S, event));
  return states;
}
