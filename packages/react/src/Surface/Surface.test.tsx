import { surfaceTones } from '@tofygo/core';
import { describe, expect, it } from 'vitest';
import { expectNoAxeProblems, render } from '../../test/render.tsx';
import { Button } from '../Button/Button.tsx';
import { Card } from '../Card/Card.tsx';
import { Heading } from '../Heading/Heading.tsx';
import { Text } from '../Text/Text.tsx';
import { Surface } from './Surface.tsx';

describe('Surface', () => {
  it.each(['light', 'dark'] as const)('%s temada on tonun hepsinde yazı ve buton okunur', async (theme) => {
    const { container } = await render(
      surfaceTones.map((tone) => (
        <Surface key={tone} tone={tone} paw="top-right">
          <Heading level={2}>{tone}</Heading>
          <Text>Twenty-three days on the road.</Text>
          <Text tone="soft">You can change it later.</Text>
          <Button variant="quiet">Skip</Button>
          <Button variant="secondary">Listen</Button>
        </Surface>
      )),
      { theme },
    );
    await expectNoAxeProblems(container);
  });

  it('en yakın yüzey kazanır: koyu yüzeydeki açık yüzey açık temadadır', async () => {
    const { getByTestId } = await render(
      <Surface tone="night">
        <Text testID="on-night">night</Text>
        <Surface tone="street-light">
          <Text testID="on-yellow">yellow</Text>
        </Surface>
      </Surface>,
    );
    expect(getComputedStyle(getByTestId('on-night').element()).color).toBe('rgb(247, 245, 255)');
    expect(getComputedStyle(getByTestId('on-yellow').element()).color).toBe('rgb(58, 36, 98)');
  });

  it('koyu temada renkli kart ışıklı kalır, aynı ton tam ekranda geceye döner', async () => {
    const { getByTestId } = await render(
      <>
        <Surface tone="mint" testID="card">
          <Text testID="on-card">mint</Text>
        </Surface>
        <Surface tone="mint" fill testID="screen">
          <Text testID="on-screen">mint</Text>
        </Surface>
      </>,
      { theme: 'dark' },
    );
    const style = (id: string) => getComputedStyle(getByTestId(id).element());
    expect([style('card').backgroundColor, style('on-card').color]).toEqual(['rgb(200, 240, 208)', 'rgb(58, 36, 98)']);
    expect([style('screen').backgroundColor, style('on-screen').color]).toEqual(['rgb(47, 29, 82)', 'rgb(247, 245, 255)']);
  });

  it.each(['light', 'dark'] as const)('%s temada Passport yüzeyin ana butonu zeminin tersidir; içindeki başka yüzey kendi butonuna döner', async (theme) => {
    const { getByRole } = await render(
      <Surface tone="passport">
        <Button>Continue</Button>
        <Surface tone="night">
          <Button>Start</Button>
        </Surface>
      </Surface>,
      { theme },
    );
    const colors = (name: string) => { const { backgroundColor, color } = getComputedStyle(getByRole('button', { name }).element()); return [backgroundColor, color]; };
    expect(colors('Continue')).toEqual(['rgb(247, 245, 255)', 'rgb(58, 36, 98)']);
    expect(colors('Start')).toEqual(['rgb(181, 150, 233)', 'rgb(58, 36, 98)']);
  });

  it('şehir verilince dev izin parmakları dört ayrı pencere olur, okuyucu onları atlar', async () => {
    const { container, rerender } = await render(
      <Surface paw="bottom-right" city="london">
        We were here!
      </Surface>,
    );
    const paw = container.querySelector('.tg-surface__paw')!;
    expect(paw.querySelectorAll('.tg-paw-window__toe')).toHaveLength(4);
    expect(paw.querySelectorAll('.tg-paw-window__toe[data-own]')).toHaveLength(1);
    expect(paw.querySelector('svg')).toHaveAttribute('aria-hidden', 'true');
    // Şehirler 480 pikselden dar patide seçilmez.
    expect(paw.querySelector('svg')!.getBoundingClientRect().width).toBeGreaterThanOrEqual(480);
    await expect.poll(() => new Set([...paw.querySelectorAll('image')].map((image) => image.getAttribute('href'))).size).toBe(4);
    await rerender(<Surface paw="bottom-right">We were here!</Surface>);
    expect(container.querySelector('.tg-paw-window')).toBeNull();
    expect(container.querySelector('.tg-surface__paw svg')).not.toBeNull();
  });

  it('aynı tonun içindeki kart çizilmez: girintisi, köşesi ve izi kalkar', async () => {
    const { getByTestId } = await render(
      <Surface tone="paper" padding="none">
        <Surface tone="paper" rounded paw="top-right" testID="same">
          We were here!
        </Surface>
        <Surface tone="sun" rounded testID="other">
          <Surface tone="paper" rounded testID="again">
            Tokyo is next.
          </Surface>
        </Surface>
        <Card>
          <Surface tone="paper" rounded testID="card">
            London is next.
          </Surface>
        </Card>
      </Surface>,
    );
    const look = (id: string) => {
      const surface = getByTestId(id).element();
      const { backgroundColor, borderTopLeftRadius } = getComputedStyle(surface);
      const { paddingLeft } = getComputedStyle(surface.querySelector(':scope > .tg-surface__content')!);
      return { ground: backgroundColor !== 'rgba(0, 0, 0, 0)', padding: paddingLeft !== '0px', radius: borderTopLeftRadius !== '0px' };
    };
    expect(look('same')).toEqual({ ground: false, padding: false, radius: false });
    expect(getByTestId('same').element().querySelector('.tg-surface__paw')).toBeNull();
    expect(look('other')).toEqual({ ground: true, padding: true, radius: true });
    expect(look('again')).toEqual({ ground: true, padding: true, radius: true });
    // Card kendi zeminini çizer: içindeki yüzey yine karttır.
    expect(look('card')).toEqual({ ground: true, padding: true, radius: true });
  });
});
