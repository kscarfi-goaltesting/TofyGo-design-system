import { poses } from '@ds/art';
import { hasCharacter } from '@ds/brand';
import { characterMotionNames, enMessages, type CharacterMotion } from '@ds/core';
import { characterMotions, loadCharacterStill } from '@ds/motion';
import { userEvent } from 'vitest/browser';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { expectNoAxeProblems, render } from '../../test/render.tsx';
import { SceneContext } from '../internal/scene.ts';
import { CharacterStage } from './CharacterStage.tsx';

const network = vi.hoisted(() => ({ down: false }));
vi.mock('@ds/motion', async (original) => {
  const real = await original<typeof import('@ds/motion')>();
  return { ...real, loadCharacterMotion: (name: CharacterMotion) => (network.down ? Promise.reject(new Error('Çizim inmedi.')) : real.loadCharacterMotion(name)) };
});
afterEach(() => {
  network.down = false;
});

const later = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/** Çizim ayrı dosyadan iner; yüklü bilgisayarda bu bir saniyeyi aşar. */
const arrives = { timeout: 5000 };

/** Karakterin o anda görünen çizimleri: duran kare, poz ve hareketin katmanları. */
const drawings = (container: Element) =>
  [...container.querySelectorAll('.ds-character-stage :is(.ds-character-stage__still, .ds-character-stage__pose, .ds-character-stage__motion) svg')].filter((svg) => svg.checkVisibility({ visibilityProperty: true }));

/** Ekrandaki duran kare o hareketin karesi mi? */
async function expectStill(container: Element, motion: CharacterMotion) {
  const wanted = document.createElement('span');
  wanted.innerHTML = await loadCharacterStill(motion);
  await expect.poll(() => container.querySelector('.ds-character-stage__still')?.innerHTML, arrives).toBe(wanted.innerHTML);
}

/** Markanın çiziminde karakter kenardan mı geliyor? */
const comesFromEdge = hasCharacter && characterMotions['pass-by'].trim.start === 0;

/** 100 px'lik bir başlığın altında karaktere kalan yer. */
const Room = ({ height }: { height: number }) => (
  <div data-part="room" style={{ inlineSize: 360, blockSize: height, display: 'flex', flexDirection: 'column' }}>
    <div style={{ flex: 'none', blockSize: 100 }} />
    <CharacterStage motion="hello" size="fill" paused />
  </div>
);

// Maskotu olmayan markada sahne boştur; onu internal/bare-brand.test.tsx denetler.
describe.runIf(hasCharacter)('CharacterStage', () => {
  it('hareket oynar, sesi tam yerinde ister, bitince haber verir', async () => {
    const onEnd = vi.fn();
    const { container, play } = await render(<CharacterStage motion="stamp" onEnd={onEnd} />);
    await expect.poll(() => container.querySelector('[data-playing] svg'), arrives).not.toBeNull();
    await expect.poll(() => onEnd.mock.calls, arrives).toEqual([['stamp']]);
    expect(play).toHaveBeenCalledExactlyOnceWith('stamp');
  });

  // Vuruşu en geç gelen hareket: kurulum gecikmesi vuruşa kadar biter.
  const strikes = (Object.entries(characterMotions) as [CharacterMotion, { loop: boolean; cues: readonly number[] }][])
    .filter(([, { loop }]) => !loop)
    .map(([name, { cues }]) => [name, cues[0] ?? 0] as const);
  const [latest, strike = 0] = strikes.sort(([, one], [, other]) => other - one)[0] ?? [];
  it.runIf(strike > 400)('çizim ağır kurulsa da ses görüntünün saatinden çalar', { retry: 2 }, async () => {
    const { default: lottie } = (await import('lottie-web/build/player/lottie_light.js')) as unknown as { default: { loadAnimation(options: object): { currentRawFrame: number; frameRate: number } } };
    const load = lottie.loadAnimation;
    let item: ReturnType<typeof load> | undefined;
    const slow = vi.spyOn(lottie, 'loadAnimation').mockImplementation((options) => {
      item = load(options);
      // Eski çizim oynarken yenisi 160 ms'de kurulur: oynatıcının saati bu süreyi de sayar.
      for (const until = performance.now() + 160; performance.now() < until; );
      return item;
    });
    try {
      const heard: number[] = [];
      const { container, play, update } = await render(<CharacterStage motion="breathe" />);
      await expect.poll(() => container.querySelector('[data-playing] svg'), arrives).not.toBeNull();
      play.mockImplementation(() => {
        heard.push((item!.currentRawFrame / item!.frameRate) * 1000);
        return 0;
      });
      await update(<CharacterStage motion={latest} />);
      await expect.poll(() => heard.length, arrives).toBeGreaterThan(0);
      expect(Math.abs(heard[0]! - strike)).toBeLessThan(40);
    } finally {
      slow.mockRestore();
    }
  });

  it('azaltılmış harekette oynamaz ama uygulamayı bekletmez', async () => {
    const onEnd = vi.fn();
    const { container, play } = await render(<CharacterStage motion="jump" onEnd={onEnd} />, { motion: 'reduce' });
    await expect.poll(() => onEnd.mock.calls).toEqual([['jump']]);
    expect(container.querySelector('[data-playing]')).toBeNull();
    expect(play).not.toHaveBeenCalled();
    await expect.poll(() => container.querySelector('.ds-character-stage__still svg'), arrives).not.toBeNull();
  });

  it('dokunuş hareketi keser, sıradaki iş beklemez', async () => {
    const onEnd = vi.fn();
    const { container } = await render(<CharacterStage motion="high-five" onEnd={onEnd} />);
    await expect.poll(() => container.querySelector('[data-playing]'), arrives).not.toBeNull();
    window.dispatchEvent(new PointerEvent('pointerdown'));
    await expect.poll(() => onEnd.mock.calls, { timeout: 400 }).toEqual([['high-five']]);
  });

  it('sırasını beklerken hareketin başladığı duruşta durur', async () => {
    const { container, update } = await render(<CharacterStage motion="stamp" delay={60_000} />);
    await expectStill(container, 'breathe');
    await update(<CharacterStage motion="listen" delay={60_000} />);
    await expectStill(container, 'listen');
  });

  it.runIf(comesFromEdge)('kenardan gelen karakter gelmeden görünmez', async () => {
    const { container } = await render(<CharacterStage motion="pass-by" delay={60_000} />);
    await later(300);
    expect(drawings(container)).toHaveLength(0);
  });

  it('duran kare ve hareketler üst üste binmez', async () => {
    const { container, update } = await render(<CharacterStage motion="listen" />);
    const seen: number[] = [];
    const watch = new MutationObserver(() => seen.push(drawings(container).length));
    watch.observe(container, { childList: true, subtree: true, attributeFilter: ['data-playing', 'data-ready'] });
    const name = () => container.querySelector('[data-playing]')?.getAttribute('data-motion-name');
    await expect.poll(name, arrives).toBe('listen');
    await update(<CharacterStage motion="hello" />);
    await expect.poll(name, arrives).toBe('hello');
    await later(300);
    watch.disconnect();
    expect(Math.max(...seen)).toBe(1);
  });

  it.each(['md', 'xl'] as const)('%s: sahne değişince karakter tek karede boy değiştirmez, yeni boyuna oturur', async (size) => {
    const small = (['stamp', 'jump'] as const).find((name) => characterMotions[name].stand);
    if (!small) return;
    const { container, update } = await render(<CharacterStage motion="breathe" size={size} />);
    const last = () => container.querySelector('.ds-character-stage__motion')?.lastElementChild;
    await expect.poll(() => container.querySelector('[data-playing][data-motion-name="breathe"]'), arrives).not.toBeNull();
    // Her karede ekranda duran son çizimin boyu yazılır: yeni çizim geldiği anda eski boydadır, sonra kendi boyuna iner.
    const old = last();
    const seen: number[] = [];
    let watching = true;
    const watch = () => {
      const drawing = last();
      if (drawing && drawing !== old) seen.push(Number(getComputedStyle(drawing).scale.replace('none', '1')));
      if (watching) requestAnimationFrame(watch);
    };
    requestAnimationFrame(watch);
    await update(<CharacterStage motion={small} size={size} />);
    await expect.poll(() => seen.length > 4 && seen.at(-1), arrives).toBe(1);
    watching = false;
    const before = 1 / characterMotions[small].stand!.scale;
    expect(seen[0]!).toBeGreaterThan(1 + (before - 1) / 2);
    expect(new Set(seen).size).toBeGreaterThan(3);
  });

  it('iz bırakan hareket bitince son karesinde kalır, öbürleri nefese döner', async () => {
    const onEnd = vi.fn();
    const { container, update } = await render(<CharacterStage motion="stamp" onEnd={onEnd} />);
    const name = () => container.querySelector('.ds-character-stage')!.getAttribute('data-motion-name');
    await expect.poll(() => onEnd.mock.calls, arrives).toEqual([['stamp']]);
    await later(100);
    expect(name()).toBe('stamp');
    expect(drawings(container)).toHaveLength(1);
    await update(<CharacterStage motion="correct" onEnd={onEnd} />);
    await expect.poll(name, arrives).toBe('correct');
    await expect.poll(name, arrives).toBe('breathe');
  });

  it.runIf(comesFromEdge)('kenardan gelen karakter yarıda kesilince duran karesine geçer, adımları susar', async () => {
    const onEnd = vi.fn();
    const { container, play } = await render(<CharacterStage motion="pass-by" onEnd={onEnd} />);
    await expect.poll(() => container.querySelector('[data-playing]'), arrives).not.toBeNull();
    window.dispatchEvent(new PointerEvent('pointerdown'));
    await expect.poll(() => onEnd.mock.calls).toEqual([['pass-by']]);
    await expect.poll(() => container.querySelector('[data-playing]')).toBeNull();
    await expectStill(container, 'pass-by');
    const steps = play.mock.calls.length;
    await later(600);
    expect(play.mock.calls).toHaveLength(steps);
  });

  it('hareket inmezse duran karesinde kalır, uygulamayı bekletmez', async () => {
    network.down = true;
    const onEnd = vi.fn();
    const { container, play } = await render(<CharacterStage motion="correct" onEnd={onEnd} />);
    await expect.poll(() => onEnd.mock.calls).toEqual([['correct']]);
    await expectStill(container, 'correct');
    expect(container.querySelector('[data-playing]')).toBeNull();
    expect(play).not.toHaveBeenCalled();
  });

  it('karaktere dokununca selam verir', async () => {
    const { container, getByRole } = await render(<CharacterStage motion="breathe" interactive />);
    await getByRole('button', { name: enMessages.CharacterStage.greet }).click();
    await expect.poll(() => container.querySelector('.ds-character-stage')!.getAttribute('data-motion-name')).toBe('hello');
    await expectNoAxeProblems(container);
  });

  it.each([
    ['kenara basan', <CharacterStage motion="breathe" grounded interactive />],
    ['kalan yeri dolduran', <div style={{ display: 'flex', flexDirection: 'column', blockSize: 400, inlineSize: 360 }}><CharacterStage motion="breathe" size="fill" interactive /></div>],
  ])('%s karakterin dokunma alanı altındaki karta değmez, odak halkası sahnenin yanlarında kesilmez', async (_name, shown) => {
    const { container, getByRole } = await render(shown);
    const stage = container.querySelector('.ds-character-stage')!.getBoundingClientRect();
    const greet = getByRole('button').element();
    const area = greet.getBoundingClientRect();
    expect(area.top).toBeGreaterThan(stage.top - 0.5);
    expect(area.height).toBeGreaterThan(48);
    expect(stage.bottom - area.bottom).toBeCloseTo(8, 0);
    await userEvent.tab();
    expect(document.activeElement).toBe(greet);
    const { outlineOffset, outlineWidth } = getComputedStyle(greet);
    expect(parseFloat(outlineWidth)).toBeGreaterThan(0);
    expect(parseFloat(outlineOffset) + parseFloat(outlineWidth)).toBeLessThanOrEqual(0);
  });

  it('ekranda aynı anda tek karakter oynar', async () => {
    const { container } = await render(
      <>
        <CharacterStage motion="listen" testID="first" />
        <CharacterStage motion="speak" testID="second" />
      </>,
    );
    await expect.poll(() => container.querySelectorAll('[data-playing]').length, arrives).toBe(1);
    await new Promise((resolve) => setTimeout(resolve, 300));
    expect(container.querySelectorAll('[data-playing]').length).toBe(1);
  });

  it('önce hareketi oynar, sonra pozunda kalır', async () => {
    const { container, getByRole } = await render(<CharacterStage motion="high-five" pose="welcome" size="xl" />);
    const stage = container.querySelector('.ds-character-stage')!;
    await expect.poll(() => stage.hasAttribute('data-playing'), arrives).toBe(true);
    expect(stage.hasAttribute('data-posed')).toBe(false);
    await expect.element(getByRole('img')).toHaveAccessibleName(enMessages.CharacterStage.welcome);
    window.dispatchEvent(new PointerEvent('pointerdown'));
    await expect.poll(() => stage.hasAttribute('data-posed')).toBe(true);
    await expect.poll(() => container.querySelector('.ds-character-stage__pose svg'), arrives).not.toBeNull();
    await expect.poll(() => stage.hasAttribute('data-playing')).toBe(false);
  });

  it('hareketsiz verilen poz ve azaltılmış hareket baştan durur', async () => {
    const { container, update } = await render(<CharacterStage pose="welcome" />, { motion: 'reduce' });
    const posed = () => container.querySelector('.ds-character-stage')!.hasAttribute('data-posed');
    expect(posed()).toBe(true);
    await update(<CharacterStage motion="hello" pose="welcome" />);
    expect(posed()).toBe(true);
  });

  it('markanın çizmediği pozda hareketiyle kalır, kaybolmaz', async () => {
    const { container, getByRole } = await render(<CharacterStage motion="breathe" pose={'atlantis' as never} paused />);
    const stage = container.querySelector('.ds-character-stage')!;
    expect(stage.hasAttribute('data-posed')).toBe(false);
    await expect.poll(() => stage.querySelector('.ds-character-stage__still svg'), arrives).not.toBeNull();
    await expect.element(getByRole('img')).toHaveAccessibleName(enMessages.CharacterStage.breathe);
  });

  it('tam ekran boyu dar kaba sığar, kareyi kutuyla birlikte küçültür', async () => {
    const { container } = await render(
      <div style={{ width: 200 }}>
        <CharacterStage motion="hello" size="xl" paused />
      </div>,
    );
    const stage = container.querySelector<HTMLElement>('.ds-character-stage')!;
    expect(stage.offsetWidth).toBe(200);
    expect(stage.parentElement!.scrollWidth).toBe(200);
    // Karenin saydam payı kutunun dışındadır: kare kutudan geniş, oranı bozulmamış.
    const frame = stage.querySelector('.ds-character-stage__still')!.getBoundingClientRect();
    expect(frame.width).toBeGreaterThan(200);
    expect(frame.width).toBeCloseTo(frame.height, 0);
  });

  it('kenara basan karakterin saydam payı yer tutmaz, karesi aynı boydadır', async () => {
    const { container, update } = await render(<CharacterStage motion="hello" size="sm" paused />);
    const measure = () => ['.ds-character-stage', '.ds-character-stage__still'].map((part) => container.querySelector(part)!.getBoundingClientRect());
    const [, free] = measure();
    await update(<CharacterStage motion="hello" size="sm" grounded paused />);
    const [stage, frame] = measure();
    expect(frame!.width).toBeCloseTo(free!.width, 0);
    expect(stage!.height).toBeLessThan(frame!.height);
    // Ayakları kutunun alt kenarındadır: altındaki pay kutunun dışında kalır.
    expect(frame!.bottom - stage!.bottom).toBeGreaterThan(1);
  });

  it('kalan yeri doldurur: başlık ve buton yerini alır, karakter artan boya sığar', async () => {
    const { container, update } = await render(<Room height={500} />);
    const sizes = () => ['.ds-character-stage', '.ds-character-stage__still', '[data-part=room]'].map((part) => container.querySelector(part)!.getBoundingClientRect());
    const [stage, frame, room] = sizes();
    expect(stage!.height).toBeCloseTo(400, 0);
    expect(frame!.width).toBeCloseTo(frame!.height, 0);
    expect(room!.height).toBeCloseTo(500, 0);
    await update(<Room height={300} />);
    const [shorter, smaller, same] = sizes();
    expect(shorter!.height).toBeCloseTo(200, 0);
    expect(smaller!.height).toBeLessThan(frame!.height);
    expect(same!.height).toBeCloseTo(300, 0);
  });

  it.each([
    ['düz akışta', {}, 128],
    ['alçak sütunda', { display: 'flex', flexDirection: 'column', blockSize: 60 }, 128],
    ['satırda', { display: 'flex', blockSize: 300 }, 300],
  ] as const)('kalan yeri dolduran karakter %s görünür ve kutusunu doldurur', async (_name, style, height) => {
    const { container } = await render(<div style={{ inlineSize: 342, ...style }}><CharacterStage motion="hello" size="fill" paused /></div>);
    const stage = container.querySelector('.ds-character-stage')!.getBoundingClientRect();
    const drawing = container.querySelector('.ds-character-stage__still')!.getBoundingClientRect();
    const { trim } = characterMotions.hello;
    expect(stage.height).toBeCloseTo(height, 0);
    // Ayaklar alt kenardadır, figür ya boyu ya eni doldurur. Çizimin payı yuvarlanır, birkaç piksel oynar.
    expect(Math.abs(drawing.bottom - trim.bottom * drawing.height - stage.bottom)).toBeLessThan(4);
    expect(Math.max(drawing.height * 0.8 / stage.height, drawing.width * 0.68 / stage.width)).toBeCloseTo(1, 1);
  });

  it.each([{ size: 'fill' }, { size: 'lg', grounded: true }] as const)('sayfanın en altında durunca çizimin saydam altı sayfayı uzatmaz: %o', async (extra) => {
    const { container } = await render(
      <div data-page="" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', blockSize: 500, inlineSize: 360, overflow: 'auto' }}>
        <CharacterStage motion="hello" paused {...extra} />
      </div>,
    );
    const { scrollHeight, clientHeight } = container.querySelector('[data-page]')!;
    expect(scrollHeight).toBe(clientHeight);
  });

  it('tam ekranda hiçbir hareketin başı kutusunun üstünden taşmaz: zıplayan, ekranın kenarında kesilmez', async () => {
    const { container, update } = await render(<CharacterStage motion="hello" size="xl" paused />);
    const above: Partial<Record<CharacterMotion, number>> = {};
    for (const motion of characterMotionNames) {
      const { trim } = characterMotions[motion];
      if (trim.start === 0) continue; // Kenardan gelen, karesini doldurur.
      await update(<CharacterStage motion={motion} size="xl" paused />);
      const [stage, frame] = ['.ds-character-stage', '.ds-character-stage__still'].map((part) => container.querySelector(part)!.getBoundingClientRect());
      const over = stage!.top - (frame!.top + trim.top * frame!.height);
      if (over > 1) above[motion] = Math.round(over);
    }
    expect(above).toEqual({});
  });

  it('kalan yeri dolduran poz ekranın enine kadar büyür, hareketi onunla aynı boydadır', async () => {
    const { container } = await render(
      <div style={{ inlineSize: 360, blockSize: 900, display: 'flex', flexDirection: 'column' }}>
        <CharacterStage motion="hello" pose="welcome" size="fill" />
      </div>,
      { motion: 'reduce' },
    );
    const frame = container.querySelector('.ds-character-stage__pose')!.getBoundingClientRect();
    const { aspectRatio } = poses.welcome;
    const figure = Math.min(frame.width, frame.height * aspectRatio);
    // Kollara ayrılan yer boş kalmaz: dar poz da kutunun enine yaklaşır.
    expect(figure).toBeGreaterThan(330);
    expect(figure).toBeLessThanOrEqual(360);
  });

  it('kenardan bakan karakter tam ekranda kutusunun altından taşmaz', async () => {
    const { container, update } = await render(<CharacterStage motion="peek-in" size="xl" paused />);
    const below = () => {
      const [stage, frame] = ['.ds-character-stage', '.ds-character-stage__still'].map((part) => container.querySelector(part)!.getBoundingClientRect());
      return frame!.bottom - stage!.bottom;
    };
    expect(below()).toBeCloseTo(0, 0);
    // Öbür duruşların altındaki saydam pay kutunun dışında kalır.
    await update(<CharacterStage motion="hello" size="xl" paused />);
    expect(below()).toBeGreaterThan(1);
  });

  it('aynı sahnedeki nefes ve poz, asıl hareketteki karakterin boyundadır', async () => {
    const { stand } = characterMotions.stamp;
    const { container, update } = await render(
      <SceneContext value="stamp">
        <CharacterStage motion="breathe" paused />
      </SceneContext>,
    );
    const scale = (part: string) => getComputedStyle(container.querySelector(`.ds-character-stage__${part}`)!).scale;
    expect(scale('still')).toBe(stand ? `${stand.scale}` : 'none');
    await update(
      <SceneContext value="stamp">
        <CharacterStage pose="welcome" />
      </SceneContext>,
    );
    expect(scale('pose')).toBe(stand ? `${stand.scale}` : 'none');
    await update(<CharacterStage motion="stamp" paused />);
    expect(scale('still')).toBe('none');
  });

  it('anlatımı vardır; süs olunca okuyucu atlar', async () => {
    const { container, getByRole, update } = await render(<CharacterStage motion="rest" paused />);
    await expect.element(getByRole('img')).toHaveAccessibleName();
    await update(<CharacterStage motion="rest" paused alt="" />);
    expect(container.querySelector('.ds-character-stage')!.getAttribute('aria-hidden')).toBe('true');
  });
});
