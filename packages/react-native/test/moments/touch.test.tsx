import type { ReactElement } from 'react';
import type { MomentName } from '@ds/core';
import { fireEvent } from '@testing-library/react-native';
import { apart, beatsOf, near, problemsIn } from '../../../player/test/flow-rules.ts';
import { AlertDialog, AppOpening, Button, ContextMenu, ListItem, PageHeader, ToastProvider, useToast } from '../../src/index.ts';
import { feels, hears, play } from './flow.tsx';

const nothing = () => {};
type Show = Awaited<ReturnType<typeof play>>;
const names = (show: Show) => show.events.map(({ moment }) => moment);
const whenHeard = hears ? describe : describe.skip;
const whenFelt = feels ? describe : describe.skip;

whenFelt('Parmağın anları: basıldığı karede, tek tık', () => {
  const touches: [moment: MomentName, ui: ReactElement, label: string][] = [
    ['tap', <ListItem key="row" title="Your words" onPress={nothing} />, 'Your words'],
    ['back', <PageHeader key="header" title="Your words" onBack={nothing} />, 'Back'],
  ];
  it.each(touches)('%s', async (moment, ui, label) => {
    const show = await play(ui, { audience: 'adult' });
    await show.wait(100);
    await show.press(show.getByRole('button', { name: label }));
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
    await show.press(show.getByRole('button', { name: 'Delete the class' }));
    await show.wait(500);
    expect(problemsIn(show.flow)).toEqual([]);
    expect(names(show)).toEqual(['danger']);
    expect(show.events[0]!.sound).toBeUndefined();
    expect(show.events[0]!.haptic?.beats).toEqual([0]);
  });

  it('basılı tutunca açılan menü, parmak kalkmadan hissedilir', async () => {
    const show = await play(
      <ContextMenu label="Word actions" items={[{ id: 'rename', label: 'Rename', onPress: nothing }]}>
        <ListItem title="Umbrella" onPress={nothing} />
      </ContextMenu>,
    );
    await show.step(() => fireEvent(show.getByRole('button', { name: 'Umbrella' }), 'longPress'));
    await show.wait(500);
    expect(names(show)).toEqual(['hold']);
    expect(show.events[0]!.haptic?.beats).toEqual([0]);
  });
});

whenHeard('Kendiliğinden gelenler: yalnızca duyulur', () => {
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
    await show.press(show.getByRole('button', { name: 'Save' }));
    await show.wait(1500);
    expect(problemsIn(show.flow)).toEqual([]);
    expect(names(show).at(-1)).toBe('notice');
    expect(show.events.at(-1)!.haptic).toBeUndefined();
  });

  it('uygulama açılışı: ezgi amblem, ilk ve son harfle vurur, açılış ondan sonra biter', async () => {
    const onFinish = jest.fn();
    const show = await play(<AppOpening ready onFinish={onFinish} />);
    await show.wait(200);
    expect(names(show)).toEqual(['app-open']);
    const beats = beatsOf(show.events[0], 'sound');
    for (const strike of [200, 400, 860]) expect(apart(beats, strike)).toBeLessThanOrEqual(near);
    await show.until(beats.at(-1)!);
    expect(onFinish).not.toHaveBeenCalled();
    await show.wait(3000);
    expect(onFinish).toHaveBeenCalledTimes(1);
    expect(problemsIn(show.flow)).toEqual([]);
    expect(show.events[0]!.haptic).toBeUndefined();
  });
});
