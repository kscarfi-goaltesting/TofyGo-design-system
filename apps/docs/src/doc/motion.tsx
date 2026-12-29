import { Suspense, useEffect, useId, useMemo, useRef, useState } from 'react';
import { Button, SegmentedControl } from '@ds/react';
import { RetryIcon } from '@ds/icons';
import { getTokens, type Bezier, type Motion } from '@ds/tokens/native';
import type { ComponentDoc } from '../doc.ts';
import { CodeText, CopyButton } from './code.tsx';
import type { TokenMeta } from './data.ts';
import { momentCode, nativeSetup, noCode, split } from './motion-code.ts';
import { RecipeCode } from './recipe.tsx';
import { speeds, useSlowMotion } from './slow.ts';
import { More } from './more.tsx';
import { Phone } from './stage.tsx';
import { LiveView, type LiveStory } from './story.tsx';
import { Dotted, plainCode } from './tables.tsx';
import { useWide } from './wide.ts';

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
              <Dotted id={id} />
              <span className="doc-timeline__value">{typeof token?.value === 'string' ? token.value : ''}</span>
              <span className="doc-timeline__note">{plainCode(token?.description ?? '')}</span>
            </li>
          );
        return (
          <li key={id} className="doc-timeline__row">
            <Dotted id={id} />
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

/** Zaman çizgilerinin açık geldiği en dar yer. Telefonda anlar alt alta kısa okunur, süreleri açılır. */
const timelines = 560;

/** Geçişten önce ilk ekranın göründüğü süre, ms. */
const lead = 600;

/** Hareket bölümü: oynat, yavaşlat, eğriyi ve süreyi gör, kodu kopyala. Anların kendi hikâyesi varsa oynayacak an seçilir. */
export function MotionLab({ component, doc, find, audience, tokens, phone, native = true }: { component: string; doc: ComponentDoc['motion']; find: (story: string | undefined) => LiveStory; audience: 'child' | 'adult'; tokens: TokenMeta[]; phone?: boolean | undefined; native?: boolean | undefined }) {
  const [turn, setTurn] = useState(0);
  const [speed, setSpeed] = useState('1');
  const scenes = doc.moments.filter((moment) => moment.story);
  const [picked, setPicked] = useState(0);
  const story = find(scenes[picked]?.story ?? doc.story);
  const group = useId();
  const stage = useRef<HTMLDivElement>(null);
  // Geçişi sahnedeki dolu buton başlatır, okurun yerine ona basılır. Sahne o an kapalıdır: odak okurun bastığı yerde kalır.
  const acts = scenes.length > 0;
  useEffect(() => {
    const view = stage.current!;
    if (!acts || turn === 0) return;
    view.inert = true;
    const press = window.setTimeout(() => view.querySelector<HTMLElement>('.ds-button[data-variant="primary"]:not(:disabled)')?.click(), lead);
    const open = window.setTimeout(() => (view.inert = false), lead + 200);
    return () => [press, open].forEach((timer) => window.clearTimeout(timer));
  }, [acts, turn]);
  const wide = useWide(stage, timelines);
  useSlowMotion(stage, Number(speed));
  const meta = useMemo(() => new Map(tokens.map((token) => [token.id, token])), [tokens]);
  const motions = doc.moments.flatMap((moment) => moment.tokens).map((id) => tokenValue(id, audience)).filter(isMotion);
  const scale = Math.max(100, ...motions.map((motion) => motion.delay + motion.duration));
  const codes = doc.moments.map((moment) => momentCode(component, moment));
  const nativeLines = codes.map((code) => code?.native).filter(Boolean).join('\n');
  return (
    <div className="doc-motion">
      <div className="doc-motion__stage">
        <div className="doc-stage__bar">
          {acts && (
            <fieldset className="doc-chips" aria-label="Oynayacak an">
              {scenes.map(({ when }, index) => (
                <label key={when}>
                  <input
                    type="radio"
                    name={group}
                    checked={picked === index}
                    onChange={() => {
                      setPicked(index);
                      setTurn((count) => count + 1);
                    }}
                  />
                  <span>{plainCode(when)}</span>
                </label>
              ))}
            </fieldset>
          )}
          <Button size="sm" variant="secondary" icon={RetryIcon} onPress={() => setTurn((count) => count + 1)}>
            Yeniden oynat
          </Button>
          {!phone && <SegmentedControl label="Hız" hideLabel size="sm" value={speed} onChange={setSpeed} options={speeds} />}
        </div>
        <div className="doc-motion__view" ref={stage} key={turn} style={{ maxInlineSize: story.width }}>
          {phone ? <Phone id={story.id} audience={audience} title={story.key} /> : <LiveView story={story} audience={audience} />}
        </div>
      </div>
      <ol className="doc-motion__moments">
        {doc.moments.map((moment, index) => {
          const timeline = <Timeline tokens={moment.tokens} scale={scale} meta={meta} audience={audience} />;
          const code = codes[index] ? <MomentLines code={codes[index]} web={!phone} native={native} /> : null;
          const none = !code && <p className="doc-timeline__note doc-motion__none">{noCode(moment)}</p>;
          return (
            <li key={moment.when} className="doc-motion__moment">
              <h3 className="doc-h4">{plainCode(moment.when)}</h3>
              <p>{plainCode(moment.what)}</p>
              {wide ? (
                <>
                  {timeline}
                  {code ? <More title="Kodu">{code}</More> : none}
                </>
              ) : (
                <More title={code ? 'Süresi ve kodu' : 'Süresi'}>
                  <div className="doc-stacked">
                    {timeline}
                    {code ?? none}
                  </div>
                </More>
              )}
            </li>
          );
        })}
      </ol>
      {native && nativeLines && (
        <More title="Native kodunun başı, bir kez">
          <Snippet title="Dosyanın başı" text={nativeSetup(nativeLines)} />
        </More>
      )}
    </div>
  );
}

/** Anın kopyalanan satırları, bileşenin bulunduğu platformlarda. Birkaç satıra sığmayan hareketin altında tarifin kodu durur. */
function MomentLines({ code, web, native }: { code: NonNullable<ReturnType<typeof momentCode>>; web: boolean; native: boolean }) {
  const { css, jsx } = split(code.web);
  const shown = [...(web ? [{ title: 'CSS', text: css }, { title: 'React', text: jsx }] : []), ...(native ? [{ title: 'React Native', text: code.native }] : [])];
  return (
    <div className="doc-stacked">
      {shown.map(({ title, text }) => text && <Snippet key={title} title={title} text={text} />)}
      {code.recipe && (
        <Suspense fallback={null}>
          <RecipeCode id={code.recipe} web={web} native={native} />
        </Suspense>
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
      <CodeText text={text} />
    </div>
  );
}
