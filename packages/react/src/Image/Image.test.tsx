import { flushSync } from 'react-dom';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { describe, expect, it, vi } from 'vitest';
import { CityIcon } from '@ds/icons';
import { getTokens } from '@ds/tokens/native';
import { rgbOf } from '../../test/color.ts';
import { canForceColors, withForcedColors } from '../../test/forced.ts';
import { expectNoAxeProblems, render } from '../../test/render.tsx';
import { Card } from '../Card/Card.tsx';
import { Icon } from '../Icon/Icon.tsx';
import { Surface } from '../Surface/Surface.tsx';
import { Stack } from '../Stack/Stack.tsx';
import { Image, type ImageProps } from './Image.tsx';

const picture = (color: string) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="160" height="90"><rect width="160" height="90" fill="${color}"/></svg>`)}`;
const scene = picture('gray');
const broken = 'data:,';
const apple = 'A red apple.';

const frame = (container: Element) => container.querySelector<HTMLElement>('.ds-image')!;
const art = (container: Element) => container.querySelector<HTMLImageElement>('.ds-image__art')!;
const state = (container: Element) => expect.element(frame(container));
/** Yalnızca bu genişlikte bir kap. */
const Narrow = ({ room, ...props }: { room: number } & ImageProps) => (
  <div style={{ width: room }}>
    <Image {...props} />
  </div>
);

describe('Image', () => {
  it('yer baştan ayrılır: beklerken, gelince ve gelemeyince boy aynıdır', async () => {
    const { container, update } = await render(<Narrow room={320} source={scene} alt={apple} ratio="16:9" />);
    expect(frame(container).getBoundingClientRect().height).toBe(180);
    await state(container).toHaveAttribute('data-state', 'ready');
    expect(frame(container).getBoundingClientRect().height).toBe(180);
    await update(<Narrow room={320} source={broken} alt={apple} ratio="16:9" />);
    await state(container).toHaveAttribute('data-state', 'empty');
    expect(frame(container).getBoundingClientRect().height).toBe(180);
  });

  it('oran verilmezse 4:3 ayrılır', async () => {
    const { container } = await render(<Narrow room={320} source={scene} alt={apple} />);
    expect(frame(container).getBoundingClientRect().height).toBe(240);
  });

  it('eni verilen görsel yan yana dizide o ende durur, dar yerde eşit küçülür', async () => {
    const pair = (room: number) => (
      <div style={{ width: room }}>
        <Stack direction="horizontal" gap="sm">
          <Image source={scene} alt={apple} ratio="1:1" width="sm" />
          <Image source={scene} alt={apple} ratio="1:1" width="sm" />
        </Stack>
      </div>
    );
    const { container, update } = await render(pair(600));
    const sizes = () => [...container.querySelectorAll('.ds-image')].map((image) => [image.getBoundingClientRect().width, image.getBoundingClientRect().height]);
    expect(sizes()).toEqual([[160, 160], [160, 160]]);
    await update(pair(216));
    expect(sizes()).toEqual([[100, 100], [100, 100]]);
  });

  it('gelince belirir, beklerken görünen zemin silinir', async () => {
    const onLoad = vi.fn();
    const { container } = await render(<Image source={scene} alt={apple} onLoad={onLoad} />);
    await expect.poll(() => getComputedStyle(art(container)).opacity).toBe('1');
    await expect.poll(() => getComputedStyle(frame(container), '::before').opacity).toBe('0');
    await expect.poll(() => onLoad.mock.calls.length).toBe(1);
  });

  it('köşesiz çizimin yeri de yuvarlaktır ve durduğu zeminin tonundadır', async () => {
    const { image, tone } = getTokens({ theme: 'light' });
    const picture = <Image source={scene} alt={apple} corner="none" />;
    const { container, update } = await render(picture);
    const ground = () => getComputedStyle(frame(container), '::before');
    expect(parseFloat(ground().borderTopLeftRadius)).toBe(image.radius.inner);
    expect(ground().backgroundColor).toBe(rgbOf(image.fill));
    await update(
      <Surface tone="notice" rounded>
        {picture}
      </Surface>,
    );
    expect(ground().backgroundColor).toBe(rgbOf(tone.notice.emblem));
  });

  it('yüklenemezse alt metin ekranda okunur, ekran okuyucu yine bir görsel duyar', async () => {
    const onError = vi.fn();
    const { container, getByRole, getByText } = await render(<Image source={broken} alt={apple} onError={onError} />);
    await expect.element(getByText(apple)).toBeVisible();
    await expect.element(getByRole('img', { name: apple })).toBeInTheDocument();
    expect(getByRole('img').elements()).toHaveLength(1);
    expect(onError).toHaveBeenCalledOnce();
    await expectNoAxeProblems(container);
  });

  it('uzun alt metin küçük çerçevede kesilmez, çerçeve uzar', async () => {
    const { container, getByText } = await render(<Narrow room={120} source={broken} ratio="1:1" alt="It is night. A boy is at a telescope. His grandfather is with him." />);
    await expect.element(getByText(/telescope/)).toBeVisible();
    const box = frame(container).getBoundingClientRect();
    const text = getByText(/telescope/).element().getBoundingClientRect();
    expect(box.height).toBeGreaterThan(120);
    expect(text.top).toBeGreaterThanOrEqual(box.top);
    expect(text.bottom).toBeLessThanOrEqual(box.bottom);
  });

  it('alçak çerçevede ikon yer kaplamaz: iki satır yazı çerçeveyi uzatmaz; yüksek çerçevede ikon yazının üstündedir', async () => {
    const icon = (container: Element) => container.querySelector('.ds-image__icon')!.getBoundingClientRect().height;
    const clock = 'A clock on a station wall';
    const { container, update } = await render(<Narrow room={176} source="" alt={clock} ratio="16:9" />);
    expect(icon(container)).toBe(0);
    expect(frame(container).getBoundingClientRect().height).toBe(99);
    await update(<Narrow room={140} source="" alt={clock} ratio="1:1" />);
    expect(icon(container)).toBe(32);
    expect(frame(container).getBoundingClientRect().height).toBe(140);
    await update(<Narrow room={320} source="" alt={clock} />);
    expect(icon(container)).toBe(32);
  });

  it.skipIf(!canForceColors)('sistemin yüksek karşıtlık renklerinde boş çerçeve çizgiyle görünür, görsel gelince çizgi gider', () =>
    withForcedColors(async () => {
      const { container, update } = await render(<Image source="" alt={apple} />);
      const ground = () => getComputedStyle(frame(container), '::before');
      expect([ground().borderTopStyle, ground().opacity]).toEqual(['solid', '1']);
      await update(<Image source={scene} alt={apple} />);
      await expect.poll(() => ground().opacity).toBe('0');
    }),
  );

  it('verilen parça alt metnin yerine görünür, görselin adı kaybolmaz', async () => {
    const { container, getByRole, getByText } = await render(<Image source={broken} alt={apple} fallback={<Icon icon={CityIcon} testID="own" />} />);
    await state(container).toHaveAttribute('data-state', 'empty');
    expect(container.querySelector('[data-testid="own"]')).not.toBeNull();
    expect(getByText(apple).elements()).toHaveLength(0);
    await expect.element(getByRole('img', { name: apple })).toBeInTheDocument();
  });

  it('süs görselini ekran okuyucu atlar, yüklenemezse de bir şey yazmaz', async () => {
    const { container, getByRole } = await render(<Image source={broken} alt="" />);
    await state(container).toHaveAttribute('data-state', 'empty');
    expect(getByRole('img').elements()).toHaveLength(0);
    expect(container.textContent).toBe('');
    await expectNoAxeProblems(container);
  });

  it('adres yoksa hiç istemez, alt metni hemen yazar', async () => {
    const { container, getByText } = await render(<Image source="" alt={apple} />);
    await expect.element(getByText(apple)).toBeVisible();
    expect(art(container).hasAttribute('src')).toBe(false);
  });

  it('kaynak değişince önceki sonuç unutulur', async () => {
    const { container, update } = await render(<Image source={broken} alt={apple} />);
    await state(container).toHaveAttribute('data-state', 'empty');
    await update(<Image source={picture('green')} alt={apple} />);
    expect(frame(container).dataset.state).not.toBe('empty');
    await state(container).toHaveAttribute('data-state', 'ready');
  });

  it('ilk görünen görsel beklemeden istenir, ötekiler ekrana yaklaşınca', async () => {
    const { container, update } = await render(<Image source={scene} alt={apple} priority />);
    expect(art(container).loading).toBe('eager');
    expect(art(container).fetchPriority).toBe('high');
    await update(<Image source={scene} alt={apple} />);
    expect(art(container).loading).toBe('lazy');
  });

  it('sunucudan gelen sayfada bileşen uyanmadan inen görsel de görünür, inemeyen de alt metnini yazar', async () => {
    const page = (
      <>
        <Image source={scene} alt="First" priority />
        <Image source={broken} alt="Second" priority />
      </>
    );
    // Sunucunun yazdığı HTML: ilk çizim, sonuç daha belli değil.
    const server = document.createElement('div');
    const first = createRoot(server);
    flushSync(() => first.render(page));
    const html = server.innerHTML.replace(/data-state="\w+"/g, 'data-state="loading"');
    first.unmount();

    const host = document.body.appendChild(document.createElement('div'));
    host.innerHTML = html;
    const images = [...host.querySelectorAll('img')];
    await expect.poll(() => images.every((image) => image.complete)).toBe(true);
    const root = hydrateRoot(host, page);
    await expect.poll(() => [...host.querySelectorAll<HTMLElement>('.ds-image')].map((el) => el.dataset.state)).toEqual(['ready', 'empty']);
    root.unmount();
    host.remove();
  });

  it('kartın içinde kartın genişliğini alır', async () => {
    const { container, getByTestId } = await render(
      <Card testID="card">
        <Image source={scene} alt="" />
      </Card>,
    );
    const card = getByTestId('card').element();
    expect(frame(container).getBoundingClientRect().width).toBe(card.getBoundingClientRect().width - 2 * parseFloat(getComputedStyle(card).paddingInlineStart));
  });
});
