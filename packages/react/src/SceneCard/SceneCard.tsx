import { use, type CSSProperties } from 'react';
import { loadNeighbour, loadScene, sceneAspectRatio } from '@ds/art';
import { notchCorner, SceneCardTexts, useMessages, useSceneCard, type SceneCardProps as CoreSceneCardProps } from '@ds/core';
import { AudioButton } from '../AudioButton/AudioButton.tsx';
import { cx } from '../internal/cx.ts';
import { useReducedMotion } from '../internal/reduced-motion.ts';
import { SurfaceContext } from '../internal/surface.ts';
import { SvgArt } from '../internal/SvgArt.tsx';
import { useAudio } from '../internal/use-audio.ts';
import type { WebProps } from '../internal/web-props.ts';
import { Waveform } from '../Waveform/Waveform.tsx';

export interface SceneCardProps extends CoreSceneCardProps, WebProps<HTMLDivElement> {}

/** Sahne kartı doldurur: alçak kartta göğün üstü ve yerin altı, uzun kartta iki yanı eşit kırpılır. */
const cover = (svg: string) => svg.replace('<svg', '<svg preserveAspectRatio="xMidYMid slice"');

/** Oyuğun üstündeki ve yanındaki köşe. Bir piksel, oyuğun resimden taştığı kadardır. */
const corners = [
  { insetBlockEnd: '100%', insetInlineStart: '1px' },
  { insetBlockEnd: '1px', insetInlineStart: '100%' },
];

export function SceneCard({ city, speaker, audio, onListen, playing, alt, size = 'lg', testID, className, id, ref }: SceneCardProps) {
  const messages = useMessages(SceneCardTexts);
  const card = useSceneCard(city, speaker, alt);
  const reduced = useReducedMotion();
  const ground = use(SurfaceContext) ?? 'page';
  const [shared, file] = typeof audio === 'object' ? [audio] : [undefined, audio];
  const own = useAudio(file ?? '');
  const sound = shared ?? (file === undefined ? undefined : own);
  const speaking = playing ?? sound?.playing ?? false;
  const listens = sound !== undefined || onListen !== undefined;
  return (
    <div
      ref={ref}
      id={id}
      className={cx('ds-scene-card ds-wide', className)}
      data-size={size}
      data-testid={testID}
      style={{ '--_ratio': size === 'lg' ? sceneAspectRatio : `var(--ds-scene-card-ratio-${size})`, '--_ground': `var(--ds-tone-${ground}-surface)` } as CSSProperties}
    >
      {card.scene && (
        <div className="ds-scene-card__picture" role="img" aria-label={card.label}>
          <SvgArt name={card.scene} load={() => loadScene(card.scene!).then(cover)} className="ds-scene-card__place" />
          <span className="ds-scene-card__speaker" data-speaking={(speaking && !reduced) || undefined}>
            <span className="ds-scene-card__voice" data-visible={speaking || undefined}>
              <Waveform state={speaking ? 'playing' : 'idle'} tone="inherit" />
            </span>
            {card.speaker && <SvgArt name={card.speaker} load={() => loadNeighbour(card.speaker!)} className="ds-scene-card__person" place={{ aspectRatio: card.shape }} />}
          </span>
          {listens && (
            <span className="ds-scene-card__notch">
              {corners.map((place) => (
                <svg key={place.insetBlockEnd} className="ds-scene-card__corner" style={place} viewBox="0 0 1 1" overflow="visible">
                  <path d={notchCorner} />
                </svg>
              ))}
            </span>
          )}
        </div>
      )}
      {listens && <AudioButton text="" label={messages.listen} source={sound} onPress={onListen} playing={playing} className="ds-scene-card__listen" />}
    </div>
  );
}
