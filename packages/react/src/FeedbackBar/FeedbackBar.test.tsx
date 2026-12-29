import { useState } from 'react';
import { hasCharacter } from '@ds/brand';
import { useAnswerFlow, type FeedbackBarProps } from '@ds/core';
import { characterMotions } from '@ds/motion';
import { describe, expect, it, vi } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { configure } from 'vitest-browser-react/pure';
import { expectNoAxeProblems, render } from '../../test/render.tsx';
import { AnswerGroup } from '../AnswerGroup/AnswerGroup.tsx';
import { SafeAreaScreen } from '../SafeAreaScreen/SafeAreaScreen.tsx';
import { FeedbackBar } from './FeedbackBar.tsx';

const noop = () => {};

/** Basılı tutulan Enter'ın tarayıcıdan gelen tekrarlarından kaçı bu öğeye düştü? */
const heldOn = (target: () => Element | null) => {
  let count = 0;
  const look = (event: KeyboardEvent) => {
    if (event.repeat && event.isTrusted && event.target === target()) count += 1;
  };
  window.addEventListener('keydown', look, true);
  return () => {
    window.removeEventListener('keydown', look, true);
    return count;
  };
};

const options = [
  { value: 'cat', label: 'a cat' },
  { value: 'dog', label: 'a dog' },
];
const onAction = vi.fn();
function Question() {
  const flow = useAnswerFlow({ answer: 'cat' });
  return (
    <>
      <AnswerGroup label="Which one is a cat?" options={options} flow={flow} />
      <FeedbackBar
        kind={flow.feedback}
        playKey={flow.attempts}
        onAction={() => {
          onAction();
          flow.proceed();
        }}
      />
    </>
  );
}

describe('FeedbackBar', () => {
  it('yerini tutan çubuk gelince içerik kaymaz, boş dururken dokunmayı engellemez', async () => {
    // Dar telefonda buton alt satırdadır, yatayda çubuk incedir: yeri hepsinde aynı tutulur.
    for (const [width, height] of [[820, 1180], [390, 844], [360, 800], [844, 390]] as const) {
      await page.viewport(width, height);
      for (const kind of ['correct', 'not-yet'] as const) {
        const bar = (now: typeof kind | null) => <FeedbackBar kind={now} onAction={noop} keepSpace testID="bar" />;
        const { getByTestId, update, unmount } = await render(bar(null));
        const box = getByTestId('bar').element();
        const empty = box.getBoundingClientRect().height;
        expect(getComputedStyle(box).pointerEvents).toBe('none');
        // Sözün yazı tipi çubuk açılmadan iner: yedek yazıyla bir an üç satıra inip ekranı kaydırmaz.
        const { content, fontFamily } = getComputedStyle(box, '::before');
        expect(content).toMatch(/\w/);
        await update(bar(kind));
        await expect.element(getByTestId('bar').getByRole('button')).toBeVisible();
        expect(fontFamily).toBe(getComputedStyle(box.querySelector('.ds-feedback-bar__title')!).fontFamily);
        expect(Math.abs(box.getBoundingClientRect().height - empty), `${kind} ${width}`).toBeLessThanOrEqual(1);
        await unmount();
      }
    }
    await page.viewport(390, 800);
  });

  it('basılan şık görünüyorsa ekran kımıldamaz; çubuğun ya da karakterin arkasında kalıyorsa üstüne çıkar', async () => {
    // Şıkkın altı `end`dedir. Telefonda çubuk 666'da başlar, karakterin başı 557'dedir; yatayda karakter soldadır, şık sağda.
    const Screen = ({ end, start = 0 }: { end: number; start?: number }) => {
      const flow = useAnswerFlow({ answer: 'cat' });
      return (
        <SafeAreaScreen width="wide" scroll footer={<FeedbackBar kind={flow.feedback} onAction={noop} />}>
          <div style={{ minBlockSize: 1200, paddingBlockStart: end - 24 - (window.innerHeight > 700 ? 144 : 128), paddingInlineStart: `${start}%` }}>
            <AnswerGroup label="Which one is a cat?" options={options} flow={flow} />
          </div>
        </SafeAreaScreen>
      );
    };
    for (const [width, height, end, start, moves] of [[390, 844, 566, 0, false], [390, 844, 620, 0, hasCharacter], [390, 844, 700, 0, true], [844, 390, 296, 50, false]] as const) {
      await page.viewport(width, height);
      const { getByRole, unmount } = await render(<Screen end={end} start={start} />, { motion: 'reduce' });
      window.scrollTo(0, 0);
      const dog = getByRole('radio', { name: 'a dog' });
      expect(Math.round(dog.element().getBoundingClientRect().bottom)).toBe(end);
      await dog.click();
      await expect.element(getByRole('button', { name: 'Listen' })).toHaveFocus();
      expect(window.scrollY > 0, `${width} ${end}`).toBe(moves);
      await unmount();
    }
    await page.viewport(390, 844);
  });

  it('sığan ekranda sayfa uzamaz: boş duran çubuk kaydırma çubuğu çıkarmaz', async () => {
    await page.viewport(1280, 800);
    await expect.poll(() => window.innerHeight).toBe(800);
    const screen = (kind: 'correct' | null) => (
      <SafeAreaScreen footer={<FeedbackBar kind={kind} onAction={noop} keepSpace />}>
        <p>Which one is “apple”?</p>
      </SafeAreaScreen>
    );
    const { update } = await render(screen(null));
    expect(document.documentElement.scrollHeight).toBe(800);
    await update(screen('correct'));
    expect(document.documentElement.scrollHeight).toBe(800);
    await page.viewport(390, 800);
  });

  it('duyuru bölgesi çubuk kapalıyken de sayfadadır', async () => {
    const { getByRole, update } = await render(<FeedbackBar kind={null} onAction={noop} />);
    const status = getByRole('status').element();
    expect(status.textContent).toBe('');
    await update(<FeedbackBar kind="correct" onAction={noop} />);
    expect(status.isConnected).toBe(true);
    await expect.element(getByRole('status')).toHaveTextContent('Yes! That’s the one.');
  });

  it('kapanınca odak geldiği yere döner, çubuk son yazısıyla kapanır', async () => {
    const Flow = () => {
      const [kind, setKind] = useState<FeedbackBarProps['kind']>(null);
      return (
        <>
          <button onClick={() => setKind('not-yet')}>answer</button>
          <FeedbackBar kind={kind} onAction={() => setKind(null)} />
        </>
      );
    };
    const { container, getByRole } = await render(<Flow />);
    await getByRole('button', { name: 'answer' }).click();
    const listen = getByRole('button', { name: 'Listen' });
    await expect.element(listen).toHaveFocus();
    // Kapanış kısa sürer: gerçek tıklama yavaş makinede çubuk gittikten sonra döner.
    (listen.element() as HTMLElement).click();
    await expect.poll(() => container.querySelector('[data-phase="closing"]')?.textContent, { interval: 10 }).toContain('Not yet. Listen once more.');
    await expect.poll(() => container.querySelector('.ds-feedback-bar__panel')).toBeNull();
    await expect.element(getByRole('button', { name: 'answer' })).toHaveFocus();
  });

  it('işi biten mikrofonu örtünce onu çeker, geliştirme kipinin ikinci koşusu bunu geri almaz', async () => {
    configure({ reactStrictMode: true });
    try {
      const speaking = (heard: boolean) => (
        <SafeAreaScreen footer={<FeedbackBar kind={heard ? 'correct' : null} title="That’s “cat”!" onAction={noop} />}>
          <div style={{ blockSize: '75vh' }} />
          <div data-testid="mic" data-finished={heard || undefined}>
            <button type="button">Say it</button>
          </div>
        </SafeAreaScreen>
      );
      const { getByRole, getByTestId, update } = await render(speaking(false));
      await userEvent.click(getByRole('button', { name: 'Say it' }));
      await update(speaking(true));
      await expect.element(getByRole('button', { name: 'Next' })).toHaveFocus();
      await expect.element(getByTestId('mic')).toHaveAttribute('data-covered');
      await update(speaking(false));
      await expect.element(getByTestId('mic')).not.toHaveAttribute('data-covered');
      await expect.element(getByRole('button', { name: 'Say it' })).toHaveFocus();
    } finally {
      configure({ reactStrictMode: false });
    }
  });

  it('aynı sonuç ikinci kez gelince sesi yeniden ister', async () => {
    const { play, update } = await render(<FeedbackBar kind="not-yet" playKey={1} onAction={noop} />);
    await expect.poll(() => play.mock.calls).toEqual([['not-yet']]);
    await update(<FeedbackBar kind="not-yet" playKey={2} onAction={noop} />);
    await expect.poll(() => play.mock.calls).toEqual([['not-yet'], ['not-yet']]);
  });

  it('cevap anında tek ses vardır; doğruda renkle, henüz değilde işaretle başlar', async () => {
    const at: [string, number][] = [];
    const start = performance.now();
    const player = { play: (moment: string) => (at.push([moment, performance.now() - start]), 0) };
    const { container, update } = await render(<FeedbackBar kind="not-yet" onAction={noop} />, { player });
    await expect.poll(() => at.map(([moment]) => moment)).toEqual(['not-yet']);
    // İşaret 100. ms'de değişir: tek vuruş onunladır, dokunuşla değil.
    expect(at[0]![1]).toBeGreaterThanOrEqual(100);
    await update(<FeedbackBar kind="correct" onAction={noop} />);
    await expect.poll(() => container.querySelector('.ds-character-stage')?.getAttribute('data-motion-name')).toBe(hasCharacter ? 'correct' : undefined);
    await new Promise((done) => setTimeout(done, 700));
    expect(at.map(([moment]) => moment)).toEqual(['not-yet', 'correct']);
  });

  it('azaltılmış harekette ses beklemez: işaret ilk karede durur', async () => {
    const { play } = await render(<FeedbackBar kind="not-yet" onAction={noop} />, { motion: 'reduce' });
    // Bu sayaç çubuğunkinden sonra kurulur: sesin gecikmesi yoksa ses ondan önce gelmiştir.
    await new Promise((done) => setTimeout(done));
    expect(play.mock.calls.map(([moment]) => moment)).toEqual(['not-yet']);
  });

  it('karakter yalnızca doğruda ve henüz değilde görünür, okuyucu onu atlar', async () => {
    const { container, update } = await render(<FeedbackBar kind="hint" message="It says “meow”." onAction={noop} />);
    expect(container.querySelector('.ds-character-stage')).toBeNull();
    await update(<FeedbackBar kind="correct" onAction={noop} />);
    await expect.poll(() => container.querySelector('.ds-character-stage')?.getAttribute('aria-hidden')).toBe(hasCharacter ? 'true' : undefined);
  });

  it('işlem yalnızca uygulamanındır', async () => {
    const onAction = vi.fn();
    const { container, getByRole } = await render(<FeedbackBar kind="revealed" actionLabel="Go on" onAction={onAction} />);
    await getByRole('button', { name: 'Go on' }).click();
    expect(onAction).toHaveBeenCalledOnce();
    await expectNoAxeProblems(container);
  });

  it('şıkta basılı tutulan Enter çubuğun butonuna basmaz: geri bildirim okunmadan kapanmaz', async () => {
    onAction.mockClear();
    const { getByRole } = await render(<Question />);
    getByRole('radio', { name: 'a dog' }).element().focus();
    const repeats = heldOn(() => getByRole('button', { name: 'Listen' }).query());
    await userEvent.keyboard('{Enter>12/}');
    // Tekrarın bir bölümü gerçekten yeni butona düştü, yoksa bu deneme bir şey kanıtlamaz.
    expect(repeats()).toBeGreaterThan(0);
    expect(onAction).not.toHaveBeenCalled();
    await expect.element(getByRole('button', { name: 'Listen' })).toHaveFocus();
    // Tuş bırakılıp yeniden basılınca iş yapar.
    await userEvent.keyboard('{Enter}');
    expect(onAction).toHaveBeenCalledOnce();
  });

  it('cümle bir kez okunur: çubuğun ayrıca adı yoktur, duyuru söylendikten sonra silinir', async () => {
    const { container, getByRole } = await render(<FeedbackBar kind="not-yet" onAction={noop} />);
    await expect.element(getByRole('status')).toHaveTextContent('Not yet. Listen once more.');
    expect(container.querySelector('[role="group"], [aria-labelledby]')).toBeNull();
    await expect.poll(() => getByRole('status').element().textContent, { timeout: 7000 }).toBe('');
    expect(container.querySelector('.ds-feedback-bar__panel')!.textContent).toContain('Not yet. Listen once more.');
  });

  it('satır cümlenin sonunda bölünür: iki cümle sığmıyorsa ikincisi bütün olarak alta iner', async () => {
    await page.viewport(320, 640);
    const { container } = await render(<FeedbackBar kind="not-yet" hasAudio={false} onAction={noop} />);
    const parts = [...container.querySelectorAll('.ds-feedback-bar__sentence')];
    expect(parts.map((part) => part.textContent)).toEqual(['Not yet.', 'Look once more.']);
    const [first, second] = parts.map((part) => part.getBoundingClientRect());
    expect(second!.top).toBeGreaterThanOrEqual(first!.bottom - 1);
    for (const { height } of [first!, second!]) expect(height).toBeLessThan(40);
    await page.viewport(390, 844);
  });

  it('söz her boyda satırın tamamını alır, büyük yazıda kelime kelime inmez', async () => {
    try {
      for (const [size, width] of [['100%', 390], ['150%', 360], ['175%', 390], ['200%', 360]] as const) {
        document.documentElement.style.fontSize = size;
        await page.viewport(width, 844);
        const { container, unmount } = await render(<FeedbackBar kind="not-yet" onAction={noop} />, { motion: 'reduce' });
        for (const sentence of container.querySelectorAll('.ds-feedback-bar__sentence')) {
          const line = document.createRange();
          line.selectNodeContents(sentence);
          expect(line.getClientRects().length, `${sentence.textContent} ${size} ${width}`).toBeLessThanOrEqual(2);
        }
        const [row, text] = ['row', 'text'].map((part) => container.querySelector(`.ds-feedback-bar__${part}`)!.getBoundingClientRect());
        // İkon her boyda ilk satırla ortalanır.
        const [icon, first] = ['.ds-icon', '.ds-feedback-bar__sentence'].map((part) => container.querySelector(`.ds-feedback-bar__title ${part}`)!);
        const line = document.createRange();
        line.selectNodeContents(first!);
        const middle = ({ top, height }: DOMRect) => top + height / 2;
        expect(Math.abs(middle(icon!.getBoundingClientRect()) - middle(line.getClientRects()[0]!)), size).toBeLessThanOrEqual(1);
        // Karakter çubuğun arkasındadır, sözden yer almaz.
        expect(Math.abs(text!.left - row!.left), `${size} ${width}`).toBeLessThanOrEqual(1);
        await unmount();
      }
    } finally {
      document.documentElement.style.fontSize = '';
      await page.viewport(390, 844);
    }
  });

  it('karakter çubuğun arkasından çıkar: butonla aynı hizada başlar, çubuğu büyütmez; kısa ekranda yalnız gözleri görünür', async () => {
    const shown: number[] = [];
    for (const [width, height] of [[390, 844], [360, 640]] as const) {
      await page.viewport(width, height);
      const { container, update, unmount } = await render(<FeedbackBar kind="correct" onAction={noop} />, { motion: 'reduce' });
      const panel = () => container.querySelector('.ds-feedback-bar__panel')!.getBoundingClientRect();
      if (hasCharacter) {
        // Çizimin yeri karenin saydam payından bulunur: dönen bir kolun ya da kanadın kutusu çizgisinden geniştir, yanıltır.
        const { trim } = characterMotions.correct;
        const square = container.querySelector('.ds-character-stage')!.getBoundingClientRect();
        const button = container.querySelector('.ds-button')!.getBoundingClientRect();
        expect(Math.abs(square.left + square.width * trim.start - button.left)).toBeLessThanOrEqual(1);
        const top = square.top + square.height * trim.top;
        shown.push(panel().top - top);
        // Çubuğun üst kenarında kesilir: gövdesi sözün üstüne binmez.
        const box = container.querySelector('.ds-feedback-bar__character')!;
        const hidden = parseFloat(getComputedStyle(box).clipPath.match(/([\d.]+)px\)$/)![1]!);
        expect(Math.abs(box.getBoundingClientRect().bottom - hidden - panel().top)).toBeLessThanOrEqual(1);
      }
      const withCharacter = panel().height;
      await update(<FeedbackBar kind="correct" character={false} onAction={noop} />);
      expect(withCharacter).toBe(panel().height);
      await unmount();
    }
    if (hasCharacter) {
      expect(shown[0]).toBeGreaterThanOrEqual(96);
      expect(Math.round(shown[1]!)).toBe(48);
    }
    await page.viewport(390, 844);
  });
});
