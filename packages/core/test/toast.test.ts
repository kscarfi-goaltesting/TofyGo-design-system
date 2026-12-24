import { describe, expect, it } from 'vitest';
import { createToastQueue } from '../src/logic/index.ts';
import { fakeClock } from './helpers.ts';

const open = () => {
  const clock = fakeClock();
  const queue = createToastQueue<string>({ clock });
  return { clock, queue, shown: () => queue.get().current?.content ?? null };
};

describe('haber sırası', () => {
  it('aynı anda tek haber gösterir, sıradaki 6 saniye sonra gelir', () => {
    const { clock, queue, shown } = open();
    queue.show('bir');
    queue.show('iki');
    expect(shown()).toBe('bir');
    clock.advance(5999);
    expect(shown()).toBe('bir');
    clock.advance(1);
    expect(shown()).toBe('iki');
    clock.advance(6000);
    expect(shown()).toBeNull();
    expect(clock.pending()).toBe(0);
  });

  it('eylemi olan 10 saniye kalır, süresiz olan kendiliğinden kapanmaz', () => {
    const { clock, queue, shown } = open();
    queue.show('geri al', { hasAction: true });
    clock.advance(9999);
    expect(shown()).toBe('geri al');
    clock.advance(1);
    expect(shown()).toBeNull();
    queue.show('kalıcı', { duration: null });
    clock.advance(1_000_000);
    expect(shown()).toBe('kalıcı');
  });

  it('dokunma ve odakta süre durur, kalan süreyle devam eder', () => {
    const { clock, queue, shown } = open();
    queue.show('haber');
    clock.advance(1000);
    queue.pause('hover');
    queue.pause('focus');
    clock.advance(60_000);
    expect(shown()).toBe('haber');
    queue.resume('hover');
    expect(queue.get().paused).toBe(true);
    clock.advance(60_000);
    queue.resume('focus');
    expect(queue.get().paused).toBe(false);
    clock.advance(4999);
    expect(shown()).toBe('haber');
    clock.advance(1);
    expect(shown()).toBeNull();
  });

  it('bitmek üzereyken bırakılan haber en az iki saniye daha okunur', () => {
    const { clock, queue, shown } = open();
    queue.show('haber');
    clock.advance(5900);
    queue.pause('touch');
    queue.resume('touch');
    clock.advance(1999);
    expect(shown()).toBe('haber');
    clock.advance(1);
    expect(shown()).toBeNull();
  });

  it('üstündeyken kapatılan haber yenisini durdurmaz', () => {
    const { clock, queue, shown } = open();
    queue.show('bir');
    queue.show('iki');
    queue.pause('hover');
    queue.dismiss();
    expect(queue.get()).toMatchObject({ paused: false });
    expect(shown()).toBe('iki');
    clock.advance(6000);
    expect(shown()).toBeNull();
  });

  it('uygulama arka plandayken yeni haberin süresi işlemez', () => {
    const { clock, queue, shown } = open();
    queue.pause('hidden');
    queue.show('haber');
    clock.advance(60_000);
    expect(shown()).toBe('haber');
    queue.resume('hidden');
    clock.advance(6000);
    expect(shown()).toBeNull();
  });

  it('aynı kimlik yerine geçer, bekleyen haber çıkarılabilir', () => {
    const { clock, queue, shown } = open();
    queue.show('kaydediliyor', { id: 'save', duration: null });
    queue.show('kaydedildi', { id: 'save' });
    expect(shown()).toBe('kaydedildi');
    const second = queue.show('iki');
    queue.dismiss(second);
    expect(queue.get().waiting).toEqual([]);
    clock.advance(6000);
    expect(shown()).toBeNull();
  });

  it('temizleyince zamanlayıcı da kalmaz', () => {
    const { clock, queue, shown } = open();
    queue.show('bir');
    queue.show('iki');
    queue.clear();
    expect(shown()).toBeNull();
    expect(clock.pending()).toBe(0);
  });
});
