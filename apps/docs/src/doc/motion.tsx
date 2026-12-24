import { useEffect, useMemo, useRef, useState, type RefObject } from 'react';
import { Button, SegmentedControl } from '@tofygo/react';
import { RetryIcon } from '@tofygo/icons';
import { getTokens, type Bezier, type Motion } from '@tofygo/tokens/native';
import type { ComponentDoc } from '../doc.ts';
import { CopyButton } from './code.tsx';
import type { TokenMeta } from './data.ts';
import { Phone } from './stage.tsx';
import { LiveView, type LiveStory } from './story.tsx';

export const speeds = [
  { value: '1', label: 'Gerçek hız' },
  { value: '0.25', label: '¼' },
  { value: '0.1', label: '1/10' },
];

/** Kaptaki bütün hareketleri yavaşlatır. Sonradan başlayanlar da yakalanır. */
export function useSlowMotion(box: RefObject<HTMLElement | null>, speed: number): void {
  useEffect(() => {
    let frame = 0;
    const apply = () => {
      for (const animation of document.getAnimations()) {
        const target = (animation.effect as KeyframeEffect | null)?.target;
        if (target && box.current?.contains(target) && animation.playbackRate !== speed) animation.updatePlaybackRate(speed);
      }
      // eslint-disable-next-line tofygo/motion-properties -- Döngü bir şeyi oynatmaz, yeni başlayan hareketleri yavaşlatır.
      if (speed !== 1) frame = requestAnimationFrame(apply);
    };
    apply();
    return () => cancelAnimationFrame(frame);
  }, [box, speed]);
}

/** Token adından değer: `motion.press-in` → `{ duration, delay, easing }`. */
const camel = (name: string) => name.replace(/-(\w)/g, (_, letter: string) => letter.toUpperCase());
export function tokenValue(id: string, audience: 'child' | 'adult' = 'child'): unknown {
  return id.split('.').reduce<unknown>((value, key) => (value as Record<string, unknown> | undefined)?.[camel(key)], getTokens({ audience }));
}
export const isMotion = (value: unknown): value is Motion => typeof value === 'object' && value !== null && 'easing' in value;

/** Eğrinin kendisi: yatay zaman, dikey ilerleme. */
export function Curve({ easing, size = 40 }: { easing: Bezier; size?: number }) {
  const [x1, y1, x2, y2] = easing;
  const pad = size * 0.2;
  const inner = size - pad * 2;
  const px = (x: number) => pad + x * inner;
  const py = (y: number) => size - pad - y * inner;
  return (
    <svg className="doc-curve" width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden="true">
      <path className="doc-curve__axis" d={`M${px(0)} ${py(0)}H${px(1)}M${px(0)} ${py(1)}H${px(1)}`} />
      <path className="doc-curve__line" d={`M${px(0)} ${py(0)}C${px(x1)} ${py(y1)} ${px(x2)} ${py(y2)} ${px(1)} ${py(1)}`} />
    </svg>
  );
}

/** Token'ların zaman çizgisi. Bütün anlar aynı ölçekle çizilir ki süreler karşılaştırılabilsin. */
function Timeline({ tokens, scale, meta, audience }: { tokens: string[]; scale: number; meta: Map<string, TokenMeta>; audience: 'child' | 'adult' }) {
  return (
    <ul className="doc-timeline">
      {tokens.map((id) => {
        const value = tokenValue(id, audience);
        const token = meta.get(id);
        if (!isMotion(value))
          return (
            <li key={id} className="doc-timeline__row">
              <code className="doc-code">{id}</code>
              <span className="doc-timeline__value">{typeof token?.value === 'string' ? token.value : ''}</span>
              <span className="doc-timeline__note">{token?.description}</span>
            </li>
          );
        return (
          <li key={id} className="doc-timeline__row">
            <code className="doc-code">{id}</code>
            <span className="doc-timeline__value">{typeof token?.value === 'string' ? token.value : ''}</span>
            <span className="doc-timeline__track" aria-hidden="true">
              <span className="doc-timeline__bar" style={{ insetInlineStart: `${(value.delay / scale) * 100}%`, inlineSize: `${Math.max(1, (value.duration / scale) * 100)}%` }} />
            </span>
            <Curve easing={value.easing} />
          </li>
        );
      })}
    </ul>
  );
}

/** Hareket bölümü: oynat, yavaşlat, eğriyi ve süreyi gör, kodu kopyala. */
export function MotionLab({ doc, story, audience, tokens, phone }: { doc: ComponentDoc['motion']; story: LiveStory; audience: 'child' | 'adult'; tokens: TokenMeta[]; phone?: boolean | undefined }) {
  const [turn, setTurn] = useState(0);
  const [speed, setSpeed] = useState('1');
  const stage = useRef<HTMLDivElement>(null);
  useSlowMotion(stage, Number(speed));
  const meta = useMemo(() => new Map(tokens.map((token) => [token.id, token])), [tokens]);
  const motions = doc.moments.flatMap((moment) => moment.tokens).map((id) => tokenValue(id, audience)).filter(isMotion);
  const scale = Math.max(100, ...motions.map((motion) => motion.delay + motion.duration));
  const css = [...new Set(doc.moments.flatMap((moment) => moment.tokens))].filter((id) => id.startsWith('motion.'));
  const web = css.map((id) => `var(${meta.get(id)?.css ?? ''})`).join('\n');
  const native = css.map((id) => `t.${meta.get(id)?.js ?? ''}`).join('\n');
  return (
    <div className="doc-motion">
      <div className="doc-motion__stage">
        <div className="doc-stage__bar">
          <Button size="sm" variant="secondary" icon={RetryIcon} onPress={() => setTurn((count) => count + 1)}>
            Yeniden oynat
          </Button>
          {!phone && <SegmentedControl label="Hız" hideLabel size="sm" value={speed} onChange={setSpeed} options={speeds} />}
        </div>
        <div className="doc-motion__view" ref={stage} key={turn}>
          {phone ? <Phone id={story.id} audience={audience} title={story.key} /> : <LiveView story={story} audience={audience} />}
        </div>
      </div>
      <ol className="doc-motion__moments">
        {doc.moments.map((moment) => (
          <li key={moment.when} className="doc-motion__moment">
            <h4 className="doc-h4">{moment.when}</h4>
            <p>{moment.what}</p>
            <Timeline tokens={moment.tokens} scale={scale} meta={meta} audience={audience} />
          </li>
        ))}
      </ol>
      {css.length > 0 && (
        <div className="doc-pair">
          {!phone && <Snippet title="Web" text={web} />}
          <Snippet title="Native" text={native} />
        </div>
      )}
    </div>
  );
}

export function Snippet({ title, text }: { title: string; text: string }) {
  return (
    <div className="doc-snippet">
      <div className="doc-snippet__head">
        <span>{title}</span>
        <CopyButton text={text} />
      </div>
      <pre>
        <code>{text}</code>
      </pre>
    </div>
  );
}
