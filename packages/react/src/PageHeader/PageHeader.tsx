import { isValidElement, useRef } from 'react';
import { hasCharacter } from '@ds/brand';
import { commonTexts, useMessages, type PageHeaderProps as CorePageHeaderProps } from '@ds/core';
import { ArrowLeftIcon } from '@ds/icons';
import { Heading } from '../Heading/Heading.tsx';
import { IconButton, type IconButtonProps } from '../IconButton/IconButton.tsx';
import { cx } from '../internal/cx.ts';
import { usePinnedTop, useStuck } from '../internal/pinned.ts';
import { useMergedRef } from '../internal/refs.ts';
import type { WebProps } from '../internal/web-props.ts';

export interface PageHeaderProps extends CorePageHeaderProps, WebProps {}

/** Yapışınca örtülen yer: başlığın satırı ve iki yanındaki pay. Açıklama gider, sayılmaz. Yan iş alta indiyse 0: şerit onu taşıyamaz, başlık da yapışmaz. */
function stripOf(header: HTMLElement) {
  const style = getComputedStyle(header);
  const px = (value: string) => parseFloat(value) || 0;
  const [line, action] = ['line', 'action'].map((part) => header.querySelector(`.ds-page-header__${part}`)?.getBoundingClientRect());
  if (line && action && action.top >= line.bottom) return 0;
  const pad = px(style.getPropertyValue('--ds-page-header-strip'));
  // Tam sayı: şeridin zemini ile altına yapışan sütun adları aynı piksele oturur, aralarından satır görünmez.
  const strip = Math.round(2 * pad + Math.max(px(style.paddingBlockStart) + (line?.height ?? 0) + px(style.paddingBlockEnd), action?.height ?? 0));
  header.style.setProperty('--_strip', `${strip}px`);
  // Çentikli ekranda şerit saatin altından başlar.
  return strip + Math.max(0, px(style.insetBlockStart) - pad);
}

export function PageHeader({ title, description, onBack, backLabel, action, character, sticky = false, note, size = 'md', testID, className, id, ref }: PageHeaderProps) {
  const messages = useMessages(commonTexts);
  const root = useRef<HTMLElement>(null);
  // Karakter ince şeride sığmaz: onunla duran başlık sayfayla kayar.
  const accompanied = !!character && hasCharacter;
  const sticks = sticky && !accompanied;
  usePinnedTop(root, 'strip', sticks, stripOf);
  const stuck = useStuck(root, sticks);
  // Zeminsiz ikon butonunun kutusu değil ikonu sayfanın kenarıyla hizalanır, geri okundaki gibi.
  const bare = isValidElement<IconButtonProps>(action) && action.type === IconButton && (action.props.variant ?? 'quiet') === 'quiet';
  const heading = (
    <Heading level={1} size={size === 'lg' ? 'display' : 'title'}>
      {title}
    </Heading>
  );
  return (
    <header ref={useMergedRef(root, ref)} id={id} className={cx('ds-page-header', className)} data-size={size} data-sticky={sticks || undefined} data-stuck={stuck || undefined} data-testid={testID}>
      {onBack && (
        <span className="ds-page-header__back">
          <IconButton icon={ArrowLeftIcon} label={backLabel ?? messages.back} size="md" moment="back" onPress={onBack} />
        </span>
      )}
      <div className="ds-page-header__text">
        {sticks ? (
          <div className="ds-page-header__line">
            {heading}
            {note && (
              <span className="ds-page-header__note" aria-hidden="true">
                {note}
              </span>
            )}
          </div>
        ) : (
          heading
        )}
        {description && <p className="ds-page-header__description">{description}</p>}
      </div>
      {action && <div className="ds-page-header__action" data-bare={bare || undefined}>{action}</div>}
      {accompanied && <div className="ds-page-header__character">{character}</div>}
    </header>
  );
}
