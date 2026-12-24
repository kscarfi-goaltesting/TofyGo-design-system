import { describe, expect, it, vi } from 'vitest';
import { userEvent } from 'vitest/browser';
import { expectNoAxeProblems, render } from '../../test/render.tsx';
import { QuestionHeader } from './QuestionHeader.tsx';

describe('QuestionHeader', () => {
  it('soru ekranın başlığıdır, okuyucu önce sorunun sırasını söyler', async () => {
    const { getByRole, container } = await render(
      <QuestionHeader position="Question 6 of 10" onListen={() => {}}>
        What is the talk about?
      </QuestionHeader>,
    );
    await expect.element(getByRole('heading', { level: 1, name: 'Question 6 of 10. What is the talk about?' })).toBeVisible();
    await expectNoAxeProblems(container);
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

  it('sesi verilen dosyadan çalar ve tıklama sesi istemez', async () => {
    const play = vi.fn();
    const createAudio = vi.fn(() => ({ play, pause: () => {}, seek: () => {}, setRate: () => {}, dispose: () => {} }));
    const { getByRole, onSound } = await render(<QuestionHeader audio="cat.mp3">Where is the cat?</QuestionHeader>, { createAudio });
    await userEvent.click(getByRole('button'));
    expect(createAudio).toHaveBeenCalledWith('cat.mp3', expect.any(Function));
    expect(play).toHaveBeenCalledOnce();
    expect(onSound).not.toHaveBeenCalled();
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
