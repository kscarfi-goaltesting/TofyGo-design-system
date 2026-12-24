import { useId, useState, type CSSProperties, type MouseEvent } from 'react';
import { loadScene, sceneAspectRatio } from '@tofygo/art';
import { HiddenObjectTexts, sceneHit, useHiddenObjects, useMessages, type HiddenObjectProps as CoreHiddenObjectProps, type HiddenObjectTarget } from '@tofygo/core';
import { CheckIcon, LightbulbIcon, SearchIcon } from '@tofygo/icons';
import { Icon } from '../Icon/Icon.tsx';
import { useEffects } from '../TofyProvider/context.ts';
import { TofyStage } from '../TofyStage/TofyStage.tsx';
import { cx } from '../internal/cx.ts';
import { PawGlyph } from '../internal/paw.tsx';
import { usePress } from '../internal/press.ts';
import { SvgArt } from '../internal/SvgArt.tsx';
import { withWord } from '../internal/spoken.tsx';
import type { WebProps } from '../internal/web-props.ts';

export interface HiddenObjectProps extends CoreHiddenObjectProps, WebProps<HTMLDivElement> {}

interface ItemProps {
  text: string;
  /** Okuyucunun duyduğu cümle. Verilmezse ad kelimenin kendisidir. */
  say?: ((object: string) => string) | undefined;
  status: 'hidden' | 'target' | 'hint' | 'found';
  onPress: () => void;
}

function Item({ text, say, status, onPress }: ItemProps) {
  const nameId = useId();
  const { props } = usePress({ onPress, inactive: status === 'found', sound: status === 'hint' ? null : status === 'target' ? 'hint' : 'select' });
  return (
    <li>
      <button {...props} type="button" className="tg-hidden-object__item tg-press" data-status={status} data-lit={status === 'hint' || status === 'found' || undefined} lang={say ? undefined : 'en'} aria-labelledby={say && nameId} aria-current={status === 'target' || status === 'hint' || undefined} aria-disabled={status === 'found' || undefined}>
        <span className="tg-state" data-visible={status === 'hidden' ? undefined : true} />
        <Icon icon={status === 'found' ? CheckIcon : status === 'hint' ? LightbulbIcon : SearchIcon} tone="inherit" />
        <span lang="en">{text}</span>
      </button>
      {say && (
        <span id={nameId} hidden>
          {withWord(say, text)}
        </span>
      )}
    </li>
  );
}

const percent = (part: number) => `${part * 100}%`;
/** Ortası `at` olan parça, sahnenin kenarından taşmadan. */
const within = (at: number, size: number) => `clamp(max(${percent(size)}, var(--_touch)) / 2 + var(--_edge), ${percent(at)}, 100% - max(${percent(size)}, var(--_touch)) / 2 - var(--_edge))`;
/** Yeri ve boyu sahneye göre. Küçük nesnenin halkası dokunma alanı kadardır. */
const spot = ({ x, y, width, height }: HiddenObjectTarget): CSSProperties => ({ left: within(x + width / 2, width), top: within(y + height / 2, height), width: percent(width), height: percent(height) });

export function HiddenObject({ label, scene, source, alt, objects, onFound, onDone, testID, className, id, ref }: HiddenObjectProps) {
  const messages = useMessages(HiddenObjectTexts);
  const effects = useEffects();
  /** Az önce bulunan nesne: cümlesi ve Tofy o bitene kadar durur. */
  const [cheer, setCheer] = useState<string | null>(null);
  const [trace, setTrace] = useState<{ key: number; x: number; y: number } | null>(null);
  const textOf = (object: string | null) => objects.find((item) => item.id === object)?.text ?? '';
  const game = useHiddenObjects({
    ids: objects.map((object) => object.id),
    onFound: (object) => {
      effects.sound('object-found');
      effects.haptic('correct');
      setCheer(object);
      onFound?.(object);
    },
    onDone,
  });
  const { target, hinted, done } = game;

  const touch = (event: MouseEvent<HTMLElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    const [x, y] = [event.clientX - box.x, event.clientY - box.y];
    const styles = getComputedStyle(event.currentTarget);
    const read = (name: string) => parseFloat(styles.getPropertyValue(name));
    const hit = sceneHit(objects, { x, y }, { width: box.width, height: box.height, touch: read('--_touch'), edge: read('--_edge') });
    if (hit === undefined) setTrace((held) => ({ key: (held?.key ?? 0) + 1, x: x / box.width, y: y / box.height }));
    game.tap(hit);
  };

  const about = cheer ?? target;
  const tell = cheer ? messages.found : done ? () => messages.done : hinted === target ? messages.hint : messages.find;
  return (
    <div ref={ref} id={id} className={cx('tg-hidden-object', className)} role="group" aria-label={label} data-testid={testID}>
      {/* Sahneye parmakla ve fareyle dokunulur. Klavye ve ekran okuyucu aynı işi alttaki listeden yapar. */}
      <div className="tg-hidden-object__scene" style={{ aspectRatio: sceneAspectRatio }} onClick={touch}>
        {source !== undefined ? <img className="tg-hidden-object__picture" src={String(source)} alt={alt} draggable={false} /> : scene && <SvgArt className="tg-hidden-object__picture" name={scene} load={() => loadScene(scene)} label={alt} />}
        {objects.map((object) => {
          const status = game.status(object.id);
          return (
            status !== 'hidden' && (
              <span key={object.id + status} className="tg-hidden-object__spot" data-status={status} style={spot(object)}>
                <span className="tg-hidden-object__ring" />
                {status === 'found' && (
                  <span className="tg-hidden-object__mark">
                    <Icon icon={CheckIcon} size="sm" tone="inherit" />
                  </span>
                )}
              </span>
            )
          );
        })}
        {trace && (
          <span key={trace.key} className="tg-hidden-object__trace" style={{ left: percent(trace.x), top: percent(trace.y) }}>
            <PawGlyph flat />
          </span>
        )}
      </div>
      <div className="tg-hidden-object__stage">
        <div className="tg-hidden-object__words">
          <p className="tg-hidden-object__line" role="status">
            <span key={tell(textOf(about))}>{withWord(tell, textOf(about))}</span>
          </p>
          {!done && <p className="tg-hidden-object__remaining">{messages.remaining(game.remaining)}</p>}
        </div>
        {(cheer !== null || done) && <TofyStage size="sm" motion="found" playKey={game.found.length} alt="" onEnd={() => setCheer(null)} />}
      </div>
      <ul className="tg-hidden-object__list" role="list" aria-label={messages.list}>
        {objects.map((object) => {
          const held = game.status(object.id);
          const status = held === 'hidden' && object.id === target ? 'target' : held;
          return (
            <Item
              key={object.id}
              text={object.text}
              say={status === 'found' ? messages.found : status === 'hint' ? messages.hint : undefined}
              status={status}
              onPress={() => (status === 'hint' ? game.tap(object.id) : status === 'target' ? game.hint() : game.aim(object.id))}
            />
          );
        })}
      </ul>
    </div>
  );
}
