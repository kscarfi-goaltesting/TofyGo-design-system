import { useEffect, useEffectEvent, useId, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from 'react';
import { loadPrintedStamp, loadStamp } from '@ds/art';
import { isCharacterPose, stampBox, stampColumn, stampOutline, StampPressTexts, stampRow, StampTexts, timing, useCityName, useMessages, usePassportOpening, useStampPress, type StampPressProps as CoreStampPressProps } from '@ds/core';
import { Button } from '../Button/Button.tsx';
import { Heading } from '../Heading/Heading.tsx';
import { Text } from '../Text/Text.tsx';
import { Announce } from '../internal/announce.tsx';
import { cx } from '../internal/cx.ts';
import { EmblemGlyph } from '../internal/emblem.tsx';
import { Passport } from '../internal/passport.tsx';
import { useReducedMotion } from '../internal/reduced-motion.ts';
import { useMergedRef } from '../internal/refs.ts';
import type { WebProps } from '../internal/web-props.ts';

export interface StampPressProps extends CoreStampPressProps, WebProps<HTMLElement> {}

/** Yeni şehir yeni damgadır: önceki basış ona taşınmaz. */
export function StampPress(props: StampPressProps) {
  return <Sheet key={props.city} {...props} />;
}

function Sheet({ city, stamps, value, onStamp, children, className, ref, ...page }: StampPressProps) {
  const messages = useMessages(StampPressTexts);
  const { pressed } = useMessages(StampTexts);
  const name = useCityName()(city);
  const reduced = useReducedMotion();
  const heading = useId();
  const help = useId();
  // Damga, sayfa yatışınca ele gelir.
  const settled = usePassportOpening(reduced);
  const press = useStampPress({ city, stamps, value, onStamp, reduced });
  const { phase, mark } = press;
  // Baştan basılı duran sayfa sevinmez, yalnızca durur.
  const [wasStamped] = useState(mark !== undefined);
  const fresh = mark !== undefined && !wasStamped;
  const words = [
    { now: !mark, title: messages.title, text: messages.help },
    { now: !!mark, title: messages.done(name), text: messages.kept },
  ];

  // İzin çizimi çocuk basmadan iner: damga kalkınca altında boş yer görünmez.
  useEffect(() => {
    for (const load of [loadPrintedStamp, loadStamp]) load(city).catch(() => {});
  }, [city]);

  // Basan damga ve buton işi bitince gider: odak onlardaysa sayfaya geçer, belgenin başına düşmez.
  const root = useRef<HTMLElement>(null);
  const held = useRef(false);
  useEffect(() => {
    if (phase === 'up') held.current = root.current!.contains(document.activeElement);
    else if (phase === 'done' && held.current) root.current!.focus({ preventScroll: true });
  }, [phase]);

  return (
    <Passport
      {...page}
      ref={useMergedRef(root, ref)}
      className={cx('ds-stamp-press', className)}
      tabIndex={-1}
      size="lg"
      stamps={press.sheet}
      paired
      places={stamps.length}
      newStamp={fresh ? city : undefined}
      settled
      labelledBy={heading}
      // Zıplayışın duran karesi havadadır: hareketi azaltan çocukta karakter yerinde sevinir.
      cheers={fresh ? (reduced ? 'correct' : 'jump') : undefined}
      // Sevinci bitince şehrin eşyasıyla durur: simit, şemsiye, top.
      pose={fresh && isCharacterPose(city) ? city : undefined}
      head={
        // İki söz aynı yerde durur, yerini uzunu belirler: damga basılınca kâğıt kıpırdamaz.
        <div className="ds-stamp-press__words">
          {words.map(({ now, title, text }) => (
            <div key={title} data-now={now || undefined}>
              <Heading level={2} id={now ? heading : undefined}>
                {title}
              </Heading>
              <Text tone="soft" id={now ? help : undefined}>
                {text}
              </Text>
            </div>
          ))}
        </div>
      }
      over={
        <>
          {settled && phase !== 'done' && <Hand press={press} label={messages.stamp(name)} keys={messages.keys} help={help} />}
          {fresh && <Announce text={pressed(name)} />}
        </>
      }
      work={
        phase === 'done' ? (
          children
        ) : (
          <Button variant="secondary" fullWidth onPress={press.auto}>
            {messages.press}
          </Button>
        )
      }
    />
  );
}

/** Parmak bu kadar kayarsa damga basılmaz, taşınır. */
const SLIP = 10;
/** Bundan kısa yol taşıma sayılmaz: titreyen parmak da basar. */
const TREMOR = 28;

const arrows: Record<string, readonly [number, number]> = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
const isPress = ({ key }: KeyboardEvent) => key === ' ' || key === 'Enter';

interface Point {
  x: number;
  y: number;
}
interface HandProps {
  press: ReturnType<typeof useStampPress>;
  label: string;
  keys: string;
  /** Ekrandaki sözün kimliği. */
  help: string;
}

/** Çocuğun elindeki damga ve üstünde gezdiği kâğıt. Fareyle damga imleci izler; parmak durursa basar, kayarsa taşır. */
function Hand({ press, label, keys, help }: HandProps) {
  const { phase, place, turn } = press;
  const hint = useId();
  const paper = useRef<HTMLDivElement>(null);
  const hand = useRef<HTMLDivElement>(null);
  /** `grab`: parmağın, damganın sol üst köşesine uzaklığı. Kâğıda basıldıysa boştur. */
  const finger = useRef<{ from: Point; carries: boolean; grab: Point | undefined; hold?: ReturnType<typeof setTimeout> } | null>(null);

  /** Damga imlecin altındadır. Boşken ineceği yerin üstünde durur. */
  const float = (corner?: Point) => {
    hand.current!.toggleAttribute('data-free', !!corner);
    hand.current!.style.translate = corner ? `${corner.x}px ${corner.y}px` : '';
  };
  /** Ölçüler olay anında okunur: sayfa dönmüş ya da büyümüş olabilir. Damganın kâğıdın içinde kalan köşesini verir. */
  const carry = ({ clientX, clientY }: PointerEvent, grab?: Point): Point => {
    const { left, top, width, height } = paper.current!.getBoundingClientRect();
    const side = hand.current!.offsetWidth;
    const inside = (value: number, room: number) => Math.min(room - side, Math.max(0, value));
    const corner = { x: inside(clientX - left - (grab?.x ?? side / 2), width), y: inside(clientY - top - (grab?.y ?? side / 2), height) };
    press.carry(corner, { width, height, side });
    return corner;
  };
  const letGo = () => {
    clearTimeout(finger.current?.hold);
    finger.current = null;
    float();
  };
  const slid = ({ clientX, clientY }: PointerEvent) => Math.hypot(clientX - finger.current!.from.x, clientY - finger.current!.from.y);

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (phase !== 'ready' || !event.isPrimary || event.button) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    const { left, top } = hand.current!.getBoundingClientRect();
    // Damganın kendisine basılınca yeri değişmez, kâğıda basılınca damga oraya gelir.
    const own = (event.target as Element).closest('button');
    if (!own) carry(event);
    finger.current = { from: { x: event.clientX, y: event.clientY }, carries: false, grab: own ? { x: event.clientX - left, y: event.clientY - top } : undefined };
    const start = () => {
      float();
      press.press();
    };
    if (event.pointerType === 'mouse') start();
    else finger.current.hold = setTimeout(start, timing.stampHold);
  };
  const onPointerMove = (event: PointerEvent) => {
    const now = finger.current;
    if (phase === 'ready') {
      if (event.pointerType !== 'mouse') {
        if (!now || (!now.carries && slid(event) < SLIP)) return;
        clearTimeout(now.hold);
        now.carries = true;
      }
      float(carry(event, now?.grab));
    } else if (now) press.lean(event.clientX - now.from.x);
  };
  const onPointerUp = (event: PointerEvent) => {
    // Damga kâğıttaysa bu, parmağın kalkmasıdır.
    if (finger.current && (!finger.current.carries || slid(event) < TREMOR)) press.tap();
    letGo();
  };

  // Damga eldeyken sayfa kaymaz. Kâğıda dokunup kaydıran çocuk ise sayfayı kaydırır.
  const hold = useEffectEvent((event: TouchEvent) => {
    if (phase === 'down' || finger.current?.carries) event.preventDefault();
  });
  useEffect(() => {
    const sheet = paper.current!;
    const onMove = (event: TouchEvent) => hold(event);
    sheet.addEventListener('touchmove', onMove, { passive: false });
    return () => {
      sheet.removeEventListener('touchmove', onMove);
      clearTimeout(finger.current?.hold);
    };
  }, []);

  return (
    <div
      ref={paper}
      className="ds-stamp-press__paper"
      data-phase={phase}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={() => {
        letGo();
        press.release();
      }}
      onPointerLeave={({ pointerType }) => pointerType === 'mouse' && float()}
      onContextMenu={(event) => event.preventDefault()}
    >
      <div ref={hand} className="ds-stamp-press__hand" style={{ '--_column': stampColumn(place.seat), '--_row': stampRow(place.seat), '--_shift': place.shift, '--_drop': place.drop, '--_turn': turn } as CSSProperties}>
        <button
          type="button"
          className="ds-stamp-press__stamp"
          aria-label={label}
          aria-describedby={`${help} ${hint}`}
          onKeyDown={(event) => {
            const way = arrows[event.key];
            if (!way && !isPress(event)) return;
            event.preventDefault();
            if (way) press.step(way);
            else if (!event.repeat) press.press();
          }}
          onKeyUp={(event) => {
            if (!isPress(event)) return;
            event.preventDefault();
            press.release();
          }}
          onBlur={press.release}
          // Ekran okuyucunun komutu ne parmak ne tuş gönderir, yalnızca bunu: damga butondaki gibi kendisi basar.
          onClick={({ detail }) => detail === 0 && press.auto()}
        >
          <svg className="ds-stamp-press__ink" viewBox={`0 0 ${stampBox} ${stampBox}`} aria-hidden="true" focusable="false">
            <path d={stampOutline} />
          </svg>
          <span className="ds-stamp-press__body">
            <svg viewBox={`0 0 ${stampBox} ${stampBox}`} aria-hidden="true" focusable="false">
              <path d={stampOutline} />
              <circle cx={stampBox / 2} cy={stampBox / 2} r={stampBox * 0.33} />
            </svg>
            <EmblemGlyph flat />
          </span>
        </button>
      </div>
      <span id={hint} hidden>
        {keys}
      </span>
    </div>
  );
}
