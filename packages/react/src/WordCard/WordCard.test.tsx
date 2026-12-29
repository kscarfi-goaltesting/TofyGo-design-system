import { wordNames } from '@ds/art';
import { timing, type AudioAdapter, type AudioAdapterEvent, type CreateAudio } from '@ds/core';
import { getTokens } from '@ds/tokens/native';
import { userEvent } from 'vitest/browser';
import { describe, expect, it, vi } from 'vitest';
import { rgbOf } from '../../test/color.ts';
import { expectNoAxeProblems, render } from '../../test/render.tsx';
import { Grid } from '../Grid/Grid.tsx';
import { WordCard } from './WordCard.tsx';

/** Sesi test yönetir. */
const fakeAudio = () => {
  const play = vi.fn();
  let emit: (event: AudioAdapterEvent) => void = () => {};
  const createAudio: CreateAudio = (_source, send) => {
    emit = send;
    return { play, pause: vi.fn(), seek: vi.fn(), setRate: vi.fn(), dispose: vi.fn() };
  };
  return { createAudio, play, emit: (event: AudioAdapterEvent) => emit(event) };
};

describe('WordCard', () => {
  it('basılmayan kart buton değildir, adı kelimedir', async () => {
    const { container, getByRole } = await render(<WordCard text="umbrella" word="umbrella" />);
    await expect.element(getByRole('article', { name: 'umbrella' })).toBeVisible();
    expect(container.querySelector('button')).toBeNull();
    await expectNoAxeProblems(container);
  });

  it('içeriği kadar yer tutan sırada sıfıra büzülmez, dar yerde yine daralır', async () => {
    const own = await render(<div style={{ display: 'inline-flex' }}><WordCard text="umbrella" word="umbrella" /></div>);
    expect(own.container.querySelector('.ds-word-card')!.getBoundingClientRect().width).toBeGreaterThanOrEqual(128);
    const narrow = await render(<div style={{ display: 'flex', inlineSize: 100 }}><WordCard text="map" word="map" /></div>);
    expect(narrow.container.querySelector('.ds-word-card')!.getBoundingClientRect().width).toBeLessThanOrEqual(100);
  });

  it.skipIf(!wordNames.length)('uzun ve geniş çizim aynı yuvarlak lekenin içindedir', async () => {
    for (const size of ['md', 'lg'] as const) {
      for (const word of ['ice-cream', 'bread', 'key'] as const) {
        const { container, unmount } = await render(<WordCard text={word} word={word} size={size} />);
        await expect.poll(() => container.querySelector('.ds-word-face__art svg')).not.toBeNull();
        const { width, height } = container.querySelector('.ds-word-face__art')!.getBoundingClientRect();
        expect(Math.abs(width - height), `${word}, ${size}`).toBeLessThan(0.5);
        const art = container.querySelector('.ds-word-face__art svg')!.getBoundingClientRect();
        expect(art.height, `${word}, ${size}`).toBeLessThanOrEqual(height + 0.5);
        await unmount();
      }
    }
  });

  it('kartın her yerine basılır, klavye aynı işi yapar', async () => {
    const onPress = vi.fn();
    const { container, getByRole, play } = await render(<WordCard text="key" word="key" onPress={onPress} />);
    const card = container.querySelector('.ds-word-card')!.getBoundingClientRect();
    const button = getByRole('button', { name: 'key' });
    expect(button.element().getBoundingClientRect().height).toBeCloseTo(card.height, 0);
    await userEvent.click(button);
    await userEvent.keyboard('{Enter}');
    expect(onPress).toHaveBeenCalledTimes(2);
    expect(play).toHaveBeenCalledWith('select');
  });

  it('renksiz kartta çizim lekenin üstündedir, sonuçlanan kartta leke yoktur', async () => {
    const { container, update } = await render(<WordCard text="key" word="key" />);
    const ground = () => getComputedStyle(container.querySelector('.ds-word-face__art')!).backgroundColor;
    expect(ground()).toBe(rgbOf(getTokens().surface.picture));
    await update(<WordCard text="key" word="key" status="correct" />);
    expect(ground()).toBe('rgba(0, 0, 0, 0)');
  });

  it('dar kartta çizim iki yandan birden küçülür, leke yuvarlak kalır', async () => {
    const { container } = await render(
      <div style={{ inlineSize: 120 }}>
        <WordCard text="key" word="key" size="lg" />
      </div>,
    );
    const { width, height } = container.querySelector('.ds-word-face__art')!.getBoundingClientRect();
    expect(width).toBeLessThan(120);
    expect(height).toBeCloseTo(width, 0);
  });

  it('büyük yazıda tek sütuna inen ızgaranın gözünü doldurur', async () => {
    document.documentElement.style.fontSize = '200%';
    const { container } = await render(
      <div style={{ inlineSize: 342 }}>
        <Grid itemWidth="xs">
          <WordCard text="key" word="key" />
          <WordCard text="bread" word="bread" />
        </Grid>
      </div>,
    );
    const widths = [...container.querySelectorAll('.ds-word-card')].map((card) => card.getBoundingClientRect().width);
    document.documentElement.style.fontSize = '';
    expect(widths).toEqual([342, 342]);
  });

  it('kelimesi alt satıra inen kartın yanında çizimler de Dinle butonları da hizalı kalır', async () => {
    const { container } = await render(
      <div style={{ inlineSize: 342 }}>
        <Grid itemWidth="xs">
          <WordCard text="tea" word="tea" audio="tea.mp3" />
          <WordCard text="a big yellow umbrella" word="umbrella" audio="umbrella.mp3" />
        </Grid>
      </div>,
    );
    for (const part of ['.ds-word-face__art', '.ds-word-card__audio']) {
      const [short, long] = [...container.querySelectorAll(part)].map((element) => element.getBoundingClientRect().top);
      expect(short, part).toBe(long);
    }
  });

  it('çizimsiz kelime uzayan kartın ortasında durur', async () => {
    const { container } = await render(
      <div style={{ display: 'grid', blockSize: 300, inlineSize: 160 }}>
        <WordCard text="tea" />
      </div>,
    );
    const [card, face] = ['.ds-word-card', '.ds-word-face'].map((part) => container.querySelector(part)!.getBoundingClientRect());
    expect(face!.top + face!.height / 2).toBeCloseTo(card!.top + card!.height / 2, 0);
  });

  it('durum yazıyla da görünür ve kartın adında okunur', async () => {
    const { container, getByRole, update } = await render(<WordCard text="key" word="key" status="selected" onPress={() => {}} />);
    await expect.element(getByRole('button', { name: 'key Picked', exact: true })).toBeVisible();
    await update(<WordCard text="key" word="key" status="not-yet" onPress={() => {}} />);
    expect(container.querySelector('.ds-face-badge')!.textContent).toBe('Not yet');
    await update(<WordCard text="key" word="key" status="correct" onPress={() => {}} />);
    expect(container.querySelector('.ds-face-badge')!.textContent).toBe('Yes');
    await vi.waitFor(() => expectNoAxeProblems(container));
  });

  it('dinlemek kartı seçmez; ses sürerken çizim kalkar, bitince iner', async () => {
    const onPress = vi.fn();
    const audio = fakeAudio();
    const { container, getByRole } = await render(<WordCard text="cat" word="hat" audio="hat.mp3" onPress={onPress} />, { createAudio: audio.createAudio });
    const face = container.querySelector('.ds-word-face')!;
    await userEvent.click(getByRole('button', { name: 'Listen: cat' }));
    expect(audio.play).toHaveBeenCalledOnce();
    audio.emit({ type: 'playing' });
    await vi.waitFor(() => expect(face.hasAttribute('data-speaking')).toBe(true));
    audio.emit({ type: 'ended' });
    await vi.waitFor(() => expect(face.hasAttribute('data-speaking')).toBe(false));
    expect(onPress).not.toHaveBeenCalled();
    expect(container.querySelector('button button')).toBeNull();
  });

  it("Dinle'ye basınca kart basılı görünmez: yalnızca buton iner", async () => {
    const { container, getByRole } = await render(<WordCard text="cat" word="hat" audio="hat.mp3" onPress={() => {}} />, { createAudio: fakeAudio().createAudio });
    const card = container.querySelector('.ds-word-card')!;
    /** Parmak basılıyken kartın hâli. */
    const held = async (name: string) => {
      const button = getByRole('button', { name, exact: true });
      const look = async () => {
        await vi.waitFor(() => expect(getComputedStyle(button.element().closest('.ds-press')!, '::before').opacity).toBe('1'), { timeout: 5000 });
        return [getComputedStyle(card).transform, getComputedStyle(card, '::before').opacity];
      };
      return (await Promise.all([look(), userEvent.click(button, { delay: 1000 })]))[0];
    };
    expect(await held('Listen: cat')).toEqual(['none', '0']);
    expect((await held('cat'))[1]).toBe('1');
  });

  it('ses gelmezse ne yapılacağını söyler', async () => {
    const audio = fakeAudio();
    const { getByRole, getByText } = await render(<WordCard text="hat" word="hat" audio="hat.mp3" />, { createAudio: audio.createAudio });
    await userEvent.click(getByRole('button', { name: 'Listen: hat' }));
    audio.emit({ type: 'error' });
    await expect.element(getByText('No sound right now. Try again.')).toBeVisible();
  });

  it('uzun kelime kartı taşırmaz', async () => {
    const { container } = await render(
      <div style={{ width: 128 }}>
        <WordCard text="extraordinarily" />
      </div>,
    );
    const card = container.querySelector('.ds-word-card')!;
    expect(card.scrollWidth).toBeLessThanOrEqual(128);
  });

  it('basılan kartta kelimeyi yalnızca buton söyler, kelime İngilizce okunur', async () => {
    const { container, getByRole, update } = await render(<WordCard text="key" word="key" onPress={() => {}} />, { locale: 'tr' });
    await expect.element(getByRole('button', { name: 'key', exact: true })).toBeVisible();
    expect(getByRole('button').element().querySelector('[lang=en]')!.textContent).toBe('key');
    // Kartın içindeki her yazı ya butonun adıdır ya da okuyucuya kapalıdır.
    const heard = () => [...container.querySelectorAll('.ds-word-card *')].filter((node) => node.childNodes.length > 0 && node.firstChild!.nodeType === Node.TEXT_NODE && !node.closest('[aria-hidden], button'));
    expect(heard()).toEqual([]);
    await update(<WordCard text="key" word="key" status="correct" onPress={() => {}} />);
    await expect.element(getByRole('button', { name: 'key Evet', exact: true })).toBeVisible();
    expect(heard()).toEqual([]);
    await update(<WordCard text="key" word="key" />);
    expect(heard().map((node) => node.textContent)).toEqual(['key']);
  });

  it('çalıcı bir sınıf örneği olabilir; kaynak değişince ya da ses durunca kart yerine iner', async () => {
    const calls: string[] = [];
    let send: (event: AudioAdapterEvent) => void = () => {};
    class Player implements AudioAdapter {
      play() {
        calls.push('play');
      }
      pause() {
        calls.push('pause');
      }
      seek(position: number) {
        calls.push(`seek ${position}`);
      }
      setRate(rate: number) {
        calls.push(`rate ${rate}`);
      }
      dispose() {
        calls.push('dispose');
      }
    }
    const createAudio: CreateAudio = (_source, emit) => {
      send = emit;
      return new Player();
    };
    const { container, getByRole, update } = await render(<WordCard text="key" word="key" audio="cat.mp3" />, { createAudio });
    await userEvent.click(getByRole('button'));
    expect(calls).toContain('play');
    const card = container.querySelector('.ds-word-card')!;
    const lifted = () => container.querySelectorAll('[data-speaking]').length;
    send({ type: 'ready', duration: 1 });
    send({ type: 'playing' });
    await expect.poll(lifted).toBeGreaterThan(0);
    await update(<WordCard text="key" word="key" audio="other.mp3" />);
    await expect.poll(lifted).toBe(0);
    expect(calls).toContain('dispose');
    expect(card.isConnected).toBe(true);
  });
});

describe('parçalarına ayrılan kelime', () => {
  const parts = ['um', 'brel', 'la'];
  /** 390 piksellik telefondaki kart. */
  const Card = ({ text = 'umbrella', inline = 342, ...props }: { text?: string; inline?: number; parts?: readonly string[]; spokenPart?: number | null }) => (
    <div style={{ inlineSize: inline }}>
      <WordCard text={text} word="umbrella" size="lg" {...props} />
    </div>
  );
  const rect = (container: Element, part: string) => container.querySelector(part)!.getBoundingClientRect();
  const all = (container: Element) => [...container.querySelectorAll<HTMLElement>('.ds-word-face__part')];
  /** Harflerin kendisinin iki ucu: kutunun payı sayılmaz. */
  const ends = (...elements: Element[]) => {
    const range = document.createRange();
    const boxes = elements.map((element) => (range.selectNodeContents(element.firstChild!), range.getBoundingClientRect()));
    return [Math.min(...boxes.map((box) => box.left)), Math.max(...boxes.map((box) => box.right))] as const;
  };

  it('kelime yerinde ayrılır: kartın ve çizimin yeri değişmez, okuyucu kelimeyi bütün okur', async () => {
    const { container, getByRole, update } = await render(<Card />);
    const places = () => ['.ds-word-card', '.ds-word-face__art', '.ds-word-face__text'].map((part) => rect(container, part).toJSON());
    const before = places();
    await update(<Card parts={parts} />);
    expect(places()).toEqual(before);
    expect(all(container).map((part) => part.textContent)).toEqual(parts);
    await expect.element(getByRole('article', { name: 'umbrella', exact: true })).toBeVisible();
    expect(container.querySelector('.ds-word-face__parts')!.getAttribute('aria-hidden')).toBe('true');
    await expectNoAxeProblems(container);
    await update(<Card />);
    await expect.poll(() => all(container)).toEqual([]);
    expect(container.querySelector('.ds-word-face__text')!.textContent).toBe('umbrella');
    expect(places()).toEqual(before);
  });

  it('parçalar bütün kelimenin harflerinin üstünden başlar: yazı bir karede zıplamaz', async () => {
    for (const [text, split] of [['umbrella', parts], ['watermelon', ['wa', 'ter', 'mel', 'on']]] as const) {
      const { container, unmount, update } = await render(<Card text={text} />);
      const whole = ends(container.querySelector('.ds-word-face__text')!);
      await update(<Card text={text} parts={split} />);
      for (const motion of container.querySelector('.ds-word-face__parts')!.getAnimations({ subtree: true })) {
        motion.pause();
        motion.currentTime = 0;
      }
      ends(...all(container)).forEach((edge, index) => expect(Math.abs(edge - whole[index]!), text).toBeLessThan(1.5));
      await unmount();
    }
  });

  it('parçalar karta sığar: hece arttıkça harf küçülür, karttan taşmaz', async () => {
    const sizes: number[] = [];
    for (const [text, split] of [['umbrella', parts], ['watermelon', ['wa', 'ter', 'mel', 'on']], ['hippopotamus', ['hip', 'po', 'pot', 'a', 'mus']]] as const) {
      const { container, unmount } = await render(<Card text={text} parts={split} />);
      await vi.waitFor(() => expect(container.getAnimations({ subtree: true }).filter((one) => one instanceof CSSAnimation && one.playState === 'running')).toEqual([]));
      // WebKit hareketi bitti saydığı anda kutu bazen son kareden önceki yerindedir: ölçüm bir kare sonra yapılır.
      await new Promise((done) => requestAnimationFrame(done));
      const card = rect(container, '.ds-word-card');
      const boxes = all(container).map((part) => part.getBoundingClientRect());
      expect(boxes[0]!.left, text).toBeGreaterThanOrEqual(card.left + 24);
      expect(boxes.at(-1)!.right, text).toBeLessThanOrEqual(card.right - 24);
      boxes.slice(1).forEach((box, index) => expect(box.left - boxes[index]!.right, text).toBeCloseTo(4, 0));
      sizes.push(parseFloat(getComputedStyle(all(container)[0]!).fontSize));
      await unmount();
    }
    expect(sizes[0]).toBe(36);
    expect(sizes[1]).toBeLessThan(36);
    expect(sizes[2]).toBeLessThanOrEqual(sizes[1]!);
    expect(sizes[2]).toBeGreaterThan(26);
  });

  it('duyulan parça vurgu rengindedir; koyu temada da üstündeki yazı koyudur', async () => {
    const { container, update } = await render(<Card parts={parts} spokenPart={1} />, { theme: 'dark' });
    const lit = () => all(container).map((part) => getComputedStyle(part, '::after').opacity);
    await expect.poll(lit).toEqual(['0', '1', '0']);
    const tokens = getTokens();
    expect(getComputedStyle(all(container)[1]!, '::after').backgroundColor).toBe(rgbOf(tokens.tone.accent.surface));
    expect(getComputedStyle(all(container)[1]!).color).toBe(rgbOf(tokens.text.default));
    expect(getComputedStyle(all(container)[0]!).color).not.toBe(rgbOf(tokens.text.default));
    await update(<Card parts={parts} spokenPart={null} />);
    await expect.poll(lit).toEqual(['0', '0', '0']);
  });

  it('sağdan sola sayfada da soldan başlar', async () => {
    const { container } = await render(
      <div dir="rtl">
        <Card parts={parts} />
      </div>,
    );
    const lefts = all(container).map((part) => part.getBoundingClientRect().left);
    expect(lefts).toEqual([...lefts].sort((one, other) => one - other));
  });

  it('azaltılmış harekette yol almaz, zemini belirir; tek parça ayrılmış sayılmaz', async () => {
    const { container, update } = await render(<Card />, { motion: 'reduce' });
    await update(<Card parts={parts} />);
    const row = container.querySelector('.ds-word-face__parts')!;
    const moving = row.getAnimations({ subtree: true }).filter((one): one is CSSAnimation => one instanceof CSSAnimation && Number(one.effect!.getComputedTiming().activeDuration) > 0);
    expect(new Set(moving.map((one) => one.animationName))).toEqual(new Set(['ds-fade']));
    expect(Math.max(...moving.map((one) => Number(one.effect!.getComputedTiming().duration)))).toBe(timing.reduced);
    await update(<Card parts={['umbrella']} />);
    await expect.poll(() => all(container)).toEqual([]);
  });
});
