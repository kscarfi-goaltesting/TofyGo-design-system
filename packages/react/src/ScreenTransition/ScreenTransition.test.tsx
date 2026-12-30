import { useState, type CSSProperties, type ReactNode } from 'react';
import { character, emblemShape, hasCharacter } from '@ds/brand';
import { resetWarnings } from '@ds/core';
import { HomeIcon } from '@ds/icons';
import { describe, expect, it, vi } from 'vitest';
import { userEvent } from 'vitest/browser';
import { expectNoAxeProblems, render } from '../../test/render.tsx';
import { CharacterStage } from '../CharacterStage/CharacterStage.tsx';
import { NavigationBar } from '../NavigationBar/NavigationBar.tsx';
import { SkillProgress } from '../SkillProgress/SkillProgress.tsx';
import { Stamp } from '../Stamp/Stamp.tsx';
import { ScreenTransition, type ScreenTransitionProps } from './ScreenTransition.tsx';

const screen = (key: string, extra: Partial<ScreenTransitionProps> = {}) => (
  <div style={{ width: 360 }}>
    <ScreenTransition screenKey={key} {...extra}>
      <h1>Screen {key}</h1>
      <button type="button">Go {key}</button>
    </ScreenTransition>
  </div>
);
const box = (container: Element) => container.querySelector('.ds-screen-transition')!;

describe('ScreenTransition', () => {
  it('ilk ekran hareketsiz gelir ve odağı almaz', async () => {
    const { container, getByRole } = await render(screen('one'));
    await expect.element(getByRole('heading', { name: 'Screen one' })).toBeVisible();
    expect(box(container).hasAttribute('data-playing')).toBe(false);
    expect(document.activeElement).toBe(document.body);
    await expectNoAxeProblems(container);
  });

  it('yeni ekran kayar, odak başlığına gider, eski ekran okunmaz ve sonra kalkar', async () => {
    const onEnd = vi.fn();
    const { container, getByRole, update } = await render(screen('one', { onEnd }));
    await update(screen('two', { onEnd }));
    const leaving = container.querySelector('[data-leaving]')!;
    expect(leaving.textContent).toContain('Screen one');
    expect(leaving.hasAttribute('inert')).toBe(true);
    await expect.element(getByRole('heading', { name: 'Screen two' })).toHaveFocus();
    await expect.poll(() => container.querySelector('[data-leaving]')).toBeNull();
    expect(onEnd).toHaveBeenCalledOnce();
    await expectNoAxeProblems(container);
  });

  it('yeni ekran başından başlar: yukarıda kalan baş görünür olur, kendi kutusunun dışındaki sayfa oynamaz', async () => {
    const inBox = (key: string) => (
      <div style={{ blockSize: 3000, paddingBlockStart: 600 }}>
        <div data-testid="scroller" style={{ blockSize: 300, overflow: 'auto' }}>
          <div style={{ blockSize: 64 }} />
          <ScreenTransition screenKey={key}>
            <h1>Screen {key}</h1>
            <div style={{ blockSize: 900 }} />
          </ScreenTransition>
        </div>
      </div>
    );
    const { getByTestId, update } = await render(inBox('one'));
    const scroller = getByTestId('scroller').element();
    scroller.scrollTop = 500;
    await update(inBox('two'));
    await expect.poll(() => scroller.scrollTop).toBe(64);
    expect(window.scrollY).toBe(0);
    // Başı görünen ekran değişince hiçbir şey kaymaz.
    scroller.scrollTop = 20;
    await update(inBox('three'));
    await expect.poll(() => scroller.querySelector('[data-leaving]')).toBeNull();
    expect(scroller.scrollTop).toBe(20);
  });

  it('dokunuş beklemez: hareketi bitirir', async () => {
    const onEnd = vi.fn();
    const { container, update } = await render(screen('one', { onEnd }));
    await update(screen('two', { onEnd, direction: 'back' }));
    expect(box(container).getAttribute('data-direction')).toBe('back');
    window.dispatchEvent(new PointerEvent('pointerdown'));
    await expect.poll(() => container.querySelector('[data-leaving]')).toBeNull();
    expect(onEnd).toHaveBeenCalledOnce();
  });

  it('giden ekran solmaz, yalnızca kayar: altından uygulamanın zemini parlamaz', async () => {
    const { container, update } = await render(screen('one'));
    await update(screen('two'));
    const properties = container.querySelector('[data-leaving]')!.getAnimations().flatMap((motion) => (motion.effect as KeyframeEffect).getKeyframes().flatMap((frame) => Object.keys(frame)));
    expect(properties).toContain('transform');
    expect(properties).not.toContain('opacity');
  });

  it('kendi odağını seçen ekranın odağı yerinde kalır', async () => {
    const field = (key: string) => (
      <ScreenTransition screenKey={key}>
        <h1>Screen {key}</h1>
        <input key={key} aria-label={`Name ${key}`} autoFocus={key === 'two'} />
      </ScreenTransition>
    );
    const { getByRole, update } = await render(field('one'));
    await update(field('two'));
    await expect.element(getByRole('textbox', { name: 'Name two' })).toHaveFocus();
  });

  it('giden ekran son hâliyle gider, durumunu yitirmez', async () => {
    function Counter() {
      const [count, setCount] = useState(0);
      return (
        <button type="button" onClick={() => setCount(count + 1)}>
          Count {count}
        </button>
      );
    }
    const at = (key: string) => (
      <ScreenTransition screenKey={key}>
        <h1>{key}</h1>
        {key === 'one' && <Counter />}
      </ScreenTransition>
    );
    const { container, getByRole, update } = await render(at('one'));
    await userEvent.click(getByRole('button', { name: 'Count 0' }));
    await update(at('two'));
    expect(container.querySelector('[data-leaving]')!.textContent).toContain('Count 1');
  });

  it.runIf(hasCharacter)('sayfa kayarken tek karakter görünür: yeni ekranda da varsa gidendeki hemen çekilir, yoksa sayfasıyla gider', async () => {
    const at = (key: string, inside?: ReactNode) => (
      <ScreenTransition screenKey={key}>
        <h1>Screen {key}</h1>
        {inside}
      </ScreenTransition>
    );
    const { container, update } = await render(at('one', <CharacterStage alt="" />));
    const seen = () => [...container.querySelectorAll('.ds-character-stage')].map((stage) => getComputedStyle(stage).visibility);
    await update(at('two'));
    expect(seen()).toEqual(['visible']);
    await expect.poll(() => container.querySelector('[data-leaving]')).toBeNull();
    await update(at('three', <CharacterStage alt="" />));
    await expect.poll(() => container.querySelector('[data-leaving]')).toBeNull();
    await update(at('four', <CharacterStage alt="" />));
    expect(seen()).toEqual(['hidden', 'visible']);
  });

  it('dar kapta yeni şehre karakterle geçilir, geniş kapta sayfa kayar', async () => {
    const at = (key: string, width: number) => (
      <div style={{ width }}>
        <ScreenTransition screenKey={key} kind="city">
          <h1>{key}</h1>
        </ScreenTransition>
      </div>
    );
    const { container, update } = await render(at('one', 360));
    await update(at('two', 360));
    expect(container.querySelector('[data-motion-name="pass-by"]') !== null).toBe(hasCharacter);
    // Yürüyecek karakter yoksa dar kapta da sayfa kayar.
    expect(box(container).getAttribute('data-playing')).toBe(hasCharacter ? 'walk' : 'page');
    window.dispatchEvent(new PointerEvent('pointerdown'));
    await expect.poll(() => container.querySelector('.ds-character-stage')).toBeNull();
    await update(at('two', 700));
    await new Promise((done) => setTimeout(done, 100));
    await update(at('three', 700));
    expect(container.querySelector('.ds-character-stage')).toBeNull();
    expect(box(container).getAttribute('data-playing')).toBe('page');
  });

  it('giden ekran görüldüğü yerden ve kendi boyunda gider: başına sıçramaz, altındaki buton aşağı kaymaz', async () => {
    const page = (key: string, tall: number) => (
      <div data-testid="scroller" style={{ blockSize: 300, inlineSize: 360, overflow: 'auto', '--ds-screen-height': '300px' } as CSSProperties}>
        <ScreenTransition screenKey={key}>
          <div style={{ flex: '1 0 auto', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', minBlockSize: tall }}>
            <h1>Screen {key}</h1>
            <button type="button">Go {key}</button>
          </div>
        </ScreenTransition>
      </div>
    );
    const places = (container: Element) => ['h1', 'button'].map((name) => Math.round(container.querySelector(`[data-leaving] ${name}`)!.getBoundingClientRect().top));
    const { container, getByTestId, getByRole, update } = await render(page('one', 700));
    getByTestId('scroller').element().scrollTop = 400;
    const seen = [getByRole('heading').element(), getByRole('button').element()].map((part) => Math.round(part.getBoundingClientRect().top));
    // Kısa ekrana geçince kaydıracak yer kalmaz, uzun ekrana geçince kutu uzar. İkisinde de eski ekran yerinde kalır.
    await update(page('two', 300));
    expect(getByTestId('scroller').element().scrollTop).toBe(0);
    expect(places(container)).toEqual(seen);
    await expect.poll(() => container.querySelector('[data-leaving]')).toBeNull();
    const short = Math.round(getByRole('button').element().getBoundingClientRect().top);
    await update(page('three', 900));
    expect(places(container)[1]).toBe(short);
  });

  it('sayfa kayarken alttaki menü yerinde durur', async () => {
    const items = ['Today', 'Passport', 'Journey'].map((label) => ({ id: label, label, icon: HomeIcon }));
    const at = (key: string, direction: 'forward' | 'back') => (
      <div style={{ inlineSize: 700 }}>
        <ScreenTransition screenKey={key} direction={direction}>
          <h1>Screen {key}</h1>
          <NavigationBar items={items} value="Today" onChange={() => {}} />
        </ScreenTransition>
      </div>
    );
    const { container, update } = await render(at('one', 'forward'));
    const left = Math.round(container.querySelector('nav')!.getBoundingClientRect().left);
    for (const [key, direction] of [['two', 'forward'], ['three', 'back']] as const) {
      await update(at(key, direction));
      // Kelimeler ölçülürken yazının kendi hareketi yarıda kalabilir: yalnızca kayanlar tutulur.
      const motions = box(container)
        .getAnimations({ subtree: true })
        .filter((motion) => motion instanceof CSSAnimation && motion.animationName.startsWith('ds-screen-transition'));
      await Promise.all(motions.map((motion) => motion.ready));
      motions.forEach((motion) => {
        motion.pause();
        motion.currentTime = 60;
      });
      const [leaving, coming] = ['[data-leaving]', '.ds-screen-transition__screen:not([data-leaving])'].map((name) => container.querySelector(name)!);
      expect(Math.abs(coming!.getBoundingClientRect().left - left)).toBeGreaterThan(40);
      for (const screenBox of [leaving!, coming!]) expect(Math.abs(screenBox.querySelector('nav')!.getBoundingClientRect().left - left)).toBeLessThan(1);
      motions.forEach((motion) => motion.finish());
      await expect.poll(() => container.querySelector('[data-leaving]')).toBeNull();
    }
  });

  it('giden ekranda menü yoksa gelen menü sayfasıyla kayar: giden ekranın butonunu örtmez', async () => {
    const items = ['Today', 'Passport', 'Journey'].map((label) => ({ id: label, label, icon: HomeIcon }));
    const at = (key: string, menu: boolean) => (
      <div style={{ inlineSize: 360 }}>
        <ScreenTransition screenKey={key}>
          <h1>Screen {key}</h1>
          {menu && <NavigationBar items={items} value="Today" onChange={() => {}} />}
        </ScreenTransition>
      </div>
    );
    const { container, update } = await render(at('one', false));
    await update(at('two', true));
    expect(box(container).getAttribute('data-playing')).toBe('page');
    expect(getComputedStyle(container.querySelector('nav')!).animationName).toBe('none');
  });

  it('geçişin içindeki geçiş kendi başınadır: dıştaki kayarken içteki ekran bir kez daha kaymaz', async () => {
    const at = (key: string) => (
      <div style={{ inlineSize: 360 }}>
        <ScreenTransition screenKey={key}>
          <ScreenTransition screenKey="same">
            <h1>Screen {key}</h1>
          </ScreenTransition>
        </ScreenTransition>
      </div>
    );
    const { container, update } = await render(at('one'));
    await update(at('two'));
    const inner = [...container.querySelectorAll('.ds-screen-transition .ds-screen-transition > .ds-screen-transition__screen')];
    expect(inner).toHaveLength(2);
    expect(inner.map((page) => getComputedStyle(page).animationName)).toEqual(['none', 'none']);
  });

  describe.skipIf(!hasCharacter)('yeni şehre yürürken', () => {
    const city = (key: string, inside?: ReactNode) => (
      <div style={{ inlineSize: 360 }}>
        <ScreenTransition screenKey={key} kind="city">
          <h1>{key}</h1>
          {inside}
          <div style={{ blockSize: 2000 }} />
        </ScreenTransition>
      </div>
    );
    const find = (container: Element, name: string) => container.querySelector(`.ds-screen-transition__${name}`)!;

    it('giden sayfadaki karakter hemen çekilir: ekranda iki karakter görünmez', async () => {
      const { container, update } = await render(city('one', <CharacterStage motion="breathe" alt="" />));
      await update(city('two'));
      expect(getComputedStyle(container.querySelector('[data-leaving] .ds-character-stage')!).visibility).toBe('hidden');
      expect(getComputedStyle(find(container, 'walk').querySelector('.ds-character-stage')!).visibility).toBe('visible');
    });

    it('karakter uzun sayfanın değil ekranın ortasındadır', async () => {
      const { container, update } = await render(city('one'));
      await update(city('two'));
      expect(find(container, 'walk').getBoundingClientRect().height).toBeGreaterThan(2000);
      const { top, bottom } = find(container, 'scene').getBoundingClientRect();
      expect([Math.round(top), Math.round(bottom)]).toEqual([0, window.innerHeight]);
    });

    it('geçince zemin yeni ekranın üstünden açılır, dokunuşu yeni ekran alır', async () => {
      const { container, update } = await render(city('one'));
      await update(city('two'));
      expect(getComputedStyle(find(container, 'screen:not([data-leaving])')).opacity).toBe('0');
      window.dispatchEvent(new PointerEvent('pointerdown'));
      await expect.poll(() => container.querySelector('[data-leaving]')).toBeNull();
      expect(getComputedStyle(find(container, 'screen')).opacity).toBe('1');
      expect(getComputedStyle(find(container, 'walk')).pointerEvents).toBe('none');
      await expect.poll(() => find(container, 'walk')).toBeNull();
    });

    it('iki ekrandaki karakterler bekler, yeni ekrandaki o geçince başlar', async () => {
      resetWarnings();
      const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
      const { container, update } = await render(city('one', <CharacterStage key="a" motion="think" />));
      await update(city('two', <CharacterStage key="b" motion="listen" testID="next" />));
      await expect.poll(() => find(container, 'scene').querySelector('[data-playing]'), { timeout: 5000 }).not.toBeNull();
      expect(container.querySelectorAll('.ds-character-stage[data-playing]')).toHaveLength(1);
      window.dispatchEvent(new PointerEvent('pointerdown'));
      await expect.poll(() => container.querySelector('[data-testid="next"]')!.hasAttribute('data-playing'), { timeout: 5000 }).toBe(true);
      expect(warn).not.toHaveBeenCalled();
      warn.mockRestore();
    });
  });

  describe('kapak ve gece', () => {
    const passport = character?.passport;
    const kinds = ['cover', 'night'] as const;
    /** Markada oynayan tür. Öbüründe yeni ekran yalnızca belirir. */
    const plays = { cover: passport !== undefined, night: emblemShape.own };
    const go = vi.fn();
    const source = {
      cover: hasCharacter ? <CharacterStage pose="welcome" size="lg" alt="" /> : null,
      night: <SkillProgress skills={{ reading: true }} />,
    };
    const at = (key: string, kind: (typeof kinds)[number], from: ReactNode = source[kind], extra: Partial<ScreenTransitionProps> = {}) => (
      <div style={{ inlineSize: 360, '--ds-screen-height': '600px' } as CSSProperties}>
        <ScreenTransition screenKey={key} kind={kind} {...extra}>
          <h1>Screen {key}</h1>
          {key === 'one' ? from : <button type="button" onClick={go}>Next</button>}
        </ScreenTransition>
      </div>
    );
    const look = (container: Element) => box(container).getAttribute('data-playing');
    const coming = '.ds-screen-transition__screen:not([data-leaving])';
    /** Geçişin kendi hareketleri. Durur ve istenen ana gider. */
    const motionsAt = (container: Element, time: number) => {
      const motions = box(container)
        .getAnimations({ subtree: true })
        .filter((motion): motion is CSSAnimation => motion instanceof CSSAnimation && !(motion.effect as KeyframeEffect).target!.closest('.ds-character-stage'));
      motions.forEach((motion) => {
        motion.pause();
        motion.currentTime = time;
      });
      return motions;
    };
    const middle = (part: Element) => {
      const { x, y, width, height } = part.getBoundingClientRect();
      return { x: x + width / 2, y: y + height / 2, width, height };
    };
    /** Kaynağın durduğu yer. Giriş hareketi sürerken ölçülürse yavaş makinede geçişin gördüğü yerden kayar. */
    const settled = (part: Element) => {
      for (let at: Element | null = part; at; at = at.parentElement) {
        at.getAnimations().forEach((motion) => Number.isFinite(motion.effect!.getComputedTiming().endTime) && motion.finish());
      }
      return middle(part);
    };
    const near = (seen: number, wanted: number) => expect(Math.abs(seen - wanted), `${seen} yerine ${wanted}`).toBeLessThan(1.5);
    const lasts = (container: Element) => Math.round(Math.max(...motionsAt(container, 0).map((motion) => Number(motion.effect!.getComputedTiming().endTime))));

    it.each(kinds)('%s: odak başlığa gider, giden ekran basılamaz, ses ve bitiş bir kezdir', async (kind) => {
      const onEnd = vi.fn();
      const { container, getByRole, play, update } = await render(at('one', kind, source[kind], { onEnd }));
      await update(at('two', kind, source[kind], { onEnd }));
      expect(look(container)).toBe(plays[kind] ? kind : 'fade');
      expect(container.querySelector('[data-leaving]')!.hasAttribute('inert')).toBe(true);
      await expect.element(getByRole('heading', { name: 'Screen two' })).toHaveFocus();
      // Büyüyen parça tek işarettir, yola ayrıca iz basılmaz.
      expect(container.querySelector('.ds-screen-transition__steps')).toBeNull();
      await expect.poll(() => container.querySelector('[data-leaving]')).toBeNull();
      expect(look(container)).toBeNull();
      expect(onEnd).toHaveBeenCalledOnce();
      expect(play.mock.calls.filter(([moment]) => moment === 'screen-change')).toHaveLength(1);
      await expectNoAxeProblems(container);
    });

    it.each(kinds)('%s: azaltılmış harekette yeni ekran 150 ms\'de belirir', async (kind) => {
      const onEnd = vi.fn();
      const { container, update } = await render(at('one', kind, source[kind], { onEnd }), { motion: 'reduce' });
      await update(at('two', kind, source[kind], { onEnd }));
      expect(look(container)).toBe('fade');
      // Yeni ekran belirirken giden ekranın karakteri altından görünmez.
      for (const gone of container.querySelectorAll('[data-leaving] .ds-character-stage')) expect(getComputedStyle(gone).visibility).toBe('hidden');
      expect(lasts(container)).toBe(150);
      motionsAt(container, 0).forEach((motion) => motion.play());
      await expect.poll(() => container.querySelector('[data-leaving]')).toBeNull();
      expect(onEnd).toHaveBeenCalledOnce();
    });

    it.each(kinds)('%s: kesen dokunuş hareketi bitirir, altından çıkan butona basmaz', async (kind) => {
      go.mockClear();
      const { container, update } = await render(at('one', kind));
      await update(at('two', kind));
      const next = container.querySelector<HTMLElement>(`${coming} button`)!;
      next.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }));
      next.click();
      await expect.poll(() => container.querySelector('[data-leaving]')).toBeNull();
      expect(go).not.toHaveBeenCalled();
      next.click();
      expect(go).toHaveBeenCalledOnce();
    });

    it.skipIf(!passport)('yeni ekran yerine oturduysa kapağın son dönüşünü kesen dokunuş butona basar', async () => {
      go.mockClear();
      const { container, update } = await render(at('one', 'cover'));
      await update(at('two', 'cover'));
      motionsAt(container, 601);
      const next = container.querySelector<HTMLElement>(`${coming} button`)!;
      next.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }));
      next.click();
      expect(go).toHaveBeenCalledOnce();
      await expect.poll(() => container.querySelector('[data-leaving]')).toBeNull();
    });

    it('pasaport tutan karakter yoksa kapak açılmaz, yeni ekran belirir', async () => {
      const { container, update } = await render(at('one', 'cover', passport ? null : source.cover));
      await update(at('two', 'cover'));
      expect(look(container)).toBe('fade');
      expect(container.querySelector('.ds-screen-transition__book')).toBeNull();
      expect(lasts(container)).toBe(150);
    });

    it.skipIf(!passport)('pasaport karakterin elindeki yerden kalkar, 660 ms\'de yeni ekran olur', async () => {
      const { container, update } = await render(at('one', 'cover'));
      const pose = settled(container.querySelector('.ds-character-stage__pose')!);
      await update(at('two', 'cover'));
      expect(lasts(container)).toBe(660);
      const { aspectRatio, x, y, width } = passport!;
      const drawn = Math.min(pose.width, pose.height * aspectRatio);
      const book = middle(container.querySelector('.ds-screen-transition__back')!);
      near(book.x, pose.x + (x - 0.5) * drawn);
      near(book.y, pose.y + ((y - 0.5) * drawn) / aspectRatio);
      // Eğik durduğu için kutusu kendi eninden biraz geniştir, karakterin boyunu aşmaz.
      expect(book.width).toBeGreaterThan(width * drawn);
      expect(book.width).toBeLessThan(width * drawn * 1.5);
      expect(getComputedStyle(container.querySelector(coming)!).opacity).toBe('0');
      motionsAt(container, 659.9);
      const [page, screenBox] = [box(container), container.querySelector(coming)!].map(middle);
      for (const side of ['x', 'y', 'width', 'height'] as const) near(screenBox![side], page![side]);
      expect(getComputedStyle(container.querySelector(coming)!).opacity).toBe('1');
    });

    it.skipIf(!emblemShape.own)('gece günün izinden büyür: tam onun üstünde başlar, iz söner, veda gece kaplayınca belirir', async () => {
      const { container, update } = await render(at('one', 'night'));
      const mark = container.querySelector('.ds-skill-progress__emblem')!;
      const own = settled(mark);
      await update(at('two', 'night'));
      expect(lasts(container)).toBe(426);
      const print = middle(container.querySelector('.ds-screen-transition__night')!);
      for (const side of ['x', 'y', 'width'] as const) near(print[side], own[side]);
      motionsAt(container, 100);
      expect(getComputedStyle(mark).opacity).toBe('0');
      motionsAt(container, 270);
      expect(getComputedStyle(container.querySelector(coming)!).opacity).toBe('0');
      motionsAt(container, 425.9);
      expect(Number(getComputedStyle(container.querySelector(coming)!).opacity)).toBeGreaterThan(0.99);
    });

    it.skipIf(!emblemShape.own)('gece her yeri örtünce giden ekran kalkar, iki ekranın karakteri aynı anda görünmez', async () => {
      const { container, update } = await render(at('one', 'night'));
      await update(at('two', 'night'));
      const seen = (time: number) => {
        motionsAt(container, time);
        return ['[data-leaving]', coming].map((part) => Number(getComputedStyle(container.querySelector(part)!).opacity));
      };
      expect(seen(270)).toEqual([1, 0]);
      expect(seen(277)[0]).toBe(0);
      expect(seen(420)[0]).toBe(0);
    });

    it.skipIf(!emblemShape.own)('gece damgalı günde damganın, izi olmayan ekranda basılan butonun ortasından büyür', async () => {
      const shown = await render(at('one', 'night', <Stamp city="london" />));
      const stamp = settled(shown.container.querySelector('.ds-stamp')!);
      await shown.update(at('two', 'night'));
      motionsAt(shown.container, 0);
      const onStamp = middle(shown.container.querySelector('.ds-screen-transition__night')!);
      near(onStamp.x, stamp.x);
      near(onStamp.y, stamp.y);
      near(onStamp.width, stamp.width / 2);
      await shown.unmount();

      const finish = (
        <button type="button" style={{ marginBlockStart: 300, blockSize: 60, inlineSize: 200 }}>
          Finish the day
        </button>
      );
      const { container, getByRole, update } = await render(at('one', 'night', finish));
      await getByRole('button', { name: 'Finish the day' }).click();
      const button = settled(container.querySelector('button')!);
      await update(at('two', 'night'));
      motionsAt(container, 0);
      const onButton = middle(container.querySelector('.ds-screen-transition__night')!);
      near(onButton.x, button.x);
      near(onButton.y, button.y);
    });

    it.skipIf(!emblemShape.own)('kaydırılıp ekranın dışında kalan iz de geceyi başlatır, gece dört köşeyi örter', async () => {
      const { container, update } = await render(at('one', 'night', <div style={{ position: 'absolute', insetBlockStart: -500 }}>{source.night}</div>));
      await update(at('two', 'night'));
      expect(look(container)).toBe('night');
      motionsAt(container, 276);
      const print = container.querySelector('.ds-screen-transition__night')!;
      const shape = print.querySelector<SVGGraphicsElement>('.ds-emblem__base path, .ds-emblem__segment > *')!;
      const { left, top, right, bottom } = box(container).getBoundingClientRect();
      for (const [x, y] of [[left, top], [right, top], [left, bottom], [right, bottom]] as const) {
        const local = new DOMPoint(x, y).matrixTransform(shape.getScreenCTM()!.inverse());
        expect((shape as SVGGeometryElement).isPointInFill(local), `${x} ${y}`).toBe(true);
      }
    });
  });
});
