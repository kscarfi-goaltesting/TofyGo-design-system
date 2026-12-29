import { useState, type ReactNode } from 'react';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { Button, Combobox, DatePicker, Dialog, DropdownMenu, Popover, Select, Sheet, TimePicker, ToastProvider, Tooltip, useToast } from '../src/index.ts';
import { render } from './render.tsx';

/**
 * Açılan katmanların ortak sözü: açıldığı yerden büyür, oraya döner, yarıda kesilince bulunduğu yerden gider.
 * Hareket durdurulup 80 ms'ye alınır; ölçüm makinenin hızına bağlı değildir.
 */
function Modal({ form: Form }: { form: typeof Dialog | typeof Sheet }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onPress={() => setOpen(true)}>Open</Button>
      <Form open={open} onOpenChange={setOpen} title="Class 4B">
        <p>Twelve children.</p>
      </Form>
    </>
  );
}
function Save() {
  const toast = useToast();
  return <Button onPress={() => toast.show({ title: 'Report saved', tone: 'correct' }, { duration: 60_000 })}>Save</Button>;
}
const options = ['Reading', 'Listening', 'Speaking'].map((label) => ({ value: label.toLowerCase(), label }));

interface Layer {
  name: string;
  ui: ReactNode;
  /** Bağlı olduğu öğe vermezse katmanı ilk buton açar. */
  trigger?: string;
  /** Odağın döneceği öğe butondan başkaysa. */
  returnsTo?: string;
}

const layers: Layer[] = [
  { name: 'Dialog', ui: <Modal form={Dialog} /> },
  { name: 'Sheet', ui: <Modal form={Sheet} /> },
  { name: 'Popover', ui: <Popover trigger={<Button>About this word</Button>} title="Suitcase"><p>You put your clothes in it.</p></Popover> },
  { name: 'DropdownMenu', ui: <DropdownMenu trigger={<Button>Settings</Button>} label="Settings" items={[{ id: 'a', label: 'Rename', onPress: () => {} }, { id: 'b', label: 'Move', onPress: () => {} }]} /> },
  { name: 'Select', ui: <Select label="Skill" options={options} defaultValue="reading" /> },
  { name: 'Combobox', ui: <Combobox label="Skill" options={options} />, returnsTo: 'input[role="combobox"]' },
  { name: 'DatePicker', ui: <DatePicker label="First day" /> },
  { name: 'TimePicker', ui: <TimePicker label="Start time" /> },
];

const middle = (ui: ReactNode) => <div style={{ display: 'grid', placeContent: 'center', inlineSize: 360, marginInline: 'auto', minBlockSize: 420 }}>{ui}</div>;
/**
 * Sayfa değişir değişmez bakar: bir kare beklenseydi yavaş makinede kısa hareket çoktan bitmiş olurdu.
 * Her karede de bakar: Firefox'ta hareket, sayfayı değiştiren son satırdan sonra başlayabilir.
 */
const until = (check: () => boolean) =>
  new Promise<void>((done) => {
    let frame = 0;
    const look = () => {
      cancelAnimationFrame(frame);
      if (!check()) return void (frame = requestAnimationFrame(look));
      watch.disconnect();
      done();
    };
    const watch = new MutationObserver(look);
    watch.observe(document, { subtree: true, childList: true, attributes: true });
    look();
  });
const layerOf = () => document.querySelector<HTMLElement>('.ds-overlay');
const panelOf = () => document.querySelector<HTMLElement>('.ds-overlay__panel')!;
const motionsOf = (layer: Element) => layer.getAnimations({ subtree: true }).filter((animation) => Number.isFinite(animation.effect!.getComputedTiming().endTime));
const gone = () => expect.poll(layerOf, { timeout: 4000 }).toBeNull();
const lookOf = () => {
  const { a: scale, f: down } = new DOMMatrix(getComputedStyle(panelOf()).transform);
  return { opacity: Number(getComputedStyle(layerOf()!).opacity), scale, down };
};

/**
 * Katmanın hareketi başlayınca hepsini `time` anında durdurur. Önce duraklatmanın bitmesi beklenir: an daha erken verilirse Firefox
 * hareketi sürüyor sayar ve geri dönüşü duran yerden değil, geçen gerçek süreden başlatır.
 */
async function freeze(time: number, layer = layerOf) {
  await until(() => Boolean(layer() && motionsOf(layer()!).length));
  const motions = motionsOf(layer()!);
  for (const motion of motions) motion.pause();
  await Promise.all(motions.map((motion) => motion.ready));
  for (const motion of motions) motion.currentTime = time;
}
const go = () => motionsOf(layerOf()!).forEach((motion) => motion.play());
const escape = () => document.activeElement!.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true }));

function expectSame(now: ReturnType<typeof lookOf>, then: ReturnType<typeof lookOf>) {
  const motions = motionsOf(layerOf()!).map((motion) => `${(motion as CSSTransition).transitionProperty} ${motion.playState} ${motion.currentTime}/${motion.effect!.getComputedTiming().endTime} ${JSON.stringify((motion.effect as KeyframeEffect).getKeyframes().map(({ opacity, transform }) => opacity ?? transform))}`);
  expect(now.opacity, `${layerOf()!.dataset.form ?? ''} ${window.innerWidth} ${motions.join('; ')}`).toBeCloseTo(then.opacity, 1);
  expect(now.scale).toBeCloseTo(then.scale, 2);
  expect(Math.abs(now.down - then.down)).toBeLessThan(2);
}

describe('açılan katman', () => {
  beforeAll(async () => {
    await page.viewport(1000, 800);
    // Firefox'ta ekran sözden sonra, eni ve boyu ayrı ayrı büyür: o anda açık olan pencere biçim değiştirir, hareketi baştan başlar.
    while (window.innerWidth !== 1000 || window.innerHeight !== 800) await new Promise(requestAnimationFrame);
  });
  afterAll(() => page.viewport(390, 800));

  for (const { name, ui, trigger = 'button', returnsTo = trigger } of layers) {
    it(`${name}: açılışın ortasında Escape, bulunduğu yerden geri döner ve odak butondadır`, async () => {
      const { container } = await render(middle(ui));
      const button = container.querySelector<HTMLElement>(trigger)!;
      button.focus();
      button.click();
      await freeze(80);
      const halfway = lookOf();
      expect(halfway.opacity).toBeGreaterThan(0.1);
      expect(halfway.opacity).toBeLessThan(0.95);
      expect(halfway.scale !== 1 || halfway.down !== 0).toBe(true);
      // Odak katmana geçince basılır: React Aria tuşu içeriden dinler. Hareket o sırada durur, yavaş makinede bitip gitmez.
      if (name !== 'Combobox') await expect.poll(() => layerOf()!.contains(document.activeElement)).toBe(true);
      escape();
      await until(() => layerOf()!.hasAttribute('data-exiting'));
      await freeze(0);
      expectSame(lookOf(), halfway);
      go();
      await gone();
      await expect.poll(() => document.activeElement).toBe(container.querySelector(returnsTo));
    });

    it(`${name}: kapanırken yeniden açılınca bulunduğu yerden döner`, async () => {
      const { container } = await render(middle(ui));
      const button = container.querySelector<HTMLElement>(trigger)!;
      button.focus();
      button.click();
      await expect.poll(() => layerOf() && motionsOf(layerOf()!).length).toBe(0);
      const open = lookOf();
      expect(open).toEqual({ opacity: 1, scale: 1, down: 0 });
      await expect.poll(() => name === 'Combobox' || layerOf()!.contains(document.activeElement)).toBe(true);
      escape();
      await freeze(80);
      const halfway = lookOf();
      expect(halfway.opacity).toBeLessThan(1);
      button.click();
      await until(() => !layerOf()!.hasAttribute('data-exiting'));
      await freeze(0);
      expectSame(lookOf(), halfway);
      go();
      await expect.poll(() => motionsOf(layerOf()!).length).toBe(0);
      expect(lookOf()).toEqual(open);
    });

    it(`${name}: kapanış geçişi yarıda iptal olursa katman yine kalkar, odak döner`, async () => {
      const { container } = await render(middle(ui));
      const button = container.querySelector<HTMLElement>(trigger)!;
      button.focus();
      button.click();
      await expect.poll(() => layerOf() && motionsOf(layerOf()!).length).toBe(0);
      await expect.poll(() => name === 'Combobox' || layerOf()!.contains(document.activeElement)).toBe(true);
      escape();
      await freeze(80);
      for (const motion of layerOf()!.getAnimations()) motion.cancel();
      await gone();
      await expect.poll(() => document.activeElement).toBe(container.querySelector(returnsTo));
    });

    it(`${name}: azaltılmış harekette yerinde belirir`, async () => {
      const { container } = await render(middle(ui), { motion: 'reduce' });
      container.querySelector<HTMLElement>(trigger)!.click();
      await until(() => Boolean(layerOf()));
      const { scale, down } = lookOf();
      expect([scale, down]).toEqual([1, 0]);
      for (const motion of motionsOf(layerOf()!)) expect(motion.effect!.getComputedTiming().activeDuration).toBeLessThanOrEqual(150);
      await expect.poll(() => lookOf().opacity).toBe(1);
    });
  }

  for (const { name, ui, trigger = 'button' } of layers.slice(2)) {
    it(`${name}: butonunun yanından büyür`, async () => {
      const { container } = await render(middle(ui));
      container.querySelector<HTMLElement>(trigger)!.click();
      await expect.poll(() => layerOf() && motionsOf(layerOf()!).length).toBe(0);
      const [x, y] = getComputedStyle(panelOf()).transformOrigin.split(' ').map(parseFloat);
      const [panel, box] = [panelOf().getBoundingClientRect(), container.querySelector(trigger)!.getBoundingClientRect()];
      // Kaynak nokta panelin butona bakan kenarındadır.
      const near = panel.top >= box.bottom ? 0 : panel.height;
      expect(Math.abs(y! - near)).toBeLessThan(16);
      expect(x!).toBeGreaterThanOrEqual(-1);
      expect(x!).toBeLessThanOrEqual(panel.width + 1);
    });
  }

  it('Dialog onu açan butonun yönünden büyür', async () => {
    const { container } = await render(<div style={{ paddingBlockStart: 600 }}><Modal form={Dialog} /></div>);
    const button = container.querySelector('button')!;
    button.focus();
    button.click();
    await expect.poll(() => layerOf() && motionsOf(layerOf()!).length).toBe(0);
    const [x, y] = getComputedStyle(panelOf()).transformOrigin.split(' ').map(parseFloat);
    const [panel, box] = [panelOf().getBoundingClientRect(), button.getBoundingClientRect()];
    expect(Math.abs(panel.x + x! - (box.x + box.width / 2))).toBeLessThan(2);
    expect(Math.abs(panel.y + y! - (box.y + box.height / 2))).toBeLessThan(2);
  });

  it('Tooltip açılırken Escape ile bulunduğu yerden döner', async () => {
    const { container } = await render(middle(<Tooltip content="Your words from the last task."><Button>Report</Button></Tooltip>));
    const tip = () => document.querySelector<HTMLElement>('.ds-tooltip');
    // Sekme tuşu yavaş tarayıcıda yarım saniye sürebilir: hareket, tuşa basmadan önce beklenmeye başlar.
    const frozen = freeze(60, tip);
    await userEvent.tab();
    await expect.element(container.querySelector('button')!).toHaveFocus();
    await frozen;
    const halfway = Number(getComputedStyle(tip()!).opacity);
    expect(halfway).toBeGreaterThan(0.1);
    expect(halfway).toBeLessThan(1);
    escape();
    await until(() => tip()!.hasAttribute('data-exiting'));
    await freeze(0, tip);
    expect(Number(getComputedStyle(tip()!).opacity)).toBeCloseTo(halfway, 1);
    motionsOf(tip()!).forEach((motion) => motion.play());
    await expect.poll(tip).toBeNull();
  });

  it('Tooltip: kapanış geçişi yarıda iptal olursa açıklama yine kalkar', async () => {
    const { container } = await render(middle(<Tooltip content="Your words from the last task."><Button>Report</Button></Tooltip>));
    const tip = () => document.querySelector<HTMLElement>('.ds-tooltip');
    await userEvent.tab();
    await expect.element(container.querySelector('button')!).toHaveFocus();
    await expect.poll(() => tip() && motionsOf(tip()!).length).toBe(0);
    escape();
    await freeze(0, tip);
    for (const motion of tip()!.getAnimations()) motion.cancel();
    await expect.poll(tip).toBeNull();
  });

  it('Toast inerken kapatılınca bulunduğu yerden çıkar', async () => {
    const { container } = await render(<ToastProvider><Save /></ToastProvider>);
    const spot = () => document.querySelector<HTMLElement>('.ds-toasts');
    const topOf = () => new DOMMatrix(getComputedStyle(spot()!.querySelector('.ds-toasts__hold')!).transform).f;
    container.querySelector('button')!.click();
    await freeze(100, spot);
    const halfway = topOf();
    expect(halfway).toBeLessThan(-1);
    spot()!.querySelector<HTMLElement>('button')!.click();
    await until(() => spot()!.hasAttribute('data-exiting'));
    await freeze(0, spot);
    expect(Math.abs(topOf() - halfway)).toBeLessThan(2);
    motionsOf(spot()!).forEach((motion) => motion.play());
    await expect.poll(spot).toBeNull();
  });
});
