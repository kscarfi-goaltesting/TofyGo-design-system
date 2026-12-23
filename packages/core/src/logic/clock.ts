/** Zamanlayıcının kimliği. Tarayıcıda sayı, başka ortamda nesne olabilir. */
export type TimerHandle = unknown;

/** Saat ve zamanlayıcı. Testte ve yavaş çekimde yerine başkası verilir. */
export interface Clock {
  now(): number;
  setTimeout(run: () => void, ms: number): TimerHandle;
  clearTimeout(handle: TimerHandle): void;
}

/** Cihazın kendi saati. */
export const systemClock: Clock = {
  now: () => Date.now(),
  setTimeout: (run, ms) => setTimeout(run, ms),
  clearTimeout: (handle) => clearTimeout(handle as number),
};
