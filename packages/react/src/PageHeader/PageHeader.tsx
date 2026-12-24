import { isValidElement } from 'react';
import { commonTexts, useMessages, type PageHeaderProps as CorePageHeaderProps } from '@tofygo/core';
import { ArrowLeftIcon } from '@tofygo/icons';
import { Heading } from '../Heading/Heading.tsx';
import { IconButton, type IconButtonProps } from '../IconButton/IconButton.tsx';
import { cx } from '../internal/cx.ts';
import type { WebProps } from '../internal/web-props.ts';

export interface PageHeaderProps extends CorePageHeaderProps, WebProps {}

export function PageHeader({ title, description, onBack, backLabel, action, size = 'md', testID, className, id, ref }: PageHeaderProps) {
  const messages = useMessages(commonTexts);
  // Zeminsiz ikon butonunun kutusu değil ikonu sayfanın kenarıyla hizalanır, geri okundaki gibi.
  const bare = isValidElement<IconButtonProps>(action) && action.type === IconButton && (action.props.variant ?? 'quiet') === 'quiet';
  return (
    <header ref={ref} id={id} className={cx('tg-page-header', className)} data-size={size} data-testid={testID}>
      {onBack && (
        <span className="tg-page-header__back">
          <IconButton icon={ArrowLeftIcon} label={backLabel ?? messages.back} size="md" sound="back" onPress={onBack} />
        </span>
      )}
      <div className="tg-page-header__text">
        <Heading level={1} size={size === 'lg' ? 'display' : 'title'}>
          {title}
        </Heading>
        {description && <p className="tg-page-header__description">{description}</p>}
      </div>
      {action && <div className="tg-page-header__action" data-bare={bare || undefined}>{action}</div>}
    </header>
  );
}
