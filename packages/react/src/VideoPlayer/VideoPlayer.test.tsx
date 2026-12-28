import { userEvent } from 'vitest/browser';
import { act } from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { expectNoAxeProblems, render } from '../../test/render.tsx';
import { VideoPlayer } from './VideoPlayer.tsx';

const vtt = 'data:text/vtt,WEBVTT';
const film = {
  title: 'A morning in Istanbul',
  source: 'film.mp4',
  captions: [
    { source: `${vtt}%0A1`, lang: 'en', label: 'English' },
    { source: `${vtt}%0A2`, lang: 'tr', label: 'Türkçe' },
  ],
} as const;

/** Gerçek video öğesi durur, yalnızca oynatma komutu sahtedir; olayları test verir. */
const setUp = async (props: Partial<Parameters<typeof VideoPlayer>[0]> = {}) => {
  const view = await render(<VideoPlayer {...film} {...props} />);
  const video = view.container.querySelector('video')!;
  const say = (...names: string[]) => act(() => names.forEach((name) => video.dispatchEvent(new Event(name))));
  const start = async () => {
    Object.defineProperty(video, 'duration', { configurable: true, value: 60 });
    await view.getByRole('button', { name: 'Play' }).click();
    await say('durationchange', 'playing');
  };
  const cue = (index: number, ...lines: string[]) =>
    act(() => {
      const track = video.textTracks[index]!;
      Object.defineProperty(track, 'activeCues', { configurable: true, value: lines.map((line) => new VTTCue(0, 1, line)) });
      track.dispatchEvent(new Event('cuechange'));
    });
  const controls = view.container.querySelector<HTMLElement>('.ds-video-player__controls')!;
  return { ...view, video, say, start, cue, controls };
};

let play: ReturnType<typeof vi.spyOn>;
let pause: ReturnType<typeof vi.spyOn>;
beforeEach(() => {
  play = vi.spyOn(HTMLMediaElement.prototype, 'play').mockResolvedValue();
  pause = vi.spyOn(HTMLMediaElement.prototype, 'pause').mockImplementation(() => {});
});
afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
});

describe('VideoPlayer', () => {
  it('başlığın sayfadaki sırası verilir, boyu değişmez', async () => {
    const { getByRole, update } = await render(<VideoPlayer title="How do ants carry food?" source="a.mp4" captions={[{ source: 'a.vtt', lang: 'en', label: 'English' }]} />);
    const size = () => getComputedStyle(getByRole('heading').element()).fontSize;
    await expect.element(getByRole('heading', { level: 3 })).toBeInTheDocument();
    const before = size();
    await update(<VideoPlayer title="How do ants carry food?" source="a.mp4" captions={[{ source: 'a.vtt', lang: 'en', label: 'English' }]} level={2} />);
    await expect.element(getByRole('heading', { level: 2 })).toBeInTheDocument();
    expect(size()).toBe(before);
  });

  it('kendiliğinden başlamaz ve önceden indirilmez; başlamadan önce tek buton vardır', async () => {
    const { video, getByRole } = await setUp();
    expect(play).not.toHaveBeenCalled();
    expect(video.autoplay).toBe(false);
    expect(video.preload).toBe('none');
    expect(getByRole('button').all()).toHaveLength(1);
    await expect.element(getByRole('heading', { name: film.title })).toBeVisible();
  });

  it('oynatır, durdurur, bitince baştan oynatır', async () => {
    const onEnd = vi.fn();
    const { getByRole, start, say } = await setUp({ onEnd });
    await start();
    expect(play).toHaveBeenCalledTimes(1);
    await getByRole('button', { name: 'Pause' }).click();
    expect(pause).toHaveBeenCalledTimes(1);
    await getByRole('button', { name: 'Play' }).click();
    await say('playing', 'ended');
    expect(onEnd).toHaveBeenCalledTimes(1);
    await getByRole('button', { name: 'Watch again' }).click();
    expect(play).toHaveBeenCalledTimes(3);
  });

  it('altyazı açık gelir ve başlığın yerine geçer; buton dilleri ve kapalıyı sırayla seçer', async () => {
    const { container, getByRole, getByText, start, cue, video } = await setUp();
    await start();
    await cue(0, 'This is <i>Istanbul</i>.');
    await expect.element(getByText('This is Istanbul.')).toBeVisible();
    expect(container.querySelector('.ds-heading')!.classList.contains('ds-hidden')).toBe(true);
    await getByRole('button', { name: 'Captions: English' }).click();
    await cue(1, 'Burası İstanbul.');
    await expect.element(getByText('Burası İstanbul.')).toHaveAttribute('lang', 'tr');
    expect([...video.textTracks].map(({ mode }) => mode)).toEqual(['disabled', 'hidden']);
    await getByRole('button', { name: 'Captions: Türkçe' }).click();
    await expect.element(getByRole('button', { name: 'Captions: Off' })).toBeVisible();
    expect([...video.textTracks].map(({ mode }) => mode)).toEqual(['disabled', 'disabled']);
    expect(container.querySelector('.ds-heading')!.classList.contains('ds-hidden')).toBe(false);
  });

  it('oynarken kontroller çekilir; dokununca döner, durunca kalır', async () => {
    const { controls, container, getByRole, start } = await setUp();
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] });
    await start();
    expect(controls.dataset.hidden).toBeUndefined();
    await act(() => vi.advanceTimersByTime(3000));
    expect(controls.dataset.hidden).toBe('true');
    await act(() => container.querySelector('.ds-video-player')!.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })));
    expect(controls.dataset.hidden).toBeUndefined();
    await getByRole('button', { name: 'Pause' }).click();
    await act(() => vi.advanceTimersByTime(9000));
    expect(controls.dataset.hidden).toBeUndefined();
  });

  it('çekilmiş kontroller klavye odağı gelince görünür', async () => {
    const { controls, start } = await setUp();
    await start();
    (document.activeElement as HTMLElement).blur();
    controls.style.transition = 'none';
    controls.dataset.hidden = 'true';
    expect(getComputedStyle(controls).opacity).toBe('0');
    await userEvent.keyboard('{Tab}');
    expect(controls.contains(document.activeElement)).toBe(true);
    expect(getComputedStyle(controls).opacity).toBe('1');
  });

  it('ses kapanıp açılır, on saniye atlanır', async () => {
    const { getByRole, video, start, say } = await setUp();
    await start();
    await getByRole('button', { name: 'Turn the sound off' }).click();
    expect(video.muted).toBe(true);
    await getByRole('button', { name: 'Turn the sound on' }).click();
    expect(video.muted).toBe(false);
    let at = 20;
    Object.defineProperty(video, 'currentTime', { configurable: true, get: () => at, set: (next: number) => (at = next) });
    await say('timeupdate');
    await getByRole('button', { name: 'Forward 10 seconds' }).click();
    expect(at).toBe(30);
    await expect.element(getByRole('slider', { name: 'Position' })).toHaveAttribute('aria-valuetext', '0:30 of 1:00');
  });

  it('tam ekranda çerçevenin kendisi büyür', async () => {
    const ask = vi.spyOn(HTMLElement.prototype, 'requestFullscreen').mockResolvedValue();
    vi.spyOn(document, 'fullscreenEnabled', 'get').mockReturnValue(true);
    const { container, getByRole, start } = await setUp();
    await start();
    await getByRole('button', { name: 'Full screen' }).click();
    expect(ask.mock.contexts[0]).toBe(container.querySelector('.ds-video-player'));
  });

  it('video gelmezse söyler ve yeniden denenir', async () => {
    const { container, getByRole, say } = await setUp();
    await getByRole('button', { name: 'Play' }).click();
    await say('error');
    expect(container.querySelector('.ds-video-player__words p')!.textContent).toBe('No video right now. Try again.');
    await getByRole('button', { name: 'Play' }).click();
    expect(play).toHaveBeenCalledTimes(2);
  });

  it('erişilebilirlik sorunu yok', async () => {
    const { container, start, cue } = await setUp({ size: 'full' });
    await expectNoAxeProblems(container);
    await start();
    await cue(0, 'This is Istanbul.');
    await expectNoAxeProblems(container);
  });

  it('kartın koyusu görüntünün köşesinden görünmez', async () => {
    const { container, start } = await setUp({ poster: 'data:image/gif;base64,R0lGODlhAQABAAAAACw=' });
    const styleOf = (selector: string) => getComputedStyle(container.querySelector(selector)!);
    const corner = (selector: string) => Number.parseFloat(styleOf(selector).borderTopLeftRadius);
    // Köşesiz markada ikisi de düzdür.
    const isUnder = () => corner('.ds-surface') > corner('.ds-video-player__picture') || corner('.ds-video-player__picture') === 0;
    expect(isUnder()).toBe(true);
    expect(styleOf('.ds-video-player__picture').backgroundColor).toBe('rgba(0, 0, 0, 0)');
    await start();
    expect(isUnder()).toBe(true);
  });

  it('uzun kelime dar yerde ortadan bölünmez, yazı küçülür', async () => {
    const { container } = await render(
      <div style={{ containerType: 'inline-size', width: 200 }}>
        <VideoPlayer title="Öğretmenlerinizin notları" source="yok.mp4" captions={[]} />
      </div>,
    );
    await document.fonts.ready;
    const words = container.querySelector('.ds-heading .ds-whole')!.firstChild!;
    const range = document.createRange();
    range.selectNodeContents(words);
    range.setEnd(words, 'Öğretmenlerinizin'.length);
    expect(range.getClientRects()).toHaveLength(1);
    expect(Number.parseFloat(getComputedStyle(words.parentElement!).fontSize)).toBeGreaterThanOrEqual(15);
  });
});
