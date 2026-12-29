import { describe, expect, it } from 'vitest';
import { createCountdown } from '../src/logic/index.ts';
import { fakeClock } from './helpers.ts';

const open = () => {
  const clock = fakeClock();
  let ended = 0;
  const countdown = createCountdown(() => (ended += 1), { clock });
  return { clock, countdown, ended: () => ended };
};

describe('geri sayım', () => {
  it('süre dolunca bir kez haber verir', () => {
    const { clock, countdown, ended } = open();
    countdown.start(6000);
    clock.advance(5999);
    expect(ended()).toBe(0);
    clock.advance(1);
    expect(ended()).toBe(1);
    expect(clock.pending()).toBe(0);
  });

  it('durunca kalanı yazar, bütün nedenler kalkmadan sürmez', () => {
    const { clock, countdown, ended } = open();
    countdown.start(6000);
    clock.advance(1000);
    countdown.pause('hover');
    countdown.pause('focus');
    expect(countdown.get()).toEqual({ left: 5000, paused: true });
    clock.advance(60_000);
    countdown.resume('hover');
    expect(countdown.get().paused).toBe(true);
    countdown.resume('focus');
    clock.advance(4999);
    expect(ended()).toBe(0);
    clock.advance(1);
    expect(ended()).toBe(1);
  });

  it('bitmek üzereyken durduysa devam edince en az iki saniye kalır', () => {
    const { clock, countdown, ended } = open();
    countdown.start(6000);
    clock.advance(5900);
    countdown.pause('touch');
    countdown.resume('touch');
    expect(countdown.get().left).toBe(2000);
    clock.advance(1999);
    expect(ended()).toBe(0);
  });

  it('süresiz haber kendiliğinden bitmez; durdurulan süre haber vermez', () => {
    const { clock, countdown, ended } = open();
    countdown.start(null);
    countdown.pause('hover');
    countdown.resume('hover');
    expect(countdown.get()).toEqual({ left: null, paused: false });
    countdown.start(1000);
    countdown.stop();
    clock.advance(5000);
    expect(ended()).toBe(0);
    expect(clock.pending()).toBe(0);
  });
});
