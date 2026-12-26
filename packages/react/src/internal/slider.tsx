import { useEffect, useEffectEvent, useId, useRef, useState, type CSSProperties, type PointerEvent } from 'react';
import { nearestThumb, ratioOf, sliderNotches, sliderValue, useSliderMoves, useMoment, type SliderLimits, type SliderSize } from '@ds/core';
import { cx } from './cx.ts';
import { useFormField } from './form-field.ts';
import type { WebFieldProps, WebProps } from './web-props.ts';

/** Parmak yana bu kadar kayınca sürükleme başlar. Daha erken başlasa sayfayı kaydıran parmak değeri değiştirirdi. */
const START = 4;

export interface SliderBoxProps extends WebProps<HTMLDivElement>, Omit<WebFieldProps, 'required'> {
  label: string;
  /** İki topuzun adları: "From", "To". Tek topuz adını kutudan alır. */
  names?: readonly [string, string] | undefined;
  values: readonly number[];
  onChange: (values: readonly number[]) => void;
  onChangeEnd: (values: readonly number[]) => void;
  /** Form sıfırlandı. */
  onReset: () => void;
  limits: SliderLimits;
  format: (value: number) => string;
  /** Sağ üstte yazan değer. */
  text: string;
  size: SliderSize;
  disabled: boolean;
  testID?: string | undefined;
}

/** Tutulan topuz. */
interface Grab {
  pointer: number;
  /** Basılan yer. */
  x: number;
  /** Parmağın topuzun ortasına uzaklığı: tutulan topuz parmağın altına sıçramaz. */
  offset: number;
  /** Üst üste duran iki topuzdan hangisi olduğu ilk harekette belli olur. */
  thumb: number | null;
  active: boolean;
}

/**
 * Slider ve RangeSlider'ın şeridi. Klavye, form ve ekran okuyucu görünmeyen gerçek `input type="range"` ile çalışır;
 * sürükleme burada yapılır: topuz parmağı izler, bırakınca en yakın adıma oturur.
 */
/**
 * Parmağın ya da farenin verdiği odak: halka çizilmez, sayfa yerinden oynamaz. Ardından tuşa basılırsa halka gelir.
 * Kimin verdiği `data-by` ile yazılır: Safari tuştan sonra fareyle tutulan topuzu hâlâ klavyenin sanır.
 */
function focusByHand(input: HTMLInputElement | null | undefined): void {
  if (!input) return;
  input.dataset.by = 'hand';
  input.focus({ preventScroll: true, focusVisible: false });
}

export function SliderBox({ label, names, values, onChange, onChangeEnd, onReset, limits, format, text, size, disabled, name, form, testID, className, id, ref }: SliderBoxProps) {
  const root = useId();
  const moment = useMoment();
  const lane = useRef<HTMLDivElement>(null);
  const inputs = useRef<(HTMLInputElement | null)[]>([]);
  const grab = useRef<Grab | null>(null);
  /** Parmağın altındaki yer. Değer adım adım değişir, topuz aradaki yerlerden de geçer. */
  const [held, setHeld] = useState<{ thumb: number; ratio: number } | null>(null);
  const [settling, setSettling] = useState(false);
  const moves = useSliderMoves({ values, onChange, onChangeEnd, limits });
  const notches = sliderNotches(limits);
  const ratios = values.map((value, index) => (held?.thumb === index ? held.ratio : ratioOf(value, limits.max, limits.min)));
  const end = ratios.at(-1)!;
  const start = names ? ratios[0]! : 0;

  const measure = () => {
    const box = lane.current!.getBoundingClientRect();
    const thumb = lane.current!.querySelector<HTMLElement>('.ds-slider__thumb')!.offsetWidth;
    return { from: box.left + thumb / 2, length: Math.max(1, box.width - thumb), reach: inputs.current[0]!.offsetWidth / 2 };
  };
  const follow = (now: Grab, x: number) => {
    if (now.thumb === null) {
      if (x === now.x) return;
      now.thumb = x < now.x ? 0 : 1;
      focusByHand(inputs.current[now.thumb]);
    }
    const { thumb } = now;
    const { from, length } = measure();
    const ratio = Math.min(ratios[thumb + 1] ?? 1, Math.max(ratios[thumb - 1] ?? 0, (x - now.offset - from) / length));
    setHeld({ thumb, ratio });
    // Az adımlı kaydırıcıda her adım elde hissedilir.
    if (moves.move(thumb, sliderValue(ratio, limits)) && notches.length > 0) moment('step');
  };
  const begin = (now: Grab, node: HTMLElement, x: number) => {
    now.active = true;
    node.setPointerCapture(now.pointer);
    if (now.thumb !== null) focusByHand(inputs.current[now.thumb]);
    follow(now, x);
  };
  const settle = () => {
    if (moves.settle()) moment('select');
  };
  const release = (event: PointerEvent<HTMLElement>, canceled: boolean) => {
    const now = grab.current;
    if (now?.pointer !== event.pointerId) return;
    // Dokunup bırakmak da topuzu oraya getirir.
    if (!now.active && !canceled) begin(now, event.currentTarget, event.clientX);
    grab.current = null;
    if (canceled) moves.cancel();
    else settle();
    setHeld(null);
    setSettling(true);
  };

  return (
    <div ref={useFormField(onReset, [ref])} id={id} role={names && 'group'} aria-labelledby={names && `${root}label`} className={cx('ds-slider', 'ds-wide', className)} data-size={size} data-disabled={disabled || undefined} data-testid={testID}>
      <div className="ds-slider__head">
        {names ? (
          <span id={`${root}label`} className="ds-slider__label">
            {label}
          </span>
        ) : (
          <label htmlFor={`${root}0`} className="ds-slider__label">
            {label}
          </label>
        )}
        <span className="ds-slider__value" aria-hidden="true">
          {text}
        </span>
      </div>
      <div
        ref={lane}
        className="ds-slider__lane"
        data-moving={held ? 'drag' : settling ? 'settle' : undefined}
        style={{ '--_start': start, '--_end': end } as CSSProperties}
        // Odağı topuz alır, yazı seçilmez.
        onMouseDown={(event) => event.preventDefault()}
        onPointerDown={(event) => {
          if (disabled || grab.current || event.button !== 0) return;
          const { from, length, reach } = measure();
          const at = (event.clientX - from) / length;
          const near = values.length > 1 ? nearestThumb([ratios[0]!, ratios[1]!], at) : 0;
          const offset = event.clientX - (from + ratios[near]! * length);
          const onThumb = Math.abs(offset) <= reach;
          const now: Grab = { pointer: event.pointerId, x: event.clientX, offset: onThumb ? offset : 0, thumb: onThumb && values.length > 1 && ratios[0] === ratios[1] ? null : near, active: false };
          grab.current = now;
          // Parmak yalnızca sayfayı kaydırıyor olabilir: yönü belli olana kadar değer değişmez.
          if (event.pointerType !== 'touch') begin(now, event.currentTarget, event.clientX);
        }}
        onPointerMove={(event) => {
          const now = grab.current;
          if (now?.pointer !== event.pointerId) return;
          if (now.active) follow(now, event.clientX);
          else if (Math.abs(event.clientX - now.x) >= START) begin(now, event.currentTarget, event.clientX);
        }}
        onPointerUp={(event) => release(event, false)}
        onPointerCancel={(event) => release(event, true)}
      >
        <span className="ds-slider__track">
          {names ? (
            <span className="ds-slider__window">
              <span className="ds-slider__fill" />
            </span>
          ) : (
            <span className="ds-slider__fill" />
          )}
        </span>
        {notches.map((at) => (
          <span key={at} className="ds-slider__notch" data-full={(at >= start && at <= end) || undefined} style={{ '--_at': at } as CSSProperties} />
        ))}
        {values.map((value, index) => (
          <Thumb
            // Topuzların sayısı ve sırası değişmez.
            key={index}
            id={`${root}${index}`}
            attach={(node) => {
              inputs.current[index] = node;
            }}
            name={name}
            form={form}
            label={names?.[index]}
            value={value}
            text={format(value)}
            limits={{ ...limits, min: values[index - 1] ?? limits.min, max: values[index + 1] ?? limits.max }}
            ratio={ratios[index]!}
            held={held?.thumb === index}
            disabled={disabled}
            onMove={(next) => {
              setSettling(false);
              if (moves.move(index, next) && notches.length > 0) moment('step');
            }}
            onSettle={settle}
          />
        ))}
      </div>
    </div>
  );
}

interface ThumbProps extends Pick<WebFieldProps, 'name' | 'form'> {
  id: string;
  attach: (node: HTMLInputElement | null) => void;
  label: string | undefined;
  value: number;
  text: string;
  limits: SliderLimits;
  ratio: number;
  held: boolean;
  disabled: boolean;
  onMove: (value: number) => void;
  onSettle: () => void;
}

function Thumb({ id, attach, name, form, label, value, text, limits: { min, max, step = 1 }, ratio, held, disabled, onMove, onSettle }: ThumbProps) {
  const input = useRef<HTMLInputElement>(null);
  const typing = useRef(false);
  const settle = useEffectEvent(onSettle);
  useEffect(() => {
    const node = input.current;
    // Ekran okuyucunun kendi komutu tuş olayı vermez, yalnızca `change` verir.
    const changed = () => typing.current || settle();
    node?.addEventListener('change', changed);
    return () => node?.removeEventListener('change', changed);
  }, []);
  const release = () => {
    typing.current = false;
    onSettle();
  };
  const place = { '--_at': ratio } as CSSProperties;
  return (
    <>
      <input
        ref={(node) => {
          input.current = node;
          attach(node);
        }}
        id={id}
        type="range"
        name={name}
        form={form}
        className="ds-slider__input"
        style={place}
        min={min}
        max={max}
        step={step}
        value={value}
        disabled={disabled}
        aria-label={label}
        aria-valuetext={text}
        onChange={(event) => onMove(event.target.valueAsNumber)}
        onKeyDown={(event) => {
          typing.current = true;
          event.currentTarget.dataset.by = 'keys';
        }}
        onKeyUp={release}
        onBlur={(event) => {
          delete event.currentTarget.dataset.by;
          release();
        }}
      />
      <span className="ds-slider__rail" data-held={held || undefined} style={place}>
        <span className="ds-slider__thumb" />
      </span>
    </>
  );
}
