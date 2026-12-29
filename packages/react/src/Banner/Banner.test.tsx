import { useState, type ReactNode } from 'react';
import { messageTones } from '@ds/core';
import { describe, expect, it, vi } from 'vitest';
import { userEvent } from 'vitest/browser';
import { expectNoAxeProblems, render, touchSize } from '../../test/render.tsx';
import { Button } from '../Button/Button.tsx';
import { Banner } from './Banner.tsx';

/** Haberi uygulama kaldırır: `onClose` gelince şerit artık çizilmez. */
function Page({ onClose, children }: { onClose?: () => void; children?: ReactNode }) {
  const [shown, setShown] = useState(true);
  return (
    <>
      {children}
      {shown && (
        <Banner
          title="No internet right now"
          description="Lessons on this phone still work."
          onClose={() => {
            setShown(false);
            onClose?.();
          }}
        />
      )}
      <p>Choose a city</p>
    </>
  );
}

describe('Banner', () => {
  it('adını başlığından alan bir bölgedir ve gelince duyurulur', async () => {
    const { getByRole } = await render(<Banner title="No internet right now" description="Lessons on this phone still work." />);
    await expect.element(getByRole('region', { name: 'Note: No internet right now' })).toBeVisible();
    await expect.element(getByRole('status')).toHaveTextContent('Note: No internet right now. Lessons on this phone still work.');
  });

  it('kapatma işlevi yoksa kapatma butonu da yok', async () => {
    const { container } = await render(<Banner title="No internet right now" />);
    expect(container.querySelector('button')).toBeNull();
  });

  it('kapanınca yerini hemen bırakır, uygulamaya hareket bitince bir kez haber verir', async () => {
    const onClose = vi.fn();
    const { getByRole, getByText, play } = await render(<Page onClose={onClose} />);
    const page = getByText('Choose a city');
    const before = page.element().getBoundingClientRect().top;
    await getByRole('button', { name: 'Close' }).click();
    expect(page.element().getBoundingClientRect().top).toBeLessThan(before);
    await expect.element(getByRole('region')).not.toBeInTheDocument();
    await expect.poll(() => onClose.mock.calls.length).toBe(1);
    expect(play).toHaveBeenCalledWith('tap');
  });

  it('kapanırken ekrana dokunulursa hareket beklenmez', async () => {
    const onClose = vi.fn();
    const { getByRole } = await render(<Page onClose={onClose} />);
    (getByRole('button', { name: 'Close' }).element() as HTMLElement).click();
    await expect.poll(() => document.querySelector('.ds-banner')?.getAttribute('data-phase')).toBe('closing');
    expect(onClose).not.toHaveBeenCalled();
    window.dispatchEvent(new PointerEvent('pointerdown'));
    await vi.waitFor(() => expect(onClose).toHaveBeenCalledOnce(), { timeout: 100, interval: 5 });
  });

  it('hareket azaltılmışsa da kapanır', async () => {
    const onClose = vi.fn();
    const { getByRole } = await render(<Page onClose={onClose} />, { motion: 'reduce' });
    await getByRole('button', { name: 'Close' }).click();
    await expect.poll(() => onClose.mock.calls.length).toBe(1);
  });

  it('klavyeyle kapatılınca odak geldiği yere döner', async () => {
    const { getByRole } = await render(
      <Page>
        <Button variant="quiet">Menu</Button>
      </Page>,
    );
    await userEvent.tab();
    await userEvent.tab();
    await expect.element(getByRole('button', { name: 'Close' })).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    await expect.element(getByRole('button', { name: 'Menu' })).toHaveFocus();
  });

  it('kapatma butonunun dokunma alanı en az 48 px', async () => {
    const { getByRole } = await render(<Page />);
    const touch = touchSize(getByRole('button', { name: 'Close' }).element());
    expect(Math.min(touch.width, touch.height)).toBeGreaterThanOrEqual(48);
  });

  it('dar yerde girinti daralır, butonun kelimesi bölünmez', async () => {
    const { container, update } = await render(null);
    const split: string[] = [];
    for (let width = 180; width <= 620; width += 20) {
      await update(
        <div style={{ width }}>
          <Banner
            tone="not-yet"
            title="A new version is ready"
            description="It takes about one minute."
            onClose={() => {}}
            action={
              <Button variant="quiet" size="sm">
                Try again
              </Button>
            }
          />
        </div>,
      );
      const button = container.querySelector('.ds-notice__action button')!;
      const notice = container.querySelector('.ds-notice')!.getBoundingClientRect();
      if (button.getBoundingClientRect().right > notice.right + 0.5) split.push(`${width}: buton taşıyor`);
      const walker = document.createTreeWalker(button, NodeFilter.SHOW_TEXT);
      for (let node = walker.nextNode(); node; node = walker.nextNode())
        for (const { index, 0: word } of node.textContent!.matchAll(/\S+/g)) {
          const range = document.createRange();
          range.setStart(node, index);
          range.setEnd(node, index + word.length);
          if (new Set([...range.getClientRects()].map(({ top }) => Math.round(top))).size > 1) split.push(`${width}: ${word}`);
        }
    }
    expect(split).toEqual([]);
  });

  it('erişilebilirlik sorunu yok', async () => {
    const { container } = await render(
      messageTones.map((tone) => <Banner key={tone} tone={tone} title={`${tone} message`} description="Open the class page." action={<Button variant="quiet">Open</Button>} onClose={() => {}} />),
    );
    await expectNoAxeProblems(container);
  });

  it('renkli biçimde zemin tonu söyler; önemli haber her biçimde renklidir', async () => {
    const { getByTestId, container } = await render(
      messageTones.flatMap((tone) => [<Banner key={tone} tone={tone} testID={tone} title={`Report ${tone}`} />, <Banner key={`${tone}-tinted`} tone={tone} variant="tinted" testID={`${tone}-tinted`} title={`Report ${tone}, tinted`} />]),
      { audience: 'adult' },
    );
    const fill = (id: string) => getComputedStyle(getByTestId(id).element().querySelector('.ds-banner__panel')!).backgroundColor;
    expect(new Set(messageTones.map((tone) => fill(`${tone}-tinted`))).size).toBe(messageTones.length);
    for (const tone of messageTones) expect(fill(tone) === fill(`${tone}-tinted`), tone).toBe(tone === 'danger');
    await expectNoAxeProblems(container);
  });

  it('süresi dolunca kapanır; fare üstündeyken bekler', async () => {
    const onClose = vi.fn();
    const { getByTestId } = await render(<Banner title="Saved" closeAfter={1200} onClose={onClose} testID="banner" />, { audience: 'adult' });
    await userEvent.hover(getByTestId('banner'));
    await expect.poll(() => getByTestId('banner').element().querySelector('.ds-time-line__fill')?.hasAttribute('data-paused')).toBe(true);
    await new Promise((done) => setTimeout(done, 1500));
    expect(onClose).not.toHaveBeenCalled();
    await userEvent.unhover(getByTestId('banner'));
    await expect.poll(() => onClose.mock.calls.length, { timeout: 4000 }).toBe(1);
  });

  it('süre çizgisi yalnız yetişkin ekranında çizilir; çocukta haber yine kendiliğinden gider', async () => {
    const onClose = vi.fn();
    for (const audience of ['child', 'adult'] as const) {
      const { container, unmount } = await render(<Banner title="Saved" closeAfter={9000} testID="banner" />, { audience });
      expect(container.querySelector('.ds-time-line') !== null, audience).toBe(audience === 'adult');
      await unmount();
    }
    await render(<Banner title="Saved" closeAfter={300} onClose={onClose} />);
    await expect.poll(() => onClose.mock.calls.length, { timeout: 3000 }).toBe(1);
  });

  it('süre 0 verilince çizgi de sayı da çizilmez', async () => {
    const { getByTestId } = await render(<Banner title="Saved" closeAfter={0} testID="banner" />, { audience: 'adult' });
    expect(getByTestId('banner').element().textContent).not.toContain('0');
  });
});
