import { loadScene, loadWord, type SceneName, type WordName } from '@tofygo/art';
import type { ImageRatio, ImageSource } from '@tofygo/core';
import type { CSSProperties } from 'react';
import { Image } from '../Image/Image.tsx';
import { SvgArt } from './SvgArt.tsx';

export interface PictureProps {
  /** Uygulamanın görseli. Öbür ikisinden önce gelir. */
  source?: ImageSource | undefined;
  word?: WordName | undefined;
  scene?: SceneName | undefined;
  alt: string;
  ratio: ImageRatio;
  corner: 'inner' | 'card';
}

/** Sorunun görseli: uygulamanın dosyası ya da markanın çizimi, aynı çerçevede. LearningImage ve ProcessFrames bunu çizer. */
export function Picture({ source, word, scene, alt, ratio, corner }: PictureProps) {
  if (source !== undefined || !(word ?? scene)) return <Image source={source ?? ''} alt={alt} ratio={ratio} corner={corner} />;
  return (
    <span className="tg-picture" data-corner={corner} data-kind={word ? 'word' : 'scene'} style={{ '--_ratio': ratio.replace(':', '/') } as CSSProperties}>
      <SvgArt className="tg-picture__art" name={word ?? scene!} load={() => (word ? loadWord(word) : loadScene(scene!))} label={alt} />
    </span>
  );
}
