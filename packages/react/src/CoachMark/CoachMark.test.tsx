import { useState } from 'react';
import { page, userEvent } from 'vitest/browser';
import { hasCharacter } from '@ds/brand';
import { resetWarnings, timing } from '@ds/core';
import { ListenIcon } from '@ds/icons';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { expectNoAxeProblems, render, touchGap, touchSize } from '../../test/render.tsx';
import { Button } from '../Button/Button.tsx';
import { IconButton } from '../IconButton/IconButton.tsx';
import { OverlayPreview } from '../OverlayPreview/OverlayPreview.tsx';
import { CoachMark, type CoachMarkProps } from './CoachMark.tsx';

const onOpenChange = vi.fn();
const listen = vi.fn();
const outside = vi.fn();
/** Pencerenin istenen yerinde duran öğe ve uzağında bir buton. */
function Page({ at = { top: 200, left: 120 }, start = true, ...props }: Partial<CoachMarkProps> & { at?: React.CSSProperties; start?: boolean }) {
  const [open, setOpen] = useState(start);
  return (
    <>
      <div style={{ position: 'absolute', ...at }}>
        <CoachMark
          open={open}
          onOpenChange={(next) => {
            onOpenChange(next);
            setOpen(next);
          }}
          message="Tap here to listen."
          {...props}
        >
          <Button onPress={listen}>Listen</Button>
        </CoachMark>
      </div>
      <div style={{ position: 'absolute', bottom: 20, left: 20 }}>
        <Button
          onPress={() => {
            outside();
            setOpen(true);
          }}
        >
          Elsewhere
        </Button>
      </div>
    </>
  );
}
/** Belge sayfasındaki çizim: iki kat büyük. */
const Drawn = ({ width }: { width: number }) => (
  <OverlayPreview>
    <div data-testid="frame" style={{ width, transform: 'scale(2)', transformOrigin: '0 0' }}>
      <CoachMark open onOpenChange={onOpenChange} message="Tap here to listen.">
        <Button onPress={listen}>Listen</Button>
      </CoachMark>
    </div>
  </OverlayPreview>
);
const balloon = () => page.getByRole('group', { name: 'Tap here to listen.' });
const target = () => page.getByRole('button', { name: 'Listen' });
const box = (element: Element) => element.getBoundingClientRect();
/** Tab gösterilen öğeden başlar: tarayıcı sırayı son dokunulan yerden de başlatabilir. */
const focusTarget = () => (target().element() as HTMLElement).focus();
/** Balon ancak öğe görününce belirir. Gelişi bitince kökü döner. */
const settled = async (locator = balloon()) => {
  await expect.element(locator).toBeVisible();
  const root = locator.element();
  await Promise.all(root.getAnimations({ subtree: true }).filter((motion) => motion instanceof CSSTransition).map((motion) => motion.finished));
  return root;
};
const center = (element: Element) => box(element).left + box(element).width / 2;
const tail = () => document.querySelector('.ds-coach-mark__tail')!;

describe('CoachMark', () => {
  beforeEach(() => page.viewport(390, 700));
  afterEach(async () => {
    vi.clearAllMocks();
    vi.restoreAllMocks();
    resetWarnings();
    await page.viewport(414, 896);
  });

  it('açılınca odağı almaz, cümlesini söyler; balonun butonu öğeden sonraki Tab durağıdır', async () => {
    const { container } = await render(<Page />);
    await settled();
    expect(document.activeElement).toBe(document.body);
    await expect.element(page.getByRole('status')).toHaveTextContent('Tap here to listen.');
    await userEvent.keyboard('{Tab}');
    await expect.element(target()).toHaveFocus();
    await userEvent.keyboard('{Tab}');
    await expect.element(page.getByRole('button', { name: 'Got it' })).toHaveFocus();
    await expectNoAxeProblems(container);
  });

  it('öğeye dokununca öğenin işi bir kez yapılır ve balon kapanır', async () => {
    await render(<Page />);
    await settled();
    await userEvent.click(target());
    expect(listen).toHaveBeenCalledOnce();
    expect(onOpenChange.mock.calls).toEqual([[false]]);
    await expect.element(balloon()).not.toBeInTheDocument();
    expect(document.querySelector('.ds-coach-mark-halo')).toBeNull();
  });

  it.each(['dokunuş', 'klavye'])('dışarıya %s balonu kapatır, dokunulan iş de yapılır', async (way) => {
    await render(<Page />);
    await settled();
    const elsewhere = page.getByRole('button', { name: 'Elsewhere' });
    if (way === 'dokunuş') await userEvent.click(elsewhere);
    else {
      focusTarget();
      await userEvent.keyboard('{Tab}{Tab}{Enter}');
    }
    expect(outside).toHaveBeenCalledOnce();
    expect(onOpenChange.mock.calls[0]).toEqual([false]);
  });

  it('balonun içine dokunmak kapatmaz, "Got it" kapatır', async () => {
    await render(<Page />);
    await settled();
    await userEvent.click(page.getByText('Tap here to listen.').first());
    expect(onOpenChange).not.toHaveBeenCalled();
    await userEvent.click(page.getByRole('button', { name: 'Got it' }));
    expect(onOpenChange.mock.calls).toEqual([[false]]);
  });

  it('Escape yalnızca balonu kapatır; odak balondaysa öğeye döner', async () => {
    const under = vi.fn();
    document.addEventListener('keydown', under);
    await render(<Page />);
    await settled();
    focusTarget();
    await userEvent.keyboard('{Tab}');
    under.mockClear();
    await userEvent.keyboard('{Escape}');
    document.removeEventListener('keydown', under);
    expect(onOpenChange.mock.calls).toEqual([[false]]);
    expect(under).not.toHaveBeenCalled();
    await expect.element(target()).toHaveFocus();
  });

  it.each([
    { name: 'yer varsa istenen yanda', props: {}, side: 'bottom' },
    { name: 'altta yer yoksa üstte', props: { at: { top: 560, left: 120 } }, side: 'top' },
    { name: 'üstte yer yoksa altta', props: { at: { top: 30, left: 120 }, placement: 'top' as const }, side: 'bottom' },
    { name: 'yanlarda yer yoksa altta', props: { placement: 'start' as const }, side: 'bottom' },
    { name: 'sol köşede', props: { at: { top: 200, left: 8 } }, side: 'bottom' },
    { name: 'sağ köşede', props: { at: { top: 200, right: 8 } }, side: 'bottom' },
  ])('$name durur: öğeyi örtmez, ekrandan taşmaz, kuyruğu öğenin ortasına bakar', async ({ props, side }) => {
    await render(<Page {...props} />);
    const root = await settled();
    expect(root).toHaveAttribute('data-side', side);
    const [own, other] = [box(root), box(target().element())];
    expect(side === 'top' ? other.top - own.bottom : own.top - other.bottom).toBeCloseTo(24, 0);
    expect(own.left).toBeGreaterThanOrEqual(12);
    expect(own.right).toBeLessThanOrEqual(390 - 12);
    expect(Math.abs(center(tail()) - center(target().element()))).toBeLessThanOrEqual(1);
  });

  it('yanda yer varsa oraya geçer, karakter öğeye bitişik durur; karakteri olmayan markada yeri boş kalmaz', async () => {
    await page.viewport(900, 700);
    await render(<Page placement="start" at={{ top: 200, left: 500 }} />);
    const root = await settled();
    expect(root).toHaveAttribute('data-side', 'start');
    expect(box(target().element()).left - box(root).right).toBeCloseTo(24, 0);
    const [shell, words, character] = ['.ds-coach-mark__balloon', '.ds-coach-mark__words', '.ds-character-stage'].map((name) => root.querySelector(name)) as [Element, Element, Element | null];
    const { paddingLeft, borderLeftWidth } = getComputedStyle(shell);
    const inner = parseFloat(paddingLeft) + parseFloat(borderLeftWidth);
    // Yazı balonun başından başlar. Sonunda karakter durur; karakter yoksa yazı balonun sonuna kadar uzanır.
    expect(box(words).left - box(shell).left).toBeCloseTo(inner, 0);
    expect(character !== null).toBe(hasCharacter);
    if (character) expect(center(character)).toBeGreaterThan(box(words).right);
    else expect(box(shell).right - box(words).right).toBeCloseTo(inner, 0);
  });

  it('yetişkin ekranında karakter yoktur, yazı balonun iki kenarına uzanır', async () => {
    await render(<Page />, { audience: 'adult' });
    const root = await settled();
    const [shell, words] = ['.ds-coach-mark__balloon', '.ds-coach-mark__words'].map((name) => root.querySelector(name)) as [Element, Element];
    const { paddingLeft, borderLeftWidth } = getComputedStyle(shell);
    const inner = parseFloat(paddingLeft) + parseFloat(borderLeftWidth);
    expect(root.querySelector('.ds-character-stage')).toBeNull();
    expect(box(words).left - box(shell).left).toBeCloseTo(inner, 0);
    expect(box(shell).right - box(words).right).toBeCloseTo(inner, 0);
  });

  it('çerçeve öğeyi 8 px dışından sarar, sayfa kayınca ikisi de öğeyle gider; öğe gizlenince balon kapanır, görününce geri gelir', async () => {
    await render(
      <div data-testid="scroller" style={{ height: 300, overflow: 'auto' }}>
        <div style={{ height: 1200, paddingTop: 60 }}>
          <CoachMark open onOpenChange={onOpenChange} message="Tap here to listen.">
            <Button>Listen</Button>
          </CoachMark>
        </div>
      </div>,
    );
    const root = await settled();
    const halo = document.querySelector('.ds-coach-mark-halo')!;
    const around = () => [box(target().element()).left - box(halo).left, box(target().element()).top - box(halo).top, box(halo).right - box(target().element()).right].map(Math.round);
    expect(around()).toEqual([8, 8, 8]);
    // Yumuşak dolgu her zeminde seçilmez: çerçevenin kenarı balonun kenarıdır ve 8 px'in içinde kalır.
    const [ring, bubble] = [getComputedStyle(halo), getComputedStyle(root.querySelector('.ds-coach-mark__balloon')!)];
    expect([ring.outlineColor, ring.outlineWidth, ring.outlineOffset]).toEqual([bubble.borderTopColor, bubble.borderTopWidth, `-${bubble.borderTopWidth}`]);
    const scroller = page.getByTestId('scroller').element();
    scroller.scrollTop = 40;
    await vi.waitFor(() => expect(Math.round(box(root).top - box(target().element()).bottom)).toBe(24));
    expect(around()).toEqual([8, 8, 8]);
    scroller.scrollTop = 600;
    await expect.element(balloon()).not.toBeInTheDocument();
    expect(onOpenChange).not.toHaveBeenCalled();
    scroller.scrollTop = 0;
    await expect.element(balloon()).toBeVisible();
  });

  it('yapışkan başlığın altına giren öğenin balonu kapanır, başlığın kendi butonununki açık kalır', async () => {
    const screen = (inHeader: boolean) => {
      const mark = (
        <CoachMark open onOpenChange={onOpenChange} message="Tap here to listen.">
          <Button>Listen</Button>
        </CoachMark>
      );
      return (
        <div data-testid="scroller" style={{ height: 400, overflow: 'auto', scrollPaddingTop: 100 }}>
          <div style={{ position: 'sticky', top: 0, height: 100, zIndex: 1, background: 'canvas' }}>{inHeader && mark}</div>
          <div style={{ height: 1600, paddingTop: 80 }}>{!inHeader && mark}</div>
        </div>
      );
    };
    const { unmount } = await render(screen(false));
    await settled();
    const scroller = page.getByTestId('scroller').element();
    // Buton bütünüyle başlığın arkasında, ama hâlâ kutunun içindedir.
    scroller.scrollTop += box(target().element()).bottom - box(scroller).top - 60;
    await expect.element(balloon()).not.toBeInTheDocument();
    expect(box(target().element()).bottom).toBeGreaterThan(box(scroller).top);
    scroller.scrollTop = 0;
    await expect.element(balloon()).toBeVisible();
    await unmount();
    await render(screen(true));
    await settled();
    page.getByTestId('scroller').element().scrollTop = 500;
    await new Promise((done) => setTimeout(done, 300));
    await expect.element(balloon()).toBeVisible();
  });

  it.each([
    { name: 'köşeli', own: 18, around: '26px' },
    { name: 'köşesiz', own: 0, around: '0px' },
  ])('çerçevenin köşesi öğenin köşesini izler: $name', async ({ own, around }) => {
    await render(
      <div style={{ '--ds-button-radius-default': `${own}px` } as React.CSSProperties}>
        <CoachMark open onOpenChange={onOpenChange} message="Tap here to listen.">
          <Button shape="rounded">Listen</Button>
        </CoachMark>
      </div>,
    );
    await settled();
    expect(getComputedStyle(document.querySelector('.ds-coach-mark-halo')!).borderTopLeftRadius).toBe(around);
  });

  it('üstüne içerik gelince öğeyle birlikte iner', async () => {
    const screen = (extra: number) => (
      <>
        <div style={{ height: extra }} />
        <CoachMark open onOpenChange={onOpenChange} message="Tap here to listen.">
          <Button>Listen</Button>
        </CoachMark>
      </>
    );
    const { update } = await render(screen(20));
    const root = await settled();
    await update(screen(120));
    await vi.waitFor(() => expect(Math.round(box(root).top - box(target().element()).bottom)).toBe(24));
    expect(box(root).top).toBeGreaterThan(180);
  });

  it('sırayı ekranda görünen balon alır: öğesi aşağıda kalan ikinci balon ilkini bekletmez', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const mark = (message: string, name: string) => (
      <CoachMark open onOpenChange={onOpenChange} message={message}>
        <Button>{name}</Button>
      </CoachMark>
    );
    // Sayfa ikinci öğeye kaymış açılır. Birincisi görünmediği için sırayı tutmaz.
    await render(
      <>
        <div style={{ height: 1600 }}>{mark('Tap here to listen.', 'Listen')}</div>
        <div style={{ height: 1600 }}>{mark('Say it here.', 'Speak')}</div>
      </>,
    );
    window.scrollTo({ top: 0, behavior: 'instant' });
    await expect.element(balloon()).toBeVisible();
    window.scrollTo({ top: 1600, behavior: 'instant' });
    await expect.element(page.getByRole('group', { name: 'Say it here.' })).toBeVisible();
    expect(document.querySelectorAll('.ds-coach-mark')).toHaveLength(1);
    window.scrollTo({ top: 0, behavior: 'instant' });
    await expect.element(balloon()).toBeVisible();
    expect(warn).not.toHaveBeenCalled();
  });

  it('belgede yerinde, hareketsiz ve hemen görünür çizilir; üst katmana çıkmaz', async () => {
    await render(
      <>
        <div style={{ height: 3000 }} />
        <OverlayPreview>
          <CoachMark open onOpenChange={onOpenChange} message="One." placement="top">
            <Button>First</Button>
          </CoachMark>
          <CoachMark open onOpenChange={onOpenChange} message="Two.">
            <Button>Second</Button>
          </CoachMark>
        </OverlayPreview>
      </>,
    );
    const roots = [...document.querySelectorAll('.ds-coach-mark')];
    expect(roots.map((root) => [getComputedStyle(root).visibility, root.matches(':popover-open')])).toEqual([
      ['visible', false],
      ['visible', false],
    ]);
    const button = (name: string) => box(page.getByRole('button', { name }).element());
    expect(button('First').top).toBeGreaterThan(box(roots[0]!).bottom);
    expect(button('Second').bottom).toBeLessThan(box(roots[1]!).top);
    expect(window.scrollY).toBe(0);
  });

  it('belgede büyütülmüş ve dar kutuda da çerçeve öğeyi sarar, balon kutudan taşmaz', async () => {
    const { update } = await render(<Drawn width={180} />);
    const [halo, button] = [document.querySelector('.ds-coach-mark-halo')!, target().element()];
    /** Çerçevenin dört yandaki payının 8 px'ten sapması. Yerleşim ölçüsü tam sayıdır, yarım piksel oynar. */
    const slip = () => Math.max(...[box(button).left - box(halo).left, box(button).top - box(halo).top, box(halo).right - box(button).right, box(halo).bottom - box(button).bottom].map((gap) => Math.abs(gap / 2 - 8)));
    await vi.waitFor(() => expect(slip()).toBeLessThan(1));
    const frame = page.getByTestId('frame').element();
    expect(box(document.querySelector('.ds-coach-mark')!).right).toBeLessThanOrEqual(box(frame).right);
    // Kutunun eni değişince öğe yer değiştirir, çerçeve onunla gider.
    await update(<Drawn width={260} />);
    await vi.waitFor(() => expect(slip()).toBeLessThan(1));
  });

  it('"Next" sıradaki balonu açar; odak öncekinin butonundaysa yenisininkine geçer', async () => {
    function Tour() {
      const [step, setStep] = useState(1);
      const mark = (index: number) => ({ step: { index, count: 2 }, open: step === index, onOpenChange });
      return (
        <div style={{ display: 'flex', gap: 120, padding: 40 }}>
          <CoachMark {...mark(1)} message="Hear the word here." onNext={() => setStep(2)}>
            <IconButton icon={ListenIcon} label="Listen" />
          </CoachMark>
          <CoachMark {...mark(2)} message="Say it here.">
            <IconButton icon={ListenIcon} label="Speak" />
          </CoachMark>
        </div>
      );
    }
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    await render(<Tour />);
    const first = page.getByRole('group', { name: 'Hear the word here.' });
    await settled(first);
    await expect.element(first.getByText('1 of 2')).toBeVisible();
    focusTarget();
    await userEvent.keyboard('{Tab}{Enter}');
    expect(onOpenChange).not.toHaveBeenCalled();
    await expect.element(first).not.toBeInTheDocument();
    await expect.element(page.getByRole('group', { name: 'Say it here.' }).getByRole('button', { name: 'Got it' })).toHaveFocus();
    expect(warn).not.toHaveBeenCalled();
  });

  it('butona 48 px alandan basılır, öğeyle arasında en az 8 px vardır', async () => {
    await render(<Page />);
    await settled();
    const button = page.getByRole('button', { name: 'Got it' }).element();
    expect(touchSize(button).height).toBeGreaterThanOrEqual(48);
    expect(touchGap([target().element(), button])).toBeGreaterThanOrEqual(8);
  });

  it.each([
    { motion: 'auto' as const, moves: ['opacity', 'transform'] },
    { motion: 'reduce' as const, moves: ['opacity'] },
  ])('hareket "$motion" iken gelişi ve gidişi: $moves', async ({ motion, moves }) => {
    const seen = new Set<string>();
    const note = ({ target: part, propertyName }: TransitionEvent) => {
      if ((part as Element).matches('.ds-coach-mark, .ds-coach-mark__balloon')) seen.add(propertyName);
    };
    document.addEventListener('transitionrun', note);
    const { update } = await render(<Page open />, { motion });
    await settled();
    expect([...seen].sort()).toEqual(moves);
    seen.clear();
    await update(<Page open={false} />);
    await expect.element(balloon()).not.toBeInTheDocument();
    document.removeEventListener('transitionrun', note);
    expect([...seen].sort()).toEqual(moves);
  });

  it('açılırken kapatılan balon süresi dolunca gider', async () => {
    const { update } = await render(<Page open />);
    await vi.waitFor(() => expect(document.querySelector('.ds-coach-mark')).not.toBeNull());
    const root = document.querySelector('.ds-coach-mark')!;
    await update(<Page open={false} />);
    expect(root).toHaveAttribute('data-closing');
    await new Promise((resolve) => setTimeout(resolve, timing.close + 50));
    expect(document.querySelector('.ds-coach-mark')).toBeNull();
  });

  it('ikinci balon ilkini bekler; ikinci balon ve üçten çok adım geliştiriciye söylenir', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    await render(
      <>
        <CoachMark open onOpenChange={onOpenChange} message="One." step={{ index: 1, count: 4 }}>
          <Button>First</Button>
        </CoachMark>
        <CoachMark open onOpenChange={onOpenChange} message="Two.">
          <Button>Second</Button>
        </CoachMark>
      </>,
    );
    await vi.waitFor(() => expect(document.querySelectorAll('.ds-coach-mark')).toHaveLength(1));
    await expect.element(page.getByRole('group', { name: 'One.' })).toBeVisible();
    const said = warn.mock.calls.flat().join('\n');
    expect(said).toContain('Aynı anda iki CoachMark');
    expect(said).toContain('üçten çok adım');
  });

  it('sırasını bekleyen balonu dışarıya dokunmak kapatmaz, öğesini kullanmak kapatır', async () => {
    vi.spyOn(console, 'warn').mockImplementation(() => {});
    const [first, second] = [vi.fn(), vi.fn()];
    await render(
      <>
        <CoachMark open onOpenChange={first} message="One." placement="end">
          <Button>First</Button>
        </CoachMark>
        <div style={{ position: 'absolute', top: 400 }}>
          <CoachMark open onOpenChange={second} message="Two.">
            <Button>Second</Button>
          </CoachMark>
        </div>
      </>,
    );
    await expect.element(page.getByRole('group', { name: 'One.' })).toBeVisible();
    await userEvent.keyboard('{Escape}');
    await userEvent.click(document.body, { position: { x: 380, y: 690 } });
    expect(first).toHaveBeenCalled();
    expect(second).not.toHaveBeenCalled();
    await userEvent.click(page.getByRole('button', { name: 'Second' }));
    expect(second.mock.calls).toEqual([[false]]);
  });
});
