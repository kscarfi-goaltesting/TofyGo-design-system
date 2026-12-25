import { enMessages } from '@ds/core';
import { describe, expect, it } from 'vitest';
import { expectNoAxeProblems, render } from '../../test/render.tsx';
import { SpeechBubble } from './SpeechBubble.tsx';

const { says } = enMessages.SpeechBubble;
const settled = async (element: Element) => Promise.all(element.getAnimations().map((animation) => animation.finished));

describe('SpeechBubble', () => {
  it('sözün sahibini okuyucu öğrenir, ekranda yazmaz', async () => {
    const { getByTestId, container } = await render(<SpeechBubble testID="says">Ready for Istanbul?</SpeechBubble>);
    const bubble = getByTestId('says').element();
    expect(bubble.textContent).toBe(`${says} Ready for Istanbul?`);
    expect(bubble.querySelector('.ds-hidden')!.textContent).toBe(`${says} `);
    await settled(bubble);
    await expectNoAxeProblems(container);
  });

  it('sözün dili verilir, sahibini söyleyen cümle ekranın dilinde kalır', async () => {
    const { container } = await render(<SpeechBubble lang="tr">Haydi başlayalım.</SpeechBubble>);
    expect(container.querySelector('[lang="tr"]')!.textContent).toBe('Haydi başlayalım.');
  });

  it.each([
    ['start', 'translateX', -1],
    ['end', 'translateX', 1],
  ] as const)('karakter %s yanındaysa balon o yandan gelir', async (side, _axis, sign) => {
    const { getByTestId } = await render(
      <SpeechBubble testID="says" side={side}>
        Shall we go?
      </SpeechBubble>,
    );
    const animation = getByTestId('says').element().getAnimations().find((one) => (one as CSSAnimation).animationName === 'ds-speech-bubble-in')!;
    animation.pause();
    animation.currentTime = 0;
    expect(Math.sign(new DOMMatrix(getComputedStyle(getByTestId('says').element()).transform).m41)).toBe(sign);
    animation.finish();
  });

  it('kısa sözde yazı kadar kalır, dar kapta taşmaz', async () => {
    const { getByTestId } = await render(
      <div style={{ width: 200 }}>
        <SpeechBubble testID="short">Hi!</SpeechBubble>
        <SpeechBubble testID="long" size="lg">
          Look at the picture again. Who has an umbrella?
        </SpeechBubble>
      </div>,
    );
    expect(getByTestId('short').element().getBoundingClientRect().width).toBeLessThan(100);
    expect(getByTestId('long').element().scrollWidth).toBeLessThanOrEqual(200);
  });
});
