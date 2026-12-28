import { use, useEffect, useMemo, useRef, type AnimationEvent, type MouseEvent, type ReactNode } from 'react';
import { PlayerContext, timing, type MomentName, type Player } from '@ds/core';
import { useReducedMotion } from '@ds/ui';

/** Bundan uzun yolda taş oturarak değil kayarak gider. Yan yana iki harf yuvasının arası 64 px'tir. */
const longPath = 64;

/** Taş yolda mı? Yoldayken geri alınan harf inmez, sesi de beklenmez. */
const inAir = (tile: Element) => tile.querySelector('.ds-letter__face')?.getAnimations().some((one) => (one as CSSAnimation).animationName === 'ds-letter-fly' && one.playState === 'running') ?? false;

/**
 * SpellRow ile ProcessFrames'in uzun yolu. İki bileşen de asıl sistemdendir; burada yalnızca hareketleri ve sesin anı değişir.
 * Ana sisteme girerse bu iş bileşenlerin kendi içinde birkaç satırdır, izleyiciye gerek kalmaz.
 */
export function UzunYol({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  /** Basışta istenen ama daha hangi taşa ait olduğu bilinmeyen sesler. */
  const asked = useRef<MomentName[]>([]);
  /** Yoldaki taşlar ve inince çalacak sesleri. */
  const carried = useRef(new Map<Element, MomentName[]>());
  const player = use(PlayerContext);
  const reduced = useReducedMotion();

  // Bileşen taşın yolunu ölçüp yazar yazmaz, ekran çizilmeden önce: yol uzunsa taş işaretlenir.
  useEffect(() => {
    const observer = new MutationObserver((changes) => {
      for (const { target } of changes) {
        const tile = target as HTMLElement;
        if (tile.dataset['flying'] !== 'move') continue;
        const [x, y] = ['--_dx', '--_dy'].map((name) => parseFloat(tile.style.getPropertyValue(name)));
        if (Math.hypot(x!, y!) <= longPath) continue;
        tile.dataset['far'] = '';
        if (asked.current.length === 0) continue;
        carried.current.delete(tile);
        carried.current.set(tile, asked.current.splice(0));
      }
    });
    observer.observe(root.current!, { subtree: true, attributeFilter: ['data-flying'] });
    return () => observer.disconnect();
  }, []);

  // Harfin sesi basışta istenir, yol bir an sonra belli olur. Kısa yolda ses beklemez, uzun yolda inişte çalar.
  // Son harfte sonucun sesi de aynı taşı bekler.
  const landing = useMemo<Player | null>(
    () =>
      player && {
        ...player,
        play(moment, still) {
          if (still || !['letter', 'correct', 'not-yet'].includes(moment)) return player.play(moment, still);
          // Taşı henüz belli olmayan bir basış varsa sonuç onundur: hızlı dizilen kelimede önceki harfe binmez.
          const flying = asked.current.length === 0 && moment !== 'letter' ? [...carried.current].filter(([tile]) => inAir(tile)).at(-1) : undefined;
          if (flying) flying[1].push(moment);
          else if (asked.current.push(moment) === 1) setTimeout(() => asked.current.splice(0).forEach((one) => player.play(one)));
          return 0;
        },
      },
    [player],
  );

  // Azaltılmış harekette kart bugünkü gibi yeni yerinde belirir, kalkmaz.
  const lift = ({ target }: MouseEvent) => {
    if (reduced) return;
    const button = (target as Element).closest('.ds-process-frames__moves button:not([aria-disabled="true"])');
    button?.closest('.ds-process-frames__item')?.toggleAttribute('data-carried', true);
  };
  const land = ({ target, animationName }: AnimationEvent) => {
    const at = target as Element;
    const tile = at.closest('.ds-letter');
    if (animationName === 'ds-letter-fly' && tile) {
      // "Henüz değil"in notası bugünkü gibi rengini bekler.
      for (const one of carried.current.get(tile) ?? []) setTimeout(() => player?.play(one), one === 'not-yet' ? timing.answerColor : 0);
      carried.current.delete(tile);
    }
    if (animationName !== 'on-uzun-yol-in') return;
    tile?.removeAttribute('data-far');
    at.closest('[data-carried]')?.removeAttribute('data-carried');
  };
  return (
    <PlayerContext value={landing}>
      <div ref={root} className="on-uzun-yol" data-slides={!reduced || undefined} onClickCapture={lift} onAnimationEnd={land}>
        {children}
      </div>
    </PlayerContext>
  );
}
