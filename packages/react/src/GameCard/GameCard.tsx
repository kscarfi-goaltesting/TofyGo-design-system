import type { ReactNode } from 'react';
import { loadWord } from '@tofygo/art';
import { GameCardTexts, titleLetterWidth, useMessages, warnOnce, type GameCardProps as CoreGameCardProps } from '@tofygo/core';
import { Icon } from '../Icon/Icon.tsx';
import { useTofy } from '../TofyProvider/context.ts';
import { cx } from '../internal/cx.ts';
import { isOutside, linkClick } from '../internal/link.ts';
import { usePress } from '../internal/press.ts';
import { SvgArt } from '../internal/SvgArt.tsx';
import type { WebProps } from '../internal/web-props.ts';
import { Whole } from '../internal/whole.tsx';
import { FaceBadge, FacePaw } from '../internal/word-face.tsx';

export interface GameCardProps extends CoreGameCardProps, WebProps {}

export function GameCard({ title, description, icon, word, color = 1, done, onPress, href, size = 'md', testID, className, id, ref }: GameCardProps) {
  const messages = useMessages(GameCardTexts);
  const { audience } = useTofy();
  const { props, presses } = usePress<HTMLElement>({ onPress, ref, id });
  const blocked = audience === 'child' && isOutside(href);
  if (blocked) warnOnce(`link:${href}`, `Çocuk ekranında dış bağlantı açılmaz, kart basılmaz çizildi: ${href}.`);
  const Tag = href !== undefined && !blocked ? 'a' : onPress ? 'button' : 'div';
  const open = Tag !== 'div';
  const art: ReactNode = word ? <SvgArt name={word} load={() => loadWord(word)} className="tg-game-card__drawing" /> : icon && <Icon icon={icon} size="lg" tone="inherit" />;
  const root = {
    className: cx('tg-game-card', open && 'tg-press', className),
    'data-size': size,
    'data-color': color,
    'data-waiting': !open || undefined,
    // Oyun kartı koyu temada da ışıklıdır; sırası gelmemiş olan sakin kalır.
    'data-lit': open || undefined,
    'data-testid': testID,
  };
  const inside = (
    <>
      <span className="tg-game-card__stage" data-art={word ? 'drawing' : icon && 'icon'}>
        <FacePaw corner={size === 'lg' ? 'bottom' : 'top'} />
        {art && (
          <span className="tg-game-card__art" data-lag={presses > 0 ? (presses % 2) + 1 : undefined}>
            {art}
          </span>
        )}
      </span>
      <span className="tg-game-card__text">
        <span className="tg-game-card__title">
          <Whole letter={titleLetterWidth}>{title}</Whole>
        </span>
        {description && <span className="tg-game-card__description">{description}</span>}
        {done && <span className="tg-hidden">({messages.done})</span>}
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
