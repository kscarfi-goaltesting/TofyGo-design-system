import { hasCharacter } from '@ds/brand';
import { timing, type PassportStamp, type StampMark } from '@ds/core';
import { characterMotions } from '@ds/motion';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { expectNoAxeProblems, render } from '../../test/render.tsx';
import { Button } from '../Button/Button.tsx';
import { StampPress } from './StampPress.tsx';

const stamps: readonly PassportStamp[] = [
  { city: 'istanbul', stamped: true, note: '24 May', mark: { x: 0.2, y: 0.14, turn: -6, ink: 1 } },
  { city: 'london', stamped: true, note: '2 June', mark: { x: 0.84, y: 0.36, turn: 5, ink: 0.2 } },
  { city: 'new-york', stamped: false, note: '19 June' },
  { city: 'tokyo', stamped: false },
];

/** Damga sayfa yatışınca ele gelir. */
const open = async (props: Partial<Parameters<typeof StampPress>[0]> = {}, provider: Parameters<typeof render>[1] = {}) => {
  const onStamp = vi.fn<(mark: StampMark) => void>();
  const screen = await render(
    <StampPress city="new-york" stamps={stamps} onStamp={onStamp} testID="page" {...props}>
      <Button fullWidth>Go to Tokyo</Button>
    </StampPress>,
    provider,
  );
  const { container } = screen;
  const paper = () => container.querySelector<HTMLElement>('.ds-stamp-press__paper')!;
  await expect.poll(paper).not.toBeNull();
  const block = () => container.querySelector<HTMLElement>('.ds-stamp-press__stamp')!;
  /** Parmak ya da fare. `x` ve `y` kâğıdın oranıdır, `on` verilirse o öğenin üstüne basılır. */
  const send = (type: string, x: number, y: number, { pointerType = 'touch', on = paper() }: { pointerType?: string; on?: HTMLElement } = {}) => {
    const { left, top, width, height } = paper().getBoundingClientRect();
    on.dispatchEvent(new PointerEvent(type, { bubbles: true, cancelable: true, isPrimary: true, pointerId: 1, pointerType, button: type === 'pointermove' ? -1 : 0, clientX: left + x * width, clientY: top + y * height }));
  };
  const phase = () => container.querySelector<HTMLElement>('.ds-stamp-press__paper')?.dataset.phase ?? 'done';
  const cities = () => [...container.querySelectorAll('.ds-passport-page__spot:not([aria-hidden]) .ds-passport-page__name')].map((name) => name.textContent.trim());
  return { ...screen, onStamp, paper, block, send, phase, cities };
};
const wait = (ms: number) => new Promise((done) => setTimeout(done, ms));
const boxOf = (node: Element) => node.getBoundingClientRect();
/** Sayfada görünen yazılar ve yerleri. */
const texts = (container: Element) => [...container.querySelectorAll('.ds-passport-page__name, .ds-passport-page__note, .ds-passport-page__head :is(h2, p)')].filter((node) => node.checkVisibility({ visibilityProperty: true })).map((node) => [node.textContent, boxOf(node)] as const);
/** Telefon, tablet, bilgisayar ve yatay telefon. */
const screens = [[320, 700], [390, 844], [820, 1180], [1280, 800], [844, 390]] as const;

describe('StampPress', () => {
  beforeEach(async () => {
    vi.spyOn(Element.prototype, 'setPointerCapture').mockImplementation(() => {});
    await page.viewport(390, 800);
  });

  it('ne yapılacağını söyler; basmadan sayfada kazanılan damgalar ve yeni damganın yeri vardır', async () => {
    const { container, getByRole, cities } = await open();
    await expect.element(getByRole('region', { name: 'Press your stamp' })).toBeVisible();
    await expect.element(getByRole('heading', { name: 'Press your stamp', level: 2 })).toBeVisible();
    await expect.element(getByRole('button', { name: 'Press the New York stamp' })).toHaveAccessibleDescription('Touch the page. Hold. Let go. Arrow keys move it. Hold Space. Let go.');
    await expect.element(getByRole('button', { name: 'Stamp it' })).toBeVisible();
    expect(cities()).toEqual(['Istanbul', 'London', 'New York']);
    await expectNoAxeProblems(container);
  });

  it('çocuk istediği yere basar, tutar ve bırakır: dört sayı gelir, izi orada kalır', async () => {
    const { container, getByRole, getByText, onStamp, send, phase, cities, play } = await open();
    const mouse = { pointerType: 'mouse' };
    send('pointermove', 0.8, 0.8, mouse);
    send('pointerdown', 0.8, 0.8, mouse);
    await expect.poll(phase).toBe('down');
    await wait(timing.stampSoak / 3);
    expect(onStamp).not.toHaveBeenCalled();
    send('pointerup', 0.8, 0.8, mouse);
    await expect.poll(() => onStamp.mock.calls.length).toBe(1);
    const [mark] = onStamp.mock.calls[0]!;
    expect(mark.x).toBeGreaterThan(0.5);
    expect(mark.y).toBeGreaterThan(0.5);
    expect(mark.ink).toBeGreaterThan(0.2);
    expect(mark.ink).toBeLessThan(1);
    await expect.poll(phase).toBe('done');
    await expect.element(getByRole('region', { name: 'New York is in!' })).toBeVisible();
    await expect.element(getByText('It stays in your passport.')).toBeVisible();
    // Uygulama `value` vermedi, iz yine de durur. Kalan yer sıradaki şehirdir, ana iş açılır.
    expect(cities()).toEqual(['Istanbul', 'London', 'Tokyo', 'New York']);
    await expect.element(getByRole('img', { name: 'New York stamp' })).toBeVisible();
    await expect.element(getByRole('button', { name: 'Go to Tokyo' })).toBeVisible();
    expect(container.querySelectorAll('.ds-passport-page__ink')).toHaveLength(1);
    // Basılı dururken parmak vuruş duyar, sonra karakter sevinir.
    await expect.poll(() => play.mock.calls.flat().filter((moment) => moment !== 'step')).toEqual(['passport-open', 'stamp', ...(hasCharacter ? ['character-jump'] : [])]);
    expect(play.mock.calls.flat()).toContain('step');
    await expectNoAxeProblems(container);
  });

  it('başka damganın üstüne ve sayfanın dışına basılmaz: en yakın boş yere oturur', async () => {
    for (const [x, y] of [[0.2, 0.15], [0.85, 0.2], [-3, -3], [9, 9]] as const) {
      const { container, onStamp, send, phase, unmount } = await open({}, { motion: 'reduce' });
      send('pointerdown', x, y, { pointerType: 'mouse' });
      send('pointerup', x, y, { pointerType: 'mouse' });
      await expect.poll(phase).toBe('done');
      expect(onStamp).toHaveBeenCalledOnce();
      const [sheet, ...boxes] = [container.querySelector('ul')!, ...container.querySelectorAll('.ds-stamp')].map((node) => node.getBoundingClientRect());
      for (const [index, a] of boxes.entries()) {
        expect(a.left).toBeGreaterThanOrEqual(sheet!.left - 1);
        expect(a.right).toBeLessThanOrEqual(sheet!.right + 1);
        for (const b of boxes.slice(index + 1)) expect(a.right <= b.left || b.right <= a.left || a.bottom <= b.top || b.bottom <= a.top, `${x}, ${y}`).toBe(true);
      }
      await unmount();
    }
  });

  it('parmak damgayı taşır, kâğıda kısa dokunuş basar', async () => {
    const { block, onStamp, send, phase, cities } = await open();
    const on = block();
    send('pointerdown', 0.2, 0.75, { on });
    send('pointermove', 0.4, 0.75, { on });
    send('pointermove', 0.8, 0.75, { on });
    expect(phase()).toBe('ready');
    send('pointerup', 0.8, 0.75, { on });
    await wait(timing.stampHold * 2);
    expect(onStamp).not.toHaveBeenCalled();
    send('pointerdown', 0.8, 0.75);
    send('pointerup', 0.8, 0.75);
    await expect.poll(() => onStamp.mock.calls.length).toBe(1);
    expect(onStamp.mock.calls[0]![0].ink).toBe(0);
    await expect.poll(cities).toEqual(['Istanbul', 'London', 'Tokyo', 'New York']);
  });

  it('titreyen parmak da basar', async () => {
    const { block, onStamp, send } = await open();
    const on = block();
    const { width } = document.querySelector('.ds-stamp-press__paper')!.getBoundingClientRect();
    send('pointerdown', 0.2, 0.75, { on });
    send('pointermove', 0.2 + 14 / width, 0.75, { on });
    send('pointerup', 0.2 + 14 / width, 0.75, { on });
    await expect.poll(() => onStamp.mock.calls.length).toBe(1);
  });

  it('kâğıda dokunup kaydıran sayfayı kaydırır, damga eldeyken sayfa kaymaz', async () => {
    const { paper, onStamp, send, phase } = await open();
    // Bilgisayardaki Firefox'ta `TouchEvent` adı yoktur; bileşen yalnız olayın adına bakar.
    const move = () => paper().dispatchEvent(new Event('touchmove', { bubbles: true, cancelable: true }));
    send('pointerdown', 0.8, 0.8);
    expect(move()).toBe(true);
    // Tarayıcı kaydırmaya başlayınca basış yarıda kalır, damga basılmaz.
    send('pointercancel', 0.8, 0.8);
    await wait(timing.stampHold * 2);
    expect(phase()).toBe('ready');
    send('pointerdown', 0.8, 0.8);
    await expect.poll(phase).toBe('down');
    expect(move()).toBe(false);
    send('pointerup', 0.8, 0.8);
    await expect.poll(() => onStamp.mock.calls.length).toBe(1);
  });

  it('klavyeyle: ok tuşu yeri taşır, Boşluk basılı tutulur, odak kaybolmaz', async () => {
    const { block, getByRole, onStamp, phase } = await open();
    await userEvent.keyboard('{Tab}');
    await expect.element(getByRole('button', { name: 'Press the New York stamp' })).toHaveFocus();
    await userEvent.keyboard('{ArrowRight}{ArrowRight}{ArrowRight}');
    expect(block().closest<HTMLElement>('.ds-stamp-press__hand')!.style.getPropertyValue('--_column')).toBe('1');
    await userEvent.keyboard('{ >}');
    await expect.poll(phase).toBe('down');
    await wait(timing.stampSoak / 3);
    await userEvent.keyboard('{/ }');
    await expect.poll(() => onStamp.mock.calls.length).toBe(1);
    expect(onStamp.mock.calls[0]![0].x).toBeGreaterThan(0.5);
    expect(onStamp.mock.calls[0]![0].ink).toBeGreaterThan(0.1);
    await expect.element(getByRole('region', { name: 'New York is in!' })).toHaveFocus();
    await userEvent.keyboard('{Tab}');
    await expect.element(getByRole('button', { name: 'Go to Tokyo' })).toHaveFocus();
  });

  it('“Stamp it” yeri ve süreyi kendisi seçer; ekran okuyucunun damgaya basması da öyledir', async () => {
    for (const name of ['Stamp it', 'Press the New York stamp']) {
      const { getByRole, getByText, onStamp, phase, unmount, container } = await open();
      (getByRole('button', { name }).element() as HTMLElement).focus();
      (getByRole('button', { name }).element() as HTMLElement).click();
      await expect.poll(() => onStamp.mock.calls.length, { timeout: 4000 }).toBe(1);
      expect(onStamp.mock.calls[0]![0].ink).toBeGreaterThan(0.5);
      await expect.poll(phase).toBe('done');
      await expect.element(getByText('It stays in your passport.')).toBeVisible();
      await expect.element(getByRole('region', { name: 'New York is in!' })).toHaveFocus();
      await expect.poll(() => [...container.querySelectorAll('[role=status]')].map((region) => region.textContent).join('')).toContain('New York');
      await unmount();
    }
  });

  it('`value` verilince basılmış durur, sevinmez; şehir değişince yeni damga başlar', async () => {
    const mark: StampMark = { x: 0.7, y: 0.7, turn: 4, ink: 1 };
    const screen = await render(<StampPress city="new-york" stamps={stamps} value={mark} />);
    const { container, getByRole, play } = screen;
    await expect.element(getByRole('region', { name: 'New York is in!' })).toBeVisible();
    expect(container.querySelector('.ds-stamp-press__paper')).toBeNull();
    expect(container.querySelector('button')).toBeNull();
    expect(container.querySelector('.ds-passport-page__ink')).toBeNull();
    expect(play.mock.calls.flat()).not.toContain('stamp');
    await screen.update(<StampPress city="tokyo" stamps={stamps.map((stamp) => (stamp.city === 'new-york' ? { ...stamp, stamped: true, mark } : stamp))} />);
    await expect.element(getByRole('button', { name: 'Press the Tokyo stamp' })).toBeVisible();
  });

  it('basınca hiçbir şey yerinden oynamaz: iz, damganın durduğu yerdedir', async () => {
    const { container, getByRole, block, onStamp } = await open({}, { motion: 'reduce' });
    const box = (node: Element) => {
      const { left, top, width } = node.getBoundingClientRect();
      return [left + width / 2, top + width / 2].map(Math.round);
    };
    const heading = () => box(container.querySelector('h2')!);
    const [hand, istanbul, title, button] = [box(block().closest('.ds-stamp-press__hand')!.firstElementChild!), box(container.querySelectorAll('.ds-stamp')[0]!), heading(), box(getByRole('button', { name: 'Stamp it' }).element())];
    await userEvent.click(getByRole('button', { name: 'Stamp it' }));
    await expect.poll(() => onStamp.mock.calls.length).toBe(1);
    await expect.element(getByRole('button', { name: 'Go to Tokyo' })).toBeVisible();
    const printed = getByRole('img', { name: 'New York stamp' }).element();
    for (const [index, value] of box(printed).entries()) expect(Math.abs(value - hand[index]!)).toBeLessThanOrEqual(1);
    expect([box(container.querySelectorAll('.ds-stamp')[0]!), heading(), box(getByRole('button', { name: 'Go to Tokyo' }).element())]).toEqual([istanbul, title, button]);
  });

  it('ilk damgada da kâğıt bütün yerleri tutar: dokunulan yere basılır, basınca hiçbir şey oynamaz', async () => {
    const { container, getByRole, onStamp, paper, send, phase } = await open({ city: 'london', stamps: stamps.map(({ city }) => ({ city, stamped: false })) }, { motion: 'reduce' });
    const button = (name: string) => Math.round(getByRole('button', { name }).element().getBoundingClientRect().top);
    const [sheet, job] = [paper().getBoundingClientRect(), button('Stamp it')];
    send('pointerdown', 0.75, 0.8, { pointerType: 'mouse' });
    await expect.poll(phase).toBe('down');
    send('pointerup', 0.75, 0.8, { pointerType: 'mouse' });
    await expect.element(getByRole('button', { name: 'Go to Tokyo' })).toBeVisible();
    expect(onStamp.mock.calls[0]![0].y).toBeGreaterThan(0.5);
    const { left, top, width, height } = getByRole('img', { name: 'London stamp' }).element().getBoundingClientRect();
    expect(sheet.left + 0.75 * sheet.width).toBeGreaterThan(left);
    expect(sheet.left + 0.75 * sheet.width).toBeLessThan(left + width);
    expect(sheet.top + 0.8 * sheet.height).toBeGreaterThan(top);
    expect(sheet.top + 0.8 * sheet.height).toBeLessThan(top + height);
    expect(button('Go to Tokyo')).toBe(job);
    expect(Math.round(container.querySelector('.ds-passport-page__stamps')!.getBoundingClientRect().height)).toBe(Math.round(sheet.height));
  });

  it('basmadan önce öbür boş yerler silik bekler: adı yazılmaz, okunmaz; basınca aynı yerde belirir', async () => {
    const { container, getByRole, onStamp } = await open({ city: 'london', stamps: stamps.map(({ city }) => ({ city, stamped: false })) }, { motion: 'reduce' });
    const later = () => [...container.querySelectorAll<HTMLElement>('.ds-passport-page__spot[aria-hidden]')];
    const places = () => [...container.querySelectorAll('.ds-passport-page__spot')].filter((spot) => !spot.textContent.includes('London')).map((spot) => [spot.textContent, ...Object.values(boxOf(spot.querySelector('.ds-stamp')!).toJSON() as Record<string, number>).map(Math.round)]);
    const before = places();
    expect(later()).toHaveLength(3);
    for (const spot of later()) {
      expect(Number(getComputedStyle(spot).opacity)).toBeLessThan(1);
      expect(spot.innerText.trim()).toBe('');
    }
    await userEvent.click(getByRole('button', { name: 'Stamp it' }));
    await expect.poll(later).toHaveLength(0);
    expect(onStamp).toHaveBeenCalledOnce();
    expect(places()).toEqual(before);
  });

  it('bekleyen damga üst sıranın yazısına değmez', async () => {
    for (const [width, height] of screens) {
      await page.viewport(width, height);
      const { container, unmount } = await open({}, { motion: 'reduce' });
      const body = boxOf(container.querySelector('.ds-stamp-press__body')!);
      const note = [...container.querySelectorAll('.ds-passport-page__note')].find((node) => node.textContent === '24 May')!;
      expect(body.top - boxOf(note).bottom, `${width}×${height}`).toBeGreaterThanOrEqual(8);
      await unmount();
    }
  });

  it.runIf(hasCharacter)('sevinen karakter sıçrayışının tepesinde de hiçbir yazıya değmez', async () => {
    const { trim } = characterMotions.jump;
    for (const [width, height] of screens) {
      await page.viewport(width, height);
      const { container, getByRole, unmount } = await open({}, { motion: 'reduce' });
      await userEvent.click(getByRole('button', { name: 'Stamp it' }));
      await expect.element(getByRole('button', { name: 'Go to Tokyo' })).toBeVisible();
      const stage = boxOf(container.querySelector('.ds-character-stage')!);
      const [left, right, top] = [stage.left + trim.start * stage.width, stage.right - trim.end * stage.width, stage.top + trim.top * stage.height];
      const covered = texts(container).filter(([, box]) => box.left < right && box.right > left && box.bottom > top + 1);
      expect(covered.map(([text]) => text), `${width}×${height}`).toEqual([]);
      await unmount();
    }
  });

  it('bütün iş ilk ekrana sığar ve sayfadan taşmaz', async () => {
    for (const [width, height] of screens) {
      await page.viewport(width, height);
      const { getByRole, container, unmount } = await open();
      const button = getByRole('button', { name: 'Stamp it' }).element().getBoundingClientRect();
      expect(button.bottom, `${width}×${height}`).toBeLessThanOrEqual(height);
      expect(button.height).toBeGreaterThanOrEqual(48);
      const sheet = container.querySelector('.ds-surface')!;
      expect(sheet.scrollWidth, `${width}×${height}`).toBeLessThanOrEqual(sheet.clientWidth);
      await unmount();
    }
  });

  it('elde duran damga kâğıda yaklaşıp kalkar; hareketi azaltan çocukta durur, karakter de zıplamaz', async () => {
    const waits = (container: HTMLElement) => getComputedStyle(container.querySelector('.ds-stamp-press__body')!);
    const moving = await open();
    expect(waits(moving.container).animationName).not.toBe('none');
    expect(parseFloat(waits(moving.container).animationDuration)).toBeGreaterThan(0);
    await moving.unmount();
    const { container, getByRole, phase } = await open({}, { motion: 'reduce' });
    expect(parseFloat(waits(container).animationDuration)).toBe(0);
    await getByRole('button', { name: 'Stamp it' }).click();
    await expect.poll(phase).toBe('done');
    if (hasCharacter) await expect.poll(() => container.querySelector<HTMLElement>('.ds-character-stage')!.dataset.motionName).toBe('correct');
  });

  it('karakteri olmayan markada yanında boş yer kalmaz', async () => {
    const { container, getByRole } = await open();
    expect(container.querySelector('.ds-passport-page__character') !== null).toBe(hasCharacter);
    const [job, work] = ['.ds-passport-page__job', '.ds-passport-page__work'].map((name) => container.querySelector(name)!.getBoundingClientRect());
    if (hasCharacter) expect(job!.width).toBeLessThan(work!.width);
    else expect(job!.width).toBe(work!.width);
    await expect.element(getByRole('button', { name: 'Stamp it' })).toBeVisible();
  });
});
