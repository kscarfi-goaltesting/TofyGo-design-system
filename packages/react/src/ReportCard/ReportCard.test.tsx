import { describe, expect, it, vi } from 'vitest';
import { userEvent } from 'vitest/browser';
import { expectNoAxeProblems, render } from '../../test/render.tsx';
import { Button } from '../Button/Button.tsx';
import { Text } from '../Text/Text.tsx';
import { ReportCard } from './ReportCard.tsx';

const next = 'Speaking, 10 minutes.';

describe('ReportCard', () => {
  it('adını başlığından alan bir yazıdır ve yapılacak tek işle biter', async () => {
    const onPress = vi.fn();
    const screen = await render(
      <ReportCard title="Deniz’s week" summary="Deniz can follow a short talk." nextStep={next} action={<Button onPress={onPress}>Open lesson</Button>}>
        <Text>Four tasks.</Text>
      </ReportCard>,
      { audience: 'adult' },
    );
    const card = screen.getByRole('article', { name: 'Deniz’s week' });
    await expect.element(screen.getByRole('heading', { level: 2, name: 'Deniz’s week' })).toBeVisible();
    expect(card.element().textContent).toBe(`Deniz’s weekDeniz can follow a short talk.Four tasks.Next step${next}Open lesson`);
    await userEvent.click(screen.getByRole('button', { name: 'Open lesson' }));
    expect(onPress).toHaveBeenCalledOnce();
    await expectNoAxeProblems(screen.container);
  });

  it('yüklenirken yalnızca adı ve yer tutucu durur, sonra okuyucuya söylenir', async () => {
    const screen = await render(<ReportCard title="Class 4B" summary="Ready." nextStep={next} loading />, { audience: 'adult' });
    expect(screen.container.querySelector('.ds-skeleton')).not.toBeNull();
    expect(screen.getByText(next).query()).toBeNull();
    await expect.poll(() => screen.getByRole('status').element().textContent, { timeout: 2500 }).toBe('Loading the report');
  });

  it('yapılacak işin yeri beklerken de ayrılır: kutusu tek satırlık cümleyle aynı boydadır, yazısı ve butonu veriyle gelir', async () => {
    const card = (loading: boolean) => <ReportCard title="Class 4B" nextStep={next} action={loading ? <Button>Open lesson</Button> : undefined} loading={loading} />;
    const screen = await render(card(true), { audience: 'adult' });
    const boxes = () => [...screen.container.querySelectorAll('.ds-report-card__next')];
    const lines = () => [...screen.container.querySelectorAll('.ds-skeleton')].map((line) => line.getBoundingClientRect().top).sort((a, b) => a - b);
    const waiting = boxes()[0]!.getBoundingClientRect().height;
    const places = lines();
    expect(boxes().map((box) => box.textContent)).toEqual(['']);
    expect(screen.getByRole('button').query()).toBeNull();
    await screen.update(card(false));
    // Yer tutucu olduğu yerde solar: çizgileri kutusunda kalır. Görüntünün yeri tam piksele yuvarlanır.
    expect(Math.max(...lines().map((top, index) => Math.abs(top - places[index]!)))).toBeLessThanOrEqual(1);
    await expect.element(screen.getByText(next)).toBeVisible();
    // Yer tutucu solunca tek kutu kalır.
    await expect.poll(() => boxes().length).toBe(1);
    expect(Math.abs(boxes()[0]!.getBoundingClientRect().height - waiting)).toBeLessThanOrEqual(2);
  });

  it('bilgi yokken cümle içeriğin yerine geçer, yapılacak iş yine yazar', async () => {
    const screen = await render(<ReportCard title="Class 4B" nextStep={next} />, { audience: 'adult' });
    await expect.element(screen.getByText('The report starts after the first lesson.')).toBeVisible();
    await expect.element(screen.getByText(next)).toBeVisible();
    await screen.update(
      <ReportCard title="Class 4B" nextStep={next} emptyText="The first report comes on Monday.">
        <Text>Old numbers</Text>
      </ReportCard>,
    );
    await expect.element(screen.getByText('The first report comes on Monday.')).toBeVisible();
    expect(screen.getByText('Old numbers').query()).toBeNull();
  });

  it('butonun yazısı bölünmez: sığıyorsa cümlenin yanında, sığmıyorsa altındadır', async () => {
    const place = async (width: number, label: string) => {
      const screen = await render(
        <div style={{ width }}>
          <ReportCard title="Deniz’s week" nextStep="Kelimenin anlamını cümlenin gelişinden çıkarma alıştırması, 10 dakika." action={<Button size="md">{label}</Button>} />
        </div>,
        { audience: 'adult' },
      );
      const box = (selector: string) => screen.container.querySelector(selector)!.getBoundingClientRect();
      const [button, sentence, next] = [screen.getByRole('button').element().getBoundingClientRect(), box('.ds-report-card__step'), box('.ds-report-card__next')];
      await screen.unmount();
      // Firefox konumu kayan noktayla verir: 600 yerine 600,00002.
      expect(button.right, `${width} px`).toBeLessThanOrEqual(next.right - 16 + 0.5);
      return { height: button.height, place: button.left >= sentence.right ? 'beside' : button.top >= sentence.bottom ? 'below' : 'over' };
    };
    // 48 px tek satırlık butonun boyudur.
    expect(await place(640, 'Open lesson')).toEqual({ height: 48, place: 'beside' });
    expect(await place(390, 'Open lesson')).toEqual({ height: 48, place: 'below' });
    expect(await place(640, 'Çıkarım yapma alıştırmasını şimdi birlikte aç')).toEqual({ height: 48, place: 'below' });
  });

  it('dar kapta taşmaz', async () => {
    const screen = await render(
      <div style={{ width: 240 }}>
        <ReportCard size="lg" title="Okuduğunu değerlendirebilme" nextStep="Kelimenin anlamını cümlenin gelişinden çıkarma alıştırması, 10 dakika." testID="card" action={<Button size="md">Open lesson</Button>} />
      </div>,
      { audience: 'adult' },
    );
    const card = screen.getByTestId('card').element();
    expect(card.scrollWidth).toBeLessThanOrEqual(card.clientWidth);
  });
});
