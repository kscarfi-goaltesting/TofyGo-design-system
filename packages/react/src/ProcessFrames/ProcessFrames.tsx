import { useEffect, useEffectEvent, useLayoutEffect, useRef, useState, type CSSProperties, type PointerEvent as PressEvent, type ReactNode } from 'react';
import { ProcessFramesTexts, useCarried, useFrameOrder, useMessages, useMoment, type ProcessFrame, type ProcessFramesProps as CoreProcessFramesProps } from '@ds/core';
import { ArrowDownIcon, ArrowUpIcon } from '@ds/icons';
import { IconButton } from '../IconButton/IconButton.tsx';
import { cx } from '../internal/cx.ts';
import { Picture } from '../internal/picture.tsx';
import { useReducedMotion } from '../internal/reduced-motion.ts';
import { withWord } from '../internal/spoken.tsx';
import type { WebProps } from '../internal/web-props.ts';
import { FaceBadge } from '../internal/word-face.tsx';

export interface ProcessFramesProps extends CoreProcessFramesProps, WebProps<HTMLDivElement> {}

/** Parmak ya da fare bu kadar kayınca sürükleme başlar. */
const START = 4;

/** Şeritte yan yana duran kart sayısı. Dörtten çoğu iki sıraya bölünür, butonlar sıkışmaz. */
const across = (count: number) => (count <= 4 ? count : Math.ceil(count / 2));
const nameOf = (frame: ProcessFrame) => frame.caption ?? frame.alt;

export function ProcessFrames(props: ProcessFramesProps) {
  const { label, frames, answer, size = 'md', testID, className, id, ref } = props;
  return (
    <div ref={ref} id={id} className={cx('ds-process-frames', className)} data-size={size} data-order={answer !== undefined || undefined} data-testid={testID} style={{ '--_across': across(frames.length) } as CSSProperties}>
      {/* Kareler değişince yeni bir sorudur: sıra ve sonuç baştan başlar. */}
      {answer ? <Order key={frames.map((frame) => frame.id).sort().join('|')} {...props} /> : <Steps label={label} frames={frames} />}
    </div>
  );
}

const Body = ({ frame, step }: { frame: ProcessFrame; step?: number }) => (
  <>
    <Picture source={frame.source} word={frame.word} scene={frame.scene} alt={frame.alt} ratio="4:3" corner="inner" />
    {(frame.caption ?? step) !== undefined && (
      <span className="ds-process-frames__text">
        {step !== undefined && (
          <span className="ds-process-frames__number" aria-hidden="true">
            {step}
          </span>
        )}
        <span lang="en">{frame.caption}</span>
      </span>
    )}
  </>
);

/** Okunan süreç: numara görünür. */
function Steps({ label, frames }: Pick<ProcessFramesProps, 'label' | 'frames'>) {
  const messages = useMessages(ProcessFramesTexts);
  return (
    <ol className="ds-process-frames__list" aria-label={label}>
      {frames.map((frame, index) => (
        <li key={frame.id} className="ds-process-frames__item">
          <span className="ds-hidden">{messages.step(index + 1)}. </span>
          <div className="ds-process-frames__card">
            <Body frame={frame} step={index + 1} />
          </div>
        </li>
      ))}
    </ol>
  );
}

interface Held {
  id: string;
  left: number;
  top: number;
  width: number;
  height: number;
}

/** Sıralama sorusu: butonla ya da görselden sürükleyerek. */
function Order({ label, frames, answer, onOrder, checked }: ProcessFramesProps) {
  const messages = useMessages(ProcessFramesTexts);
  const moment = useMoment();
  const game = useFrameOrder({ ids: frames.map((frame) => frame.id), answer, checked, onOrder });
  const { order, free } = game;
  const [note, setNote] = useState<ReactNode>(null);
  const [held, setHeld] = useState<Held | null>(null);
  /** Butonla taşınan ya da parmaktan bırakılan kart, yerine varana kadar kalkık durur. */
  const [carried, carry] = useCarried(useReducedMotion());
  const list = useRef<HTMLOListElement>(null);
  const items = useRef(new Map<string, HTMLLIElement>());
  /** Yer değişmeden önceki görüntü: kartlar oradan yeni yerlerine oturur. */
  const before = useRef<{ boxes: Map<string, DOMRect>; focus: Element | null } | null>(null);
  const drag = useRef<{ id: string; x: number; y: number; from: readonly string[]; begun: boolean } | null>(null);

  const byId = (id: string) => frames.find((frame) => frame.id === id)!;
  const remember = () => {
    before.current = { boxes: new Map([...items.current].map(([id, item]) => [id, item.getBoundingClientRect()])), focus: document.activeElement };
  };
  useLayoutEffect(() => {
    const last = before.current;
    before.current = null;
    if (!last) return;
    for (const [id, item] of items.current) {
      const from = last.boxes.get(id);
      if (!from || id === held?.id) continue;
      item.style.transition = 'none';
      item.style.transform = '';
      const to = item.getBoundingClientRect();
      item.style.transform = `translate(${from.left - to.left}px, ${from.top - to.top}px)`;
      item.getBoundingClientRect();
      item.style.transition = '';
      item.style.transform = '';
    }
    // Yer değiştiren öğe odağını yitirir; aynı butona yeniden basılabilsin.
    if (last.focus instanceof HTMLElement && last.focus !== document.activeElement && list.current?.contains(last.focus)) last.focus.focus({ preventScroll: true });
  }, [order, held]);

  const step = (id: string, to: number | undefined) => {
    if (to === undefined) return;
    remember();
    carry(id);
    game.commit(game.place(id, to));
    setNote(withWord((name) => messages.moved(name, to + 1, order.length), nameOf(byId(id))));
  };

  const follow = useEffectEvent((event: PointerEvent) => {
    const now = drag.current;
    const item = now && items.current.get(now.id);
    if (!now || !item || !list.current) return;
    const [x, y] = [event.clientX - now.x, event.clientY - now.y];
    if (!now.begun) {
      if (Math.hypot(x, y) < START) return;
      now.begun = true;
      remember();
      setHeld({ id: now.id, left: item.offsetLeft, top: item.offsetTop, width: item.offsetWidth, height: item.offsetHeight });
    }
    item.style.transform = `translate(${x}px, ${y}px)`;
    // Kartın ortası hangi yere yakınsa orası açılır. Yerler, taşınan kartın kendisi dışındaki kutulardır.
    const box = item.getBoundingClientRect();
    const root = list.current.getBoundingClientRect();
    const slots = [...list.current.children].filter((child): child is HTMLElement => child !== item);
    if (slots.length !== order.length) return;
    const far = (index: number) => Math.hypot(root.left + slots[index]!.offsetLeft - box.left, root.top + slots[index]!.offsetTop - box.top);
    const to = free.reduce((best, index) => (far(index) < far(best) ? index : best));
    if (to === order.indexOf(now.id)) return;
    remember();
    game.place(now.id, to);
    moment('step');
  });
  const release = useEffectEvent((kept: boolean) => {
    const now = drag.current;
    drag.current = null;
    if (!now?.begun) return;
    remember();
    setHeld(null);
    carry(now.id);
    if (!kept) return game.apply(now.from);
    if (now.from.every((id, index) => id === order[index])) return;
    moment('select');
    game.commit(order);
    setNote(withWord((name) => messages.moved(name, order.indexOf(now.id) + 1, order.length), nameOf(byId(now.id))));
  });
  // Kart taşınırken listede yer değiştirir ve olayları yitirebilir: parmak pencereden izlenir.
  useEffect(() => {
    const events = new AbortController();
    const { signal } = events;
    window.addEventListener('pointermove', (event) => follow(event), { signal });
    window.addEventListener('pointerup', () => release(true), { signal });
    window.addEventListener('pointercancel', () => release(false), { signal });
    window.addEventListener('keydown', (event) => event.key === 'Escape' && release(false), { signal });
    return () => events.abort();
  }, []);
  const grab = (id: string) => (event: PressEvent) => {
    if (event.button !== 0 || drag.current) return;
    drag.current = { id, x: event.clientX, y: event.clientY, from: order, begun: false };
  };

  // Denetimin sonucu ekranda kartlarda görünür, okuyucuya burada tek cümleyle söylenir.
  const right = order.filter((id) => game.status(id) === 'correct').length;
  const judged = game.isDone || order.some((id) => game.status(id) === 'not-yet');
  return (
    <>
      <ol ref={list} className="ds-process-frames__list" aria-label={label} data-done={game.isDone || undefined}>
        {order.flatMap((id, index) => {
          const frame = byId(id);
          const status = game.status(id);
          const isHeld = held?.id === id;
          const isUp = isHeld || carried === id;
          const name = nameOf(frame);
          const card = (
            <li
              key={id}
              ref={(node) => {
                if (node) items.current.set(id, node);
                else items.current.delete(id);
              }}
              className="ds-process-frames__item"
              data-held={isHeld || undefined}
              data-up={isUp || undefined}
              style={isHeld ? { insetInlineStart: held.left, insetBlockStart: held.top, inlineSize: held.width, blockSize: held.height } : undefined}
            >
              <span className="ds-hidden">
                {messages.place(index + 1, order.length)}. {status && `${messages[status]}. `}
              </span>
              <div className="ds-process-frames__card" data-status={status ?? undefined} data-lit={status ? true : undefined} style={{ '--_turn': index } as CSSProperties}>
                <span className="ds-state" data-visible={status || isUp ? true : undefined} />
                <span className="ds-process-frames__grip" onPointerDown={status === 'correct' ? undefined : grab(id)}>
                  <Body frame={frame} />
                </span>
                <span className="ds-process-frames__moves">
                  {status !== 'correct' &&
                    ([-1, 1] as const).map((by) => (
                      <IconButton
                        key={by}
                        icon={by < 0 ? ArrowUpIcon : ArrowDownIcon}
                        label={by < 0 ? messages.earlier(name) : messages.later(name)}
                        variant="secondary"
                        size="md"
                        disabled={game.next(id, by) === undefined}
                        onPress={() => step(id, game.next(id, by))}
                      />
                    ))}
                </span>
                <FaceBadge status={status} label={status && messages[status]} />
              </div>
            </li>
          );
          return isHeld ? [<li key="slot" className="ds-process-frames__slot" style={{ minBlockSize: held.height }} aria-hidden="true" />, card] : [card];
        })}
      </ol>
      <span className="ds-hidden" role="status">
        {judged ? messages.result(right, order.length) : note}
      </span>
    </>
  );
}
