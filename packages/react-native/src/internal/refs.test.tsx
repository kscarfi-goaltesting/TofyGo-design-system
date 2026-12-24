import { createRef } from 'react';
import type { HostInstance } from 'react-native';
import { render } from '../../test/render.tsx';
import { PressBox } from './press.tsx';
import { TriggerProvider } from './trigger.tsx';

it('butonun kendi `ref`i ile onu açan katmanınki birlikte dolar: ikisi de aynı kutudur', async () => {
  const [own, anchor] = [createRef<HostInstance>(), createRef<HostInstance>()];
  await render(
    <TriggerProvider value={{ ref: anchor }}>
      <PressBox ref={own} pressedFill="transparent" radius={0}>{null}</PressBox>
    </TriggerProvider>,
  );
  expect(own.current).not.toBeNull();
  expect(anchor.current).toBe(own.current);
});
