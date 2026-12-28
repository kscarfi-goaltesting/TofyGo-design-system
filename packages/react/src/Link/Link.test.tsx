import { userEvent } from 'vitest/browser';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { expectNoAxeProblems, render, touchSize } from '../../test/render.tsx';
import { Text } from '../Text/Text.tsx';
import { Link } from './Link.tsx';

const adult = { audience: 'adult' } as const;

/** Tıklamayı tarayıcıya bırakmadan önce sayfa yenilenecek miydi, onu yazar. */
function watchClicks() {
  const prevented: boolean[] = [];
  const listener = (event: Event) => {
    prevented.push(event.defaultPrevented);
    event.preventDefault();
  };
  document.addEventListener('click', listener);
  return { prevented, stop: () => document.removeEventListener('click', listener) };
}

describe('Link', () => {
  afterEach(() => vi.restoreAllMocks());

  it('adını ve adresini söyler, dokununca hafif ses ister', async () => {
    const clicks = watchClicks();
    const { getByRole, play } = await render(<Link href="/help">Help pages</Link>);
    const link = getByRole('link', { name: 'Help pages' });
    await expect.element(link).toHaveAttribute('href', '/help');
    await link.click();
    expect(play).toHaveBeenCalledExactlyOnceWith('tap');
    expect(clicks.prevented).toEqual([false]);
    clicks.stop();
  });

  it('geçişi uygulama yapıyorsa sayfa yenilenmez, Ctrl ile basınca yine tarayıcı açar', async () => {
    const onPress = vi.fn();
    const clicks = watchClicks();
    const { getByRole } = await render(
      <Link href="/passport" onPress={onPress}>
        My Passport
      </Link>,
    );
    await getByRole('link').click();
    await userEvent.keyboard('{Enter}');
    expect(onPress).toHaveBeenCalledTimes(2);
    getByRole('link').element().dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, ctrlKey: true }));
    expect(onPress).toHaveBeenCalledTimes(2);
    expect(clicks.prevented).toEqual([true, true, false]);
    clicks.stop();
  });

  it('adresi olmasa da bağlantıdır: klavyeyle gelinir, Enter ile açılır', async () => {
    const onPress = vi.fn();
    const { getByRole } = await render(<Link onPress={onPress}>My Passport</Link>);
    await userEvent.tab();
    await expect.element(getByRole('link', { name: 'My Passport' })).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    expect(onPress).toHaveBeenCalledOnce();
  });

  it('dışarı çıkan bağlantı yeni sekmede açılır ve bunu söyler', async () => {
    const { getByRole, update } = await render(
      <Link external href="/privacy">
        Privacy notice
      </Link>,
      adult,
    );
    const link = getByRole('link', { name: 'Privacy notice (opens in a new tab)' });
    await expect.element(link).toHaveAttribute('target', '_blank');
    await expect.element(link).toHaveAttribute('rel', 'noopener noreferrer');
    await update(
      <Link external href="/privacy" accessibilityLabel="Privacy notice for parents">
        Privacy notice
      </Link>,
    );
    await expect.element(getByRole('link', { name: 'Privacy notice for parents (opens in a new tab)' })).toBeVisible();
  });

  it.each(['https://example.com', 'mailto:name@example.com', '//example.com'])('%s adresi `external` yazılmasa da dışarı sayılır', async (href) => {
    const { getByRole } = await render(<Link href={href}>Contact us</Link>, adult);
    await expect.element(getByRole('link')).toHaveAttribute('target', '_blank');
  });

  it('çocuk ekranında dışarı çıkan bağlantı yalnızca yazıdır', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const { container, getByText } = await render(
      <Text>
        Read the <Link href="https://example.com/child">privacy notice</Link>.
      </Text>,
    );
    await expect.element(getByText('privacy notice')).toBeVisible();
    expect(container.querySelector('a, [role=link]')).toBeNull();
    expect(container.innerHTML).not.toContain('example.com');
    expect(warn).toHaveBeenCalledOnce();
  });

  it('tek başına duran bağlantı 48 px dokunma alanı alır, yazısı çevresiyle aynı hizadadır', async () => {
    const { getByTestId } = await render(
      <>
        <Text testID="text">Stamps</Text>
        <Link standalone href="/stamps" testID="link">
          See all my stamps
        </Link>
      </>,
    );
    const link = getByTestId('link').element();
    expect(touchSize(link).height).toBeGreaterThanOrEqual(48);
    const words = document.createRange();
    words.selectNodeContents(link);
    expect(Math.round(words.getBoundingClientRect().left)).toBe(Math.round(getByTestId('text').element().getBoundingClientRect().left));
  });

  it('cümlenin içindeki bağlantı satırı uzatmaz, okuyla birlikte alt satıra iner', async () => {
    const { getByTestId } = await render(
      <>
        <Text testID="plain">The notice lists every item.</Text>
        <Text testID="linked">
          The{' '}
          <Link external href="/privacy">
            notice
          </Link>{' '}
          lists every item.
        </Text>
      </>,
      adult,
    );
    const height = (id: string) => getByTestId(id).element().getBoundingClientRect().height;
    expect(height('linked')).toBeCloseTo(height('plain'), 0);
  });

  it('dışarı oku hiçbir genişlikte son kelimeden ayrılıp alt satıra inmez', async () => {
    const { container } = await render(
      <div>
        <Text>
          We keep only what the app needs. The{' '}
          <Link external href="/privacy">
            privacy notice
          </Link>{' '}
          lists every item, and you can read it.
        </Text>
      </div>,
      adult,
    );
    const [box, link] = [container.querySelector('div')!, container.querySelector('a')!];
    const [word, arrow] = [document.createRange(), link.querySelector('svg')!];
    const text = link.firstChild as globalThis.Text;
    word.setStart(text, text.length - 1);
    word.setEnd(text, text.length);
    const apart: number[] = [];
    for (let width = 140; width <= 420; width += 2) {
      box.style.width = `${width}px`;
      const [line, icon] = [word.getBoundingClientRect(), arrow.getBoundingClientRect()];
      if (icon.top > line.bottom) apart.push(width);
    }
    expect(apart).toEqual([]);
  });

  it('erişilebilirlik sorunu yok', async () => {
    const { container } = await render(
      <>
        <Text>
          Your stamps live in <Link href="/passport">My Passport</Link>.
        </Text>
        <Link onPress={() => {}}>My Passport</Link>
        <Link standalone href="/stamps">
          See all my stamps
        </Link>
        <Link standalone external href="/privacy">
          Privacy notice
        </Link>
      </>,
      adult,
    );
    await expectNoAxeProblems(container);
  });
});
