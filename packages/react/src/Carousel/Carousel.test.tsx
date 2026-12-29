import { useState } from 'react';
import { page, userEvent } from 'vitest/browser';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { pixelOf } from '../../test/pixel.ts';
import { expectNoAxeProblems, render } from '../../test/render.tsx';
import { Button } from '../Button/Button.tsx';
import { Card } from '../Card/Card.tsx';
import { SafeAreaScreen } from '../SafeAreaScreen/SafeAreaScreen.tsx';
import { Stack } from '../Stack/Stack.tsx';
import { Carousel } from './Carousel.tsx';

const cities = ['Istanbul', 'London', 'Tokyo', 'Cairo', 'New York'];
const items = cities.map((city) => ({ id: city, label: city, content: <Button>{`Open ${city}`}</Button> }));
const trackOf = (container: Element) => container.querySelector<HTMLElement>('.ds-carousel__track')!;
const currentDot = (container: Element) => [...container.querySelectorAll('.ds-carousel__dot')].findIndex((dot) => dot.hasAttribute('data-current'));

describe('Carousel', () => {
  afterEach(() => page.viewport(390, 800));

  it('butonlar tek kart geçirir, sonda durur ve yeni kart söylenir', async () => {
    const onChange = vi.fn();
    const { getByRole, getByText, container } = await render(<Carousel label="Cities" items={items} defaultValue={3} onChange={onChange} />);
    await expect.element(getByRole('region', { name: 'Cities' })).toHaveAttribute('aria-roledescription', 'carousel');
    await expect.element(getByRole('button', { name: 'Open Cairo' })).toBeInViewport();
    const next = getByRole('button', { name: 'Next' });
    await userEvent.click(next);
    expect(onChange).toHaveBeenCalledExactlyOnceWith(4);
    expect(currentDot(container)).toBe(4);
    await expect.element(getByText('New York, 5 of 5')).toBeInTheDocument();
    await expect.element(next).toHaveAttribute('aria-disabled', 'true');
    await expect.element(getByRole('button', { name: 'Open New York' })).toBeInViewport({ ratio: 1 });
    await userEvent.click(next, { force: true });
    expect(onChange).toHaveBeenCalledOnce();
    await expectNoAxeProblems(container);
  });

  it('ucu görünen komşu kart, odak halkasını örtmez', async () => {
    const cards = items.map((item) => ({ ...item, content: <Card>{item.content}</Card> }));
    const { container } = await render(
      <div style={{ padding: 24 }}>
        <Carousel label="Cities" items={cards} />
      </div>,
    );
    await userEvent.tab();
    const track = trackOf(container);
    expect(document.activeElement).toBe(track);
    const { outlineColor } = getComputedStyle(track);
    for (const x of [(width: number) => width - 2, () => 1]) expect(await pixelOf(track, (width, height) => [x(width), height / 2])).toBe(outlineColor);
  });

  it('kaydırma yeni durmuşken basılınca nokta yol boyunca yeni kartta kalır', async () => {
    const { getByRole, container } = await render(<Carousel label="Cities" items={items} defaultValue={1} />);
    // İlk yerleştirmenin kaydırma olayı da gelip geçsin.
    await new Promise((resolve) => setTimeout(resolve, 200));
    trackOf(container).dispatchEvent(new Event('scroll'));
    // Yavaş telefon: önceki kaydırmanın "durdu mu" saati dolmuş, ama sırası basıştan sonra geliyor.
    for (const busy = performance.now() + 150; performance.now() < busy; );
    (getByRole('button', { name: 'Next' }).element() as HTMLElement).click();
    const seen = new Set<number>();
    const end = performance.now() + 700;
    while (performance.now() < end) {
      await new Promise(requestAnimationFrame);
      seen.add(currentDot(container));
    }
    expect([...seen]).toEqual([2]);
    await expect.element(getByRole('button', { name: 'Open Tokyo' })).toBeInViewport({ ratio: 1 });
  });

  it('görünmeyen kart Tab ile odak almaz', async () => {
    const { getByRole } = await render(<Carousel label="Cities" items={items} />);
    (getByRole('button', { name: 'Open Istanbul' }).element() as HTMLElement).focus();
    await userEvent.tab();
    await userEvent.tab();
    // Önceki butonu kapalıdır ama yerindedir; aradaki dört kart atlanır.
    await expect.element(getByRole('button', { name: 'Next' })).toHaveFocus();
  });

  it('elle kaydırınca öndeki kart durunca bir kez bildirilir', async () => {
    const onChange = vi.fn();
    const { container } = await render(<Carousel label="Cities" items={items} onChange={onChange} />);
    const track = trackOf(container);
    const [first, second] = track.children as unknown as [HTMLElement, HTMLElement];
    track.scrollTo({ left: 2 * (second.offsetLeft - first.offsetLeft), behavior: 'smooth' });
    await expect.poll(() => onChange.mock.calls).toEqual([[2]]);
    expect(currentDot(container)).toBe(2);
  });

  it('uygulama kabul etmezse kart yerine döner', async () => {
    const { container } = await render(<Carousel label="Cities" items={items} value={0} />);
    const track = trackOf(container);
    track.scrollTo({ left: 300, behavior: 'instant' });
    await expect.poll(() => track.scrollLeft, { timeout: 3000 }).toBe(0);
  });

  it('kap bir an daralıp genişleyince kart yerinde kalır', async () => {
    const onChange = vi.fn();
    const { container } = await render(<Carousel label="Cities" items={items} defaultValue={2} onChange={onChange} />);
    const track = trackOf(container);
    const [first, second] = track.children as unknown as [HTMLElement, HTMLElement];
    const step = () => second.offsetLeft - first.offsetLeft;
    await expect.poll(() => Math.round(track.scrollLeft)).toBe(2 * step());
    await page.viewport(40, 800);
    await page.viewport(390, 800);
    await expect.poll(() => Math.round(track.scrollLeft)).toBe(2 * step());
    // Yeni bir kaydırma sayılmaz: uygulamaya da söylenmez.
    await new Promise((done) => setTimeout(done, 400));
    expect(Math.round(track.scrollLeft)).toBe(2 * step());
    expect(currentDot(container)).toBe(2);
    expect(onChange).not.toHaveBeenCalled();
  });

  it('kabın eni değişince kart da boyunu alır, tarayıcı ölçü döngüsü hatası vermez', async () => {
    const onError = vi.fn((event: ErrorEvent) => event.preventDefault());
    window.addEventListener('error', onError);
    // Boyu enine bağlı kart: sıranın boyu da kabın eniyle değişir.
    const squares = items.map((item) => ({ ...item, content: <div style={{ aspectRatio: 1 }}>{item.label}</div> }));
    const shelf = (width: number) => (
      <div style={{ width }}>
        <Carousel label="Cities" items={squares} />
      </div>
    );
    const { container, update } = await render(shelf(280));
    const card = () => container.querySelector('.ds-carousel__slide')!.getBoundingClientRect().width;
    const before = card();
    await update(shelf(340));
    await expect.poll(card).toBe(before + 60);
    window.removeEventListener('error', onError);
    expect(onError).not.toHaveBeenCalled();
  });

  it('dışarıdan verilen kart öne gelir', async () => {
    const App = () => {
      const [at, setAt] = useState(0);
      return (
        <>
          <button type="button" onClick={() => setAt(2)}>
            Tokyo
          </button>
          <Carousel label="Cities" items={items} value={at} onChange={setAt} />
        </>
      );
    };
    const { getByRole, container } = await render(<App />);
    await userEvent.click(getByRole('button', { name: 'Tokyo', exact: true }));
    await expect.element(getByRole('button', { name: 'Open Tokyo' })).toBeInViewport({ ratio: 1 });
    expect(currentDot(container)).toBe(2);
  });

  it('geniş kapta birkaç kart birden açıktır; hepsi sığarsa buton kalmaz', async () => {
    await page.viewport(1100, 800);
    const { getByRole, container, update } = await render(<Carousel label="Cities" items={items} />);
    await expect.poll(() => container.querySelectorAll('.ds-carousel__slide:not([inert])').length).toBe(3);
    expect(container.querySelectorAll('.ds-carousel__dot')).toHaveLength(3);
    await update(<Carousel label="Cities" items={items.slice(0, 2)} />);
    await expect.element(getByRole('button', { name: 'Next' })).not.toBeInTheDocument();
    expect(container.querySelectorAll('[inert]')).toHaveLength(0);
  });

  it('geniş kapta sona kaydırılınca son karta gelinir, geri çekilmez', async () => {
    // Üç kart sığar, dördüncünün yarısından çoğu da görünür: kaydırma son karta bir buçuk karttan yakında biter.
    await page.viewport(1250, 800);
    const onChange = vi.fn();
    const { container } = await render(<Carousel label="Cities" items={items} onChange={onChange} />);
    await expect.poll(() => container.querySelectorAll('.ds-carousel__slide:not([inert])').length).toBe(3);
    // Pencere yeni boyunu bir kare sonra bildirir; o sırada kart yerine konur ve kaydırma geri alınır.
    await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)));
    const track = trackOf(container);
    const end = track.scrollWidth - track.clientWidth;
    track.scrollTo({ left: end, behavior: 'instant' });
    await expect.poll(() => onChange.mock.calls).toEqual([[2]]);
    expect(currentDot(container)).toBe(2);
    // Durduktan sonra yerinde kaldığını görecek kadar beklenir.
    await new Promise((done) => setTimeout(done, 400));
    expect(Math.abs(track.scrollLeft - end)).toBeLessThanOrEqual(1);
  });

  it('kesilen kartın yarısı görünür, kenarda ince bir şerit kalmaz; hepsi sığıyorsa hepsi açıktır', async () => {
    await page.viewport(1300, 800);
    const shelf = (width: number) => (
      <div style={{ width }}>
        <Carousel label="Cities" items={items.slice(0, 4)} />
      </div>
    );
    const { container, update } = await render(shelf(680));
    const cards = () => [...container.querySelectorAll('.ds-carousel__slide')].map((card) => card.getBoundingClientRect());
    const { right } = container.querySelector('.ds-carousel')!.getBoundingClientRect();
    await expect.poll(() => (right - cards()[2]!.left) / cards()[2]!.width).toBeGreaterThanOrEqual(0.5);
    await update(shelf(1216));
    await expect.poll(() => container.querySelectorAll('[inert]').length).toBe(0);
    expect(container.querySelector('.ds-carousel__controls')).toBeNull();
  });

  it('ekranı boydan boya dolduran sırada kart ekranın kenarında kesilir; yanında başka parça varsa sıra onun üstüne taşmaz', async () => {
    const { container, update } = await render(
      <SafeAreaScreen>
        <Carousel label="Cities" items={items} />
      </SafeAreaScreen>,
    );
    const track = () => trackOf(container).getBoundingClientRect();
    await expect.poll(() => [track().left, track().right]).toEqual([0, 390]);
    // İlk kart yine içeriğin kenarında başlar, sayfa yana kaymaz.
    expect(container.querySelector('.ds-carousel__slide')!.getBoundingClientRect().left).toBe(24);
    expect(document.documentElement.scrollWidth).toBe(390);
    await update(
      <SafeAreaScreen>
        <Stack direction="horizontal" align="stretch" gap="md">
          <p style={{ width: 80 }}>Cities</p>
          <Stack grow>
            <Carousel label="Cities" items={items} />
          </Stack>
        </Stack>
      </SafeAreaScreen>,
    );
    await expect.poll(() => container.querySelector('.ds-carousel')!.getBoundingClientRect().left - track().left).toBe(8);
  });

  it('çok kartta noktalar yerine sayı yazar', async () => {
    const many = Array.from({ length: 12 }, (_, index) => ({ id: `${index}`, label: `Card ${index + 1}`, content: <p>{index + 1}</p> }));
    const { getByText, container } = await render(<Carousel label="Cards" items={many} defaultValue={2} />);
    await expect.element(getByText('3 / 12')).toBeVisible();
    expect(container.querySelector('.ds-carousel__dot')).toBeNull();
    await expectNoAxeProblems(container);
  });

  it('yazısı kısa olan kart en uzununun boyundadır', async () => {
    const words = ['Istanbul', 'London is a long way from here, take the train and look out of the window.'];
    const { container } = await render(<Carousel label="Cities" items={words.map((text) => ({ id: text, label: text, content: <p>{text}</p> }))} />);
    const [short, long] = [...container.querySelectorAll('.ds-carousel__slide > p')].map((card) => card.getBoundingClientRect().height);
    expect(short).toBe(long);
  });

  it('noktaların arası hep eşittir, seçilen nokta değişince sıra uzamaz', async () => {
    const { container, getByRole } = await render(<Carousel label="Cities" items={items} defaultValue={1} />);
    const dots = container.querySelector<HTMLElement>('.ds-carousel__dots')!;
    const { width } = dots.getBoundingClientRect();
    /** Komşu iki noktanın arasındaki boşluklar. Bulunulan nokta genişler. */
    const gaps = () => {
      const wide = 24;
      const edges = [...dots.children].map((dot) => {
        const { left, right } = dot.getBoundingClientRect();
        const aside = dot.hasAttribute('data-current') ? (wide - (right - left)) / 2 : 0;
        return { left: left - aside, right: right + aside };
      });
      return edges.slice(1).map(({ left }, index) => Math.round(left - edges[index]!.right));
    };
    await expect.poll(gaps).toEqual([8, 8, 8, 8]);
    await userEvent.click(getByRole('button', { name: 'Next' }));
    await expect.poll(gaps).toEqual([8, 8, 8, 8]);
    expect(currentDot(container)).toBe(2);
    expect(dots.getBoundingClientRect().width).toBe(width);
  });
});
