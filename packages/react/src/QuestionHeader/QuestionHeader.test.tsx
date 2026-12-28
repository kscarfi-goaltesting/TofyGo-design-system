import { describe, expect, it, vi } from 'vitest';
import { userEvent } from 'vitest/browser';
import { trMessages, type AudioAdapterEvent, type CreateAudio } from '@ds/core';
import { getTokens } from '@ds/tokens/native';
import { expectNoAxeProblems, render } from '../../test/render.tsx';
import { useAudio } from '../internal/use-audio.ts';
import { QuestionHeader } from './QuestionHeader.tsx';

/** Basınca hemen çalan, gerçek bir çalıcı gibi durabilen ses. */
function fakeAudio() {
  const calls: string[] = [];
  let emit: (event: AudioAdapterEvent) => void = () => {};
  const createAudio: CreateAudio = (_source, send) => {
    emit = send;
    return { play: () => { calls.push('play'); send({ type: 'playing' }); }, pause: () => calls.push('pause'), seek: (at) => calls.push(`seek ${at}`), setRate: () => {}, dispose: () => {} };
  };
  return { calls, createAudio, say: (event: AudioAdapterEvent) => emit(event) };
}

describe('QuestionHeader', () => {
  it('soru ekranın başlığıdır, okuyucu önce sorunun sırasını söyler', async () => {
    const { getByRole, container } = await render(
      <QuestionHeader position={{ value: 6, total: 10 }} onListen={() => {}}>
        What is the talk about?
      </QuestionHeader>,
    );
    await expect.element(getByRole('heading', { level: 1, name: 'Question 6 of 10. What is the talk about?' })).toBeVisible();
    await expectNoAxeProblems(container);
  });

  it('sıra ekranın dilinde söylenir; uygulama kendi cümlesini de verebilir', async () => {
    const { getByRole, update } = await render(<QuestionHeader position={{ value: 6, total: 10 }}>Say the word.</QuestionHeader>, { locale: 'tr' });
    await expect.element(getByRole('heading', { name: `${trMessages.QuestionHeader.position(6, 10)}. Say the word.` })).toBeVisible();
    await update(<QuestionHeader position="Word 2 of 3">Say the word.</QuestionHeader>);
    await expect.element(getByRole('heading', { name: 'Word 2 of 3. Say the word.' })).toBeVisible();
  });

  it('soru telefonda da büyüktür, geniş kapta bir basamak daha büyür', async () => {
    const { type } = getTokens().questionHeader;
    for (const [width, { fontSize }] of [[342, type.narrow], [700, type.wide]] as const) {
      const { getByRole, unmount } = await render(
        <div style={{ width, container: 'ds-box / inline-size' }}>
          <QuestionHeader>What is the talk about?</QuestionHeader>
        </div>,
      );
      expect(getComputedStyle(getByRole('heading').element()).fontSize, `${width} px`).toBe(`${fontSize}px`);
      await unmount();
    }
    expect(type.wide.fontSize).toBeGreaterThan(type.narrow.fontSize);
  });

  it('yazı iki katına çıkınca satıra sığmayan kelime bölünmez, taşmaz', async () => {
    document.documentElement.style.fontSize = '200%';
    try {
      const { getByRole } = await render(
        <div style={{ width: 272, container: 'ds-box / inline-size' }}>
          <QuestionHeader onListen={() => {}}>Is the photographer thirteen?</QuestionHeader>
        </div>,
      );
      const words = document.createRange();
      const text = getByRole('heading').element().querySelector('.ds-whole')!.firstChild!;
      for (const word of ['photographer', 'thirteen']) {
        const start = text.textContent!.indexOf(word);
        words.setStart(text, start);
        words.setEnd(text, start + word.length);
        expect(words.getClientRects(), word).toHaveLength(1);
        expect(words.getBoundingClientRect().right, word).toBeLessThanOrEqual(getByRole('heading').element().getBoundingClientRect().left + 272 + 0.5);
      }
    } finally {
      document.documentElement.style.fontSize = '';
    }
  });

  it('sayfanın üst bölümü sayılmaz', async () => {
    const { container } = await render(<QuestionHeader>Where is the cat?</QuestionHeader>);
    expect(container.querySelector('header')!.getAttribute('role')).toBe('none');
  });

  it('ses yoksa dinle butonu da yoktur', async () => {
    const { container } = await render(<QuestionHeader>Where is the cat?</QuestionHeader>);
    expect(container.querySelector('button')).toBeNull();
  });

  it('dinle butonu solda durur ama sorudan sonra okunur ve klavyeyle basılır', async () => {
    const onListen = vi.fn();
    const { getByRole } = await render(<QuestionHeader onListen={onListen}>Where is the cat?</QuestionHeader>);
    const [heading, button] = [getByRole('heading').element(), getByRole('button', { name: 'Listen to the question' }).element()];
    expect(button.getBoundingClientRect().right).toBeLessThanOrEqual(heading.getBoundingClientRect().left);
    expect(heading.compareDocumentPosition(button) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    await userEvent.tab();
    await userEvent.keyboard('{Enter}');
    expect(onListen).toHaveBeenCalledOnce();
  });

  it('sesi verilen dosyadan çalar; dokunuş yalnızca hissedilir', async () => {
    const start = vi.fn();
    const createAudio = vi.fn(() => ({ play: start, pause: () => {}, seek: () => {}, setRate: () => {}, dispose: () => {} }));
    const { getByRole, play } = await render(<QuestionHeader audio="cat.mp3">Where is the cat?</QuestionHeader>, { createAudio });
    await userEvent.click(getByRole('button'));
    expect(createAudio).toHaveBeenCalledWith('cat.mp3', expect.any(Function));
    expect(start).toHaveBeenCalledOnce();
    expect(play.mock.calls).toEqual([['listen']]);
  });

  it('ekranın sesini çubuktaki butonla paylaşır: susturmaz, yeniden dokununca baştan başlatır, gelmezse söyler', async () => {
    const { calls, createAudio, say } = fakeAudio();
    function Screen() {
      const talk = useAudio('talk.mp3');
      return (
        <>
          <QuestionHeader audio={talk}>Where is the cat?</QuestionHeader>
          <button onClick={talk.play}>Bar</button>
        </>
      );
    }
    const { getByRole, getByText, container } = await render(<Screen />, { createAudio });
    const listen = getByRole('button', { name: 'Listen to the question' });
    await userEvent.click(listen);
    expect(calls.filter((call) => call !== 'seek 0')).toEqual(['play']);
    expect(container.querySelector('[data-playing]')).not.toBeNull();

    calls.length = 0;
    await userEvent.click(listen);
    expect(calls).toEqual(['seek 0']);

    say({ type: 'ended' });
    await userEvent.click(getByRole('button', { name: 'Bar' }));
    expect(calls).toContain('play');
    expect(calls).not.toContain('pause');

    say({ type: 'error' });
    await expect.element(getByText('No sound right now. Try again.')).toBeVisible();
  });

  it('`onListen` ve `playing` ile verilen ses de susmaz', async () => {
    const { calls, createAudio } = fakeAudio();
    function Screen() {
      const talk = useAudio('talk.mp3');
      return <QuestionHeader onListen={talk.toggle} playing={talk.playing}>Where is the cat?</QuestionHeader>;
    }
    const { getByRole } = await render(<Screen />, { createAudio });
    await userEvent.click(getByRole('button'));
    expect(calls).toEqual(['play']);
  });

  it('büyük yazıda ses gelmeyince soru dinle butonunun altına iner, kelimesi bölünmez', async () => {
    const { createAudio, say } = fakeAudio();
    document.documentElement.style.fontSize = '200%';
    try {
      const { container, getByRole, getByText } = await render(
        <div style={{ width: 342 }}>
          <QuestionHeader audio="talk.mp3">What is the talk about?</QuestionHeader>
        </div>,
        { createAudio },
      );
      const box = (part: string) => container.querySelector(`.ds-question-header__${part}`)!.getBoundingClientRect();
      expect(box('text').left).toBeGreaterThan(box('listen').right);
      await userEvent.click(getByRole('button'));
      say({ type: 'error' });
      await expect.element(getByText('No sound right now. Try again.')).toBeVisible();
      expect(box('text').top).toBeGreaterThanOrEqual(box('listen').bottom);
      expect(box('text').left).toBe(box('listen').left);
      const sentence = container.querySelector('.ds-question-header__sentence')!.firstChild!;
      for (const { index, 0: word } of sentence.textContent!.matchAll(/\S+/g)) {
        const letters = document.createRange();
        letters.setStart(sentence, index);
        letters.setEnd(sentence, index + word.length);
        expect(letters.getClientRects(), word).toHaveLength(1);
      }
    } finally {
      document.documentElement.style.fontSize = '';
    }
  });

  it('uzun soru dar kapta alt satıra iner, taşmaz', async () => {
    const { getByTestId } = await render(
      <div style={{ width: 280 }}>
        <QuestionHeader testID="question" onListen={() => {}}>
          What will the girl do after her music lesson?
        </QuestionHeader>
      </div>,
    );
    expect(getByTestId('question').element().scrollWidth).toBeLessThanOrEqual(280);
  });
});
