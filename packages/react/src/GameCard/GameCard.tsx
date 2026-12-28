import type { ReactNode } from 'react';
import { loadWord } from '@ds/art';
import { GameCardTexts, titleLetterWidth, useMessages, warnOnce, type GameCardProps as CoreGameCardProps } from '@ds/core';
import { Icon } from '../Icon/Icon.tsx';
import { useApp } from '../AppProvider/context.ts';
import { cx } from '../internal/cx.ts';
import { isOutside, linkClick } from '../internal/link.ts';
import { usePress } from '../internal/press.ts';
import { StampShape } from '../internal/stamp-shape.tsx';
import { SvgArt } from '../internal/SvgArt.tsx';
import type { WebProps } from '../internal/web-props.ts';
import { Whole } from '../internal/whole.tsx';
import { FaceBadge } from '../internal/word-face.tsx';

export interface GameCardProps extends CoreGameCardProps, WebProps {}

export function GameCard({ title, description, icon, word, color = 1, done, onPress, href, size = 'md', testID, className, id, ref }: GameCardProps) {
  const messages = useMessages(GameCardTexts);
  const { audience } = useApp();
  const { props, presses } = usePress<HTMLElement>({ onPress, ref, id });
  const blocked = audience === 'child' && isOutside(href);
  if (blocked) warnOnce(`link:${href}`, `Çocuk ekranında dış bağlantı açılmaz, kart basılmaz çizildi: ${href}.`);
  const Tag = href !== undefined && !blocked ? 'a' : onPress ? 'button' : 'div';
  const open = Tag !== 'div';
  // İkon da bir damgadır: markanın damga biçiminde, kartın renginin bir ton yanında durur.
  const art: ReactNode = word ? (
    <SvgArt name={word} load={() => loadWord(word)} className="ds-game-card__drawing" />
  ) : (
    icon && (
      <span className="ds-game-card__tile">
        <StampShape />
        <Icon icon={icon} size={size === 'lg' ? 'lg' : 'md'} tone="inherit" />
      </span>
    )
  );
  const root = {
    className: cx('ds-game-card', open && 'ds-press', className),
    'data-size': size,
    'data-color': color,
    'data-waiting': !open || undefined,
    // Oyun kartı koyu temada da ışıklıdır; sırası gelmemiş olan sakin kalır.
    'data-lit': open || undefined,
    'data-testid': testID,
  };
  const inside = (
    <>
      {art && (
        <span className="ds-game-card__art" data-lag={presses > 0 ? (presses % 2) + 1 : undefined}>
          {art}
        </span>
      )}
      <span className="ds-game-card__text">
        <span className="ds-game-card__title">
          <Whole letter={titleLetterWidth}>{title}</Whole>
        </span>
        {description && <span className="ds-game-card__description">{description}</span>}
        {done && <span className="ds-hidden">({messages.done})</span>}
      </span>
      <FaceBadge status={done ? 'correct' : null} label={messages.done} />
    </>
  );
  if (Tag === 'a')
    return (
      <a {...props} {...root} href={href} onClick={linkClick(onPress !== undefined, props.onClick)}>
        {inside}
      </a>
    );
  if (Tag === 'button')
    return (
      <button {...props} {...root} type="button">
        {inside}
      </button>
    );
  return (
    <div {...root} id={id} ref={ref as React.Ref<HTMLDivElement>}>
      {inside}
    </div>
  );
}
