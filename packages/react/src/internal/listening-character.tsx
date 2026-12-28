import { use, useLayoutEffect, useState, type CSSProperties } from 'react';
import { hasCharacter } from '@ds/brand';
import { CharacterHoldContext, isSpeechBusy, PlayerContext, roomBeside, timing, usePresence, type SpeechPhase } from '@ds/core';
import { characterMotions } from '@ds/motion';
import { useApp } from '../AppProvider/context.ts';
import { CharacterStage } from '../CharacterStage/CharacterStage.tsx';

export interface ListeningCharacterProps {
  phase: SpeechPhase;
  /** Mikrofonun sahnesi: buton ortasındadır, en yüksek seste halka bu kutuyu doldurur. */
  stage: HTMLElement | null;
}

/** Çocuk konuşurken mikrofonun yanında dinleyen karakter. Yetişkin ekranında ve karakteri olmayan markada kimse gelmez. */
export function ListeningCharacter({ phase, stage }: ListeningCharacterProps) {
  const { audience } = useApp();
  // "Sıra sende" sesi çalarken görünmeden kurulur: çizimi ve hareketi o sırada iner, kayıt başlayınca hazırdır.
  const isCalled = hasCharacter && audience === 'child' && isSpeechBusy(phase);
  // Söz duyulunca renkle aynı sürede söner: çubuktaki karakter geldiğinde burada kimse yoktur.
  const { isMounted } = usePresence(isCalled, timing.answerColor);
  const place = usePlace(stage, isMounted);
  const isHeld = use(CharacterHoldContext);
  if (!isMounted || !place) return null;
  return (
    <div className="ds-speak-button__character" style={place}>
      {/* Giderken sahnesini bırakır: aynı anda tek karakter oynar. Kayıt sürerken susar. */}
      <CharacterHoldContext value={isHeld || !isCalled}>
        <PlayerContext value={null}>
          <CharacterStage motion="listen" size="lg" alt="" />
        </PlayerContext>
      </CharacterHoldContext>
    </div>
  );
}

/**
 * Karakterin mikrofonun yanındaki yeri ve boyu; sığmıyorsa `null`. Ayakları mikrofonun altıyla bir hizadadır. Boy figüre kalan endir:
 * karenin saydam payı ona eklenir, yazının ve kenarın üstüne taşan yalnızca bu paydır. İlk çizimden önce, sonra mikrofonu taşıyan
 * kaplar değiştikçe ölçülür.
 */
function usePlace(box: HTMLElement | null, on: boolean): CSSProperties | null {
  const [place, setPlace] = useState<CSSProperties | null>(null);
  useLayoutEffect(() => {
    if (!on || !box) return;
    const { top, end, bottom, start } = characterMotions.listen.trim;
    const across = 1 - start - end;
    const measure = () => {
      const style = getComputedStyle(box);
      const read = (token: string) => parseFloat(style.getPropertyValue(token));
      const gap = read('--ds-speak-button-character-gap');
      const inset = (box.offsetWidth * (1 - 1 / read('--ds-speak-button-ring-full'))) / 2;
      // Kutular ekranın pikselidir, token'lar öğenin kendi pikseli. Büyütülen kapta (`zoom`) ikisi ayrılır.
      const scale = box.getBoundingClientRect().width / box.offsetWidth || 1;
      const room = roomBeside(box, {
        inset: inset * scale,
        ratio: (1 - top - bottom) / across,
        gap: gap * scale,
        most: read('--ds-character-stage-size-lg') * across * scale,
        least: read('--ds-speak-button-character-least') * scale,
        screen: document.documentElement.clientWidth,
        rtl: style.direction === 'rtl',
        clips: (near) => getComputedStyle(near as Element).overflowX !== 'visible',
      });
      const side = Math.floor(room / scale) / across;
      setPlace(side > 0 ? { inlineSize: side, insetBlockEnd: inset - side * bottom, insetInlineEnd: box.offsetWidth - inset + gap - side * end } : null);
    };
    measure();
    const sizes = new ResizeObserver(measure);
    for (let near: Element | null = box; near; near = near.parentElement) sizes.observe(near);
    return () => sizes.disconnect();
  }, [box, on]);
  return place;
}
