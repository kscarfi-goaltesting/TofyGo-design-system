import { useRef, type HTMLAttributes, type PointerEvent } from 'react';

/** Bu hızdan (px/ms) çabuk atılan kutu, yol kısa da olsa kapanır. */
const FLICK = 0.5;

export interface DragAwayOptions {
  /** Birlikte giden kutunun seçicisi. Tutulan yer onun içindedir. */
  box: string;
  /** Hangi yana gider: alttaki panel aşağı, üstteki haber yukarı. */
  toward: 'down' | 'up';
  onClose: () => void;
  /** Kutu giderken açılan perde. */
  scrim?: string | undefined;
}

/** Tutulan kutu parmağı izler. Üçte biri gittiyse ya da hızla atıldıysa kapanır, yoksa yerine döner. */
export function useDragAway({ box, toward, onClose, scrim: scrimSelector }: DragAwayOptions): HTMLAttributes<HTMLElement> {
  const drag = useRef<{ start: number; last: number; time: number; speed: number } | null>(null);
  const sign = toward === 'down' ? 1 : -1;
  const place = (handle: HTMLElement, offset: number, dragging: boolean) => {
    const moving = handle.closest<HTMLElement>(box);
    if (!moving) return 0;
    const scrim = scrimSelector && moving.parentElement?.querySelector<HTMLElement>(`:scope > ${scrimSelector}`);
    const height = moving.offsetHeight;
    moving.toggleAttribute('data-dragging', dragging);
    moving.style.transform = offset ? `translateY(${offset * sign}px)` : '';
    if (scrim) scrim.style.opacity = offset ? String(1 - offset / height) : '';
    return offset / height;
  };
  const release = ({ currentTarget: handle, timeStamp }: PointerEvent<HTMLElement>, canClose: boolean) => {
    const now = drag.current;
    if (!now) return;
    drag.current = null;
    const offset = Math.max(0, (now.last - now.start) * sign);
    const rested = timeStamp - now.time > 100;
    if (!canClose || offset === 0 || !(place(handle, offset, false) > 1 / 3 || (!rested && now.speed > FLICK))) {
      place(handle, 0, false);
      return;
    }
    onClose();
    // Uygulama kapatmadıysa kutu yarı yolda kalmasın.
    requestAnimationFrame(() => handle.closest('[data-exiting]') || place(handle, 0, false));
  };
  return {
    onPointerDown: (event) => {
      if (event.button !== 0 || (event.target as Element).closest('button')) return;
      event.currentTarget.setPointerCapture(event.pointerId);
      drag.current = { start: event.clientY, last: event.clientY, time: event.timeStamp, speed: 0 };
    },
    onPointerMove: (event) => {
      const now = drag.current;
      if (!now) return;
      const elapsed = event.timeStamp - now.time;
      if (elapsed > 0) now.speed = ((event.clientY - now.last) * sign) / elapsed;
      now.last = event.clientY;
      now.time = event.timeStamp;
      place(event.currentTarget, Math.max(0, (now.last - now.start) * sign), true);
    },
    onPointerUp: (event) => release(event, true),
    onPointerCancel: (event) => release(event, false),
  };
}
