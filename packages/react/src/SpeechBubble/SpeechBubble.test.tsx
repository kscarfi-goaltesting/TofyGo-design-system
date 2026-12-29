import { hasCharacter } from '@ds/brand';
import { enMessages } from '@ds/core';
import { describe, expect, it } from 'vitest';
import { expectNoAxeProblems, render } from '../../test/render.tsx';
import { CharacterStage } from '../CharacterStage/CharacterStage.tsx';
import { Stack } from '../Stack/Stack.tsx';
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

  it.runIf(hasCharacter).each(['start', 'end'] as const)('büyük yazıda kelime bölünmez: yer darsa önce balon daralır, sonra %s yanındaki karakter yer verir', async (side) => {
    const parts = [<CharacterStage key="character" motion="speak" size="sm" paused testID="character" alt="" />, <SpeechBubble key="says" side={side} size="lg" testID="says">Ready for Istanbul?</SpeechBubble>];
    const { container, getByTestId } = await render(
      <div data-testid="row" style={{ width: 328 }}>
        <Stack direction="horizontal" gap="none" align="center">
          {side === 'start' ? parts : [...parts].reverse()}
        </Stack>
      </div>,
    );
    await document.fonts.ready;
    const width = (id: string) => getByTestId(id).element().getBoundingClientRect().width;
    const least = width('character');
    const words = () => [...container.querySelectorAll('.ds-speech-bubble span:not(.ds-hidden)')].flatMap((span) => {
      const { firstChild } = span;
      return ['Ready', 'for', 'Istanbul?'].map((word) => {
        const range = document.createRange();
        const start = firstChild!.textContent!.indexOf(word);
        range.setStart(firstChild!, start);
        range.setEnd(firstChild!, start + word.length);
        return range.getClientRects().length;
      });
    });
    expect(words()).toEqual([1, 1, 1]);
    try {
      document.documentElement.style.fontSize = '200%';
      expect(words()).toEqual([1, 1, 1]);
      expect(width('character')).toBeLessThan(least);
      expect(width('character') + width('says')).toBeLessThanOrEqual(328.5);
    } finally {
      document.documentElement.style.fontSize = '';
    }
    expect(width('character')).toBe(least);
  });
});
