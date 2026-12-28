import type { ReactElement } from 'react';
import type { MomentName } from '@ds/core';
import { describe, expect, it, vi } from 'vitest';
import { apart, beatsOf, near, problemsIn } from '../../../player/test/flow-rules.ts';
import { AlertDialog, AppOpening, Button, Card, PageHeader, Slider, ToastProvider, useToast } from '../../src/index.ts';
import { feels, hears, play } from './flow.tsx';

const nothing = () => {};
const names = (show: Awaited<ReturnType<typeof play>>) => show.events.map(({ moment }) => moment);

describe.runIf(feels)('Parmağın anları: basıldığı karede, tek tık', () => {
  const touches: [moment: MomentName, ui: ReactElement, index?: number][] = [
    ['tap', <Card onPress={nothing}>Your words</Card>],
    ['back', <PageHeader title="Your words" onBack={nothing} />],
  ];
  it.each(touches)('%s', async (moment, ui, index) => {
    const show = await play(ui, { audience: 'adult' });
    await show.wait(100);
    await show.tap('button', index);
    await show.wait(500);
    expect(problemsIn(show.flow)).toEqual([]);
    expect(names(show)).toEqual([moment]);
    const [event] = show.events;
    expect([event!.at, event!.haptic?.beats]).toEqual([100, [0]]);
    if (event!.sound) expect(event!.sound.beats[0] ?? 0).toBeLessThanOrEqual(near);
  });

  it('silme onaylanınca tek net vuruş gelir, sesi yoktur', async () => {
    const show = await play(<AlertDialog open tone="danger" title="Delete Class 5A?" description="Its reports go too." confirmLabel="Delete the class" onConfirm={nothing} onOpenChange={nothing} />, { audience: 'adult' });
    await show.wait(500);
    const buttons = [...document.querySelectorAll<HTMLElement>('[role="alertdialog"] button')];
    await show.step(() => buttons.find((button) => button.textContent === 'Delete the class')!.click());
    await show.wait(500);
    expect(problemsIn(show.flow)).toEqual([]);
    expect(names(show)).toEqual(['danger']);
    expect(show.events[0]!.sound).toBeUndefined();
    expect(show.events[0]!.haptic?.beats).toEqual([0]);
  });

  it('çentikli çubuk her çentikte bir kez tıklar', async () => {
    const show = await play(<Slider label="Speed" min={0} max={4} step={1} defaultValue={2} />);
    const thumb = show.container.querySelector<HTMLElement>('input[type="range"]')!;
    const to = (value: number) =>
      show.step(() => {
        Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!.call(thumb, String(value));
        thumb.dispatchEvent(new Event('input', { bubbles: true }));
      });
    await to(3);
    await show.wait(200);
    await to(4);
    await show.wait(400);
    expect(problemsIn(show.flow)).toEqual([]);
    expect(names(show)).toEqual(['step', 'step']);
  });
});

describe.runIf(hears)('Kendiliğinden gelenler: yalnızca duyulur', () => {
  it('haber titremez', async () => {
    const Say = () => {
      const toast = useToast();
      return <Button onPress={() => toast.show({ title: 'Your words are saved.' })}>Save</Button>;
    };
    const show = await play(
      <ToastProvider>
        <Say />
      </ToastProvider>,
    );
    await show.tap('button');
    await show.wait(1500);
    expect(problemsIn(show.flow)).toEqual([]);
    expect(names(show).at(-1)).toBe('notice');
    expect(show.events.at(-1)!.haptic).toBeUndefined();
  });

  it('uygulama açılışı: amblem ve harfler ezginin vuruşlarında iner, açılış ezgi vurduktan sonra biter', async () => {
    const onFinish = vi.fn();
    const show = await play(<AppOpening ready onFinish={onFinish} />);
    await show.wait(200);
    expect(names(show)).toEqual(['app-open']);
    const beats = beatsOf(show.events[0], 'sound');
    await show.until(beats.at(-1)!);
    expect(onFinish).not.toHaveBeenCalled();
    await show.wait(3000);
    expect(onFinish).toHaveBeenCalledTimes(1);
    expect(problemsIn(show.flow)).toEqual([]);
    // Amblem basınca izi açılmaya başlar; ilk ve son harf yerine değer. Aradaki harfler ezginin süsüdür.
    const [print] = show.strips('.ds-app-opening__print');
    const letters = show.strips('[class*="ds-app-opening"]').flatMap(({ lands, arrives }) => [lands, arrives].filter((beat) => beat !== undefined));
    expect(apart(beats, print!.starts)).toBeLessThanOrEqual(near);
    for (const strike of [400, 860]) {
      expect(apart(beats, strike)).toBeLessThanOrEqual(near);
      expect(apart(letters, strike)).toBeLessThanOrEqual(near);
    }
    expect(show.events[0]!.haptic).toBeUndefined();
  });
});
