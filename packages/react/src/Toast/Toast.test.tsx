import { createToastQueue, messageTones, resetWarnings, type ToastContent } from '@ds/core';
import { act } from 'react';
import { userEvent } from 'vitest/browser';
import { describe, expect, it, vi } from 'vitest';
import { expectNoAxeProblems, render } from '../../test/render.tsx';
import { AppProvider } from '../AppProvider/AppProvider.tsx';
import { Button } from '../Button/Button.tsx';
import { Toast, ToastProvider, useToast } from './Toast.tsx';

function Save({ content = { title: 'Report saved', tone: 'correct' } as ToastContent, duration }: { content?: ToastContent; duration?: number }) {
  const toast = useToast();
  return <Button onPress={() => toast.show(content, { duration })}>Save</Button>;
}

const settled = () => expect.poll(() => document.getAnimations().length, { timeout: 2500 }).toBe(0);

describe('Toast', () => {
  it('gösterilince üstte belirir, okuyucuya söylenir ve ses verir', async () => {
    const { getByRole, getByText, play } = await render(<ToastProvider><Save /></ToastProvider>);
    await userEvent.click(getByRole('button', { name: 'Save' }));
    await expect.element(getByRole('region', { name: 'Messages' })).toBeVisible();
    await expect.element(getByRole('status')).toHaveTextContent('Done: Report saved');
    expect(play).toHaveBeenCalledWith('notice');
    await settled();
    expect(getByText('Report saved', { exact: true }).element().closest('.ds-toast')!.getBoundingClientRect().top).toBeLessThan(40);
    await expectNoAxeProblems(document.body);
  });

  it('süresi dolunca gider; fare üstündeyken bekler', async () => {
    const { getByRole, getByText } = await render(<ToastProvider><Save duration={1500} /></ToastProvider>);
    await userEvent.click(getByRole('button', { name: 'Save' }));
    const text = getByText('Report saved', { exact: true });
    await settled();
    await userEvent.hover(text);
    await new Promise((done) => setTimeout(done, 1800));
    await expect.element(text).toBeVisible();
    await userEvent.hover(getByRole('button', { name: 'Save' }));
    await expect.element(text, { timeout: 3500 }).not.toBeInTheDocument();
  });

  it('kapatınca sıradaki gelir, odak geldiği yere döner', async () => {
    const { getByRole, getByText } = await render(<ToastProvider><Save duration={60_000} /></ToastProvider>);
    const save = getByRole('button', { name: 'Save' });
    await userEvent.click(save);
    await userEvent.click(save);
    const close = getByRole('button', { name: 'Close' });
    await expect.element(close).toBeVisible();
    expect(document.querySelectorAll('.ds-toast')).toHaveLength(1);
    (close.element() as HTMLElement).focus();
    await userEvent.keyboard('{Escape}');
    await expect.element(save).toHaveFocus();
    await expect.poll(() => document.querySelector('.ds-toasts[data-exiting]')).toBeNull();
    await expect.element(getByText('Report saved', { exact: true })).toBeVisible();
    await userEvent.click(getByRole('button', { name: 'Close' }));
    await expect.element(getByText('Report saved', { exact: true })).not.toBeInTheDocument();
  });

  it('içindeki iş çalışır ve haberi kapatır', async () => {
    const onPress = vi.fn();
    const { getByRole } = await render(<ToastProvider><Save content={{ title: 'Class 4B deleted', action: { label: 'Bring it back', onPress } }} /></ToastProvider>);
    await userEvent.click(getByRole('button', { name: 'Save' }));
    await userEvent.click(getByRole('button', { name: 'Bring it back' }));
    expect(onPress).toHaveBeenCalledOnce();
    await expect.element(getByRole('region', { name: 'Messages' })).not.toBeInTheDocument();
  });

  it('içinde iş olan haber kendiliğinden kapanmaz: odak ve fare gelip gidince de; uygulama süre verdiyse o geçerlidir', async () => {
    // Önceki denemeden kalan fare haberin yerindeyse süreyi durdurur: önce sayfanın altına alınır.
    const away = await render(<button style={{ position: 'fixed', bottom: 0 }}>away</button>);
    await userEvent.hover(away.getByRole('button', { name: 'away' }));
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout', 'Date', 'performance'] });
    try {
      const queue = createToastQueue<ToastContent>();
      const content = { title: 'Word taken out', action: { label: 'Bring it back', onPress: () => {} } };
      await render(<ToastProvider queue={queue}><button>page</button></ToastProvider>);
      await act(async () => void queue.show(content));
      const button = () => [...document.querySelectorAll<HTMLElement>('.ds-toast button')].find((one) => one.textContent === 'Bring it back')!;
      await act(async () => button().focus());
      await act(async () => button().blur());
      await act(async () => vi.advanceTimersByTime(60_000));
      expect(queue.get().current?.content.title).toBe('Word taken out');
      await act(async () => queue.dismiss());
      await act(async () => vi.advanceTimersByTime(1000));
      await act(async () => void queue.show(content, { duration: 3000 }));
      // Süre, haber ekrana çizilince işlemeye başlar.
      await expect.poll(button).toBeDefined();
      await act(async () => vi.advanceTimersByTime(3500));
      await expect.poll(() => queue.get().current).toBeNull();
    } finally {
      vi.useRealTimers();
    }
  });

  it('hata okunup kapatılana kadar durur; uygulama süre verdiyse o geçerlidir', async () => {
    const failed = { title: 'The report was not saved', tone: 'danger' } as const;
    const queue = createToastQueue<ToastContent>();
    const pause = vi.spyOn(queue, 'pause');
    const { getByText } = await render(<ToastProvider queue={queue}>page</ToastProvider>, { audience: 'adult' });
    await act(async () => void queue.show(failed));
    await expect.element(getByText(failed.title, { exact: true })).toBeVisible();
    expect(pause).toHaveBeenCalledWith('focus');
    await act(async () => queue.clear());
    await expect.element(getByText(failed.title, { exact: true })).not.toBeInTheDocument();
    pause.mockClear();
    await act(async () => void queue.show(failed, { duration: 60_000 }));
    await expect.element(getByText(failed.title, { exact: true })).toBeVisible();
    expect(pause).not.toHaveBeenCalled();
    await act(async () => queue.clear());
  });

  it('kitlesini çağıran ekrandan alır: çocuk ekranından gelen kırmızı haber uyarır, yetişkininki uyarmaz', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const failed = { title: 'The report was not saved', tone: 'danger' } as const;
    for (const [root, screen, warned] of [['adult', 'child', 1], ['child', 'adult', 0]] as const) {
      resetWarnings();
      warn.mockClear();
      const { getByRole, unmount } = await render(
        <ToastProvider>
          <AppProvider audience={screen}>
            <Save content={failed} />
          </AppProvider>
        </ToastProvider>,
        { audience: root },
      );
      await userEvent.click(getByRole('button', { name: 'Save' }));
      expect(getByRole('region', { name: 'Messages' }).element()).toHaveAttribute('data-audience', screen);
      expect(warn, `${root} uygulamada ${screen} ekranı`).toHaveBeenCalledTimes(warned);
      await unmount();
    }
    warn.mockRestore();
  });

  it('yukarı itilince gider', async () => {
    const queue = createToastQueue<ToastContent>();
    await render(<ToastProvider queue={queue}>Page</ToastProvider>);
    queue.show({ title: 'Report saved' }, { duration: null });
    const box = () => document.querySelector('.ds-toasts__hold')!;
    await expect.poll(box).not.toBeNull();
    await settled();
    const { left, top } = box().getBoundingClientRect();
    const fire = (type: string, y: number) => box().dispatchEvent(new PointerEvent(type, { bubbles: true, pointerId: 1, pointerType: 'touch', button: 0, clientX: left + 30, clientY: top + y }));
    // Uydurma işaretçi tutulamaz; tarayıcının tutma işi gerçek dokunuşta denenir.
    vi.spyOn(Element.prototype, 'setPointerCapture').mockImplementation(() => {});
    fire('pointerdown', 30);
    fire('pointermove', 20);
    fire('pointermove', -10);
    expect(box().getAttribute('style')).toContain('translateY(-40px)');
    fire('pointerup', -10);
    await expect.poll(() => queue.get().current).toBeNull();
  });

  it('sağlayıcı yoksa ne yapılacağını söyler', async () => {
    const quiet = vi.spyOn(console, 'error').mockImplementation(() => {});
    await expect(render(<Save />)).rejects.toThrow('ToastProvider');
    quiet.mockRestore();
  });

  it('kutu tek başına da çizilir', async () => {
    const { getByText, container } = await render(<Toast title="Report saved" tone="correct" description="It is in Class 4B." onClose={() => {}} />);
    await expect.element(getByText('It is in Class 4B.')).toBeVisible();
    await expectNoAxeProblems(container);
  });

  it('renkli biçimde zemin tonu söyler; önemli haber her biçimde renklidir', async () => {
    const { getByTestId, container } = await render(
      messageTones.flatMap((tone) => [<Toast key={tone} tone={tone} testID={tone} title="Report saved" />, <Toast key={`${tone}-tinted`} tone={tone} variant="tinted" testID={`${tone}-tinted`} title="Report saved" />]),
      { audience: 'adult' },
    );
    const fill = (id: string) => getComputedStyle(getByTestId(id).element()).backgroundColor;
    expect(new Set(messageTones.map((tone) => fill(`${tone}-tinted`))).size).toBe(messageTones.length);
    for (const tone of messageTones) expect(fill(tone) === fill(`${tone}-tinted`), tone).toBe(tone === 'danger');
    await expectNoAxeProblems(container);
  });

  it('istenirse kalan süreyi çizgiyle gösterir, süre durunca çizgi de durur', async () => {
    const { getByRole, getByText } = await render(<ToastProvider><Save content={{ title: 'Report saved', tone: 'correct', showTime: true }} duration={6000} /></ToastProvider>, { audience: 'adult' });
    await userEvent.click(getByRole('button', { name: 'Save' }));
    const text = getByText('Report saved', { exact: true });
    await expect.element(text).toBeVisible();
    const line = () => document.querySelector('.ds-time-line__fill');
    await expect.poll(line).not.toBeNull();
    await userEvent.hover(text);
    await expect.poll(() => line()?.hasAttribute('data-paused')).toBe(true);
    await userEvent.unhover(text);
    await expect.poll(() => line()?.hasAttribute('data-paused')).toBe(false);
  });
});
