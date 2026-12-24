import type { LearningImageProps as CoreLearningImageProps } from '@tofygo/core';
import { cx } from '../internal/cx.ts';
import { Picture } from '../internal/picture.tsx';
import type { WebProps } from '../internal/web-props.ts';

export interface LearningImageProps extends CoreLearningImageProps, WebProps<HTMLElement> {}

export function LearningImage({ source, word, scene, alt, caption, ratio = scene ? '16:9' : '4:3', size = 'lg', testID, className, id, ref }: LearningImageProps) {
  return (
    <figure ref={ref} id={id} className={cx('tg-learning-image', className)} data-size={size} data-testid={testID}>
      <Picture source={source} word={word} scene={scene} alt={alt} ratio={ratio} corner="card" />
      {caption && (
        <figcaption className="tg-learning-image__caption" lang="en">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
