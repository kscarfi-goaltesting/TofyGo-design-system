import { useState } from 'react';
import { afterAll, beforeAll, expect, it, vi } from 'vitest';
import { Button, Dialog, Sheet } from '../src/index.ts';
import { render } from './render.tsx';

/**
 * Dokunmatik cihazda React Aria pencereyi ekran klavyesi için iki kare bekletir. Kendi dosyasındadır: bir yazı alanı odaklandıktan
 * sonra React Aria cihazı klavyenin gerçekten açılıp açılmadığına göre tanır, dokunma noktasına bakmaz.
 */
beforeAll(() => void vi.spyOn(Navigator.prototype, 'maxTouchPoints', 'get').mockReturnValue(5));
afterAll(() => void vi.restoreAllMocks());

const layerOf = () => document.querySelector('.ds-overlay');

it.each([
  ['Dialog', Dialog],
  ['Sheet', Sheet],
])('%s: açılır açılmaz kapanırsa görünmeden sayfada kalmaz, odak butona döner', async (_, Form) => {
  let waiting: boolean | undefined;
  function Flash() {
    const [open, setOpen] = useState(false);
    const show = () => {
      setOpen(true);
      requestAnimationFrame(() => {
        waiting = getComputedStyle(layerOf()!).opacity === '0' && !layerOf()!.hasAttribute('data-entering');
        setOpen(false);
      });
    };
    return (
      <>
        <Button onPress={show}>Save</Button>
        <Form open={open} onOpenChange={setOpen} title="Saving">
          <p>One moment.</p>
        </Form>
      </>
    );
  }
  const { container } = await render(<Flash />);
  const button = container.querySelector('button')!;
  button.focus();
  button.click();
  await expect.poll(() => waiting).toBe(true);
  await expect.poll(layerOf).toBeNull();
  await expect.poll(() => document.activeElement).toBe(button);
});
