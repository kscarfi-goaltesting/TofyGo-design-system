import { isValidElement, type ReactNode } from 'react';
import { AlertTexts, commonTexts, useMessages, type MessageTone } from '@tofygo/core';
import { CheckCircleIcon, CloseIcon, InfoIcon, NotYetIcon, WarningIcon, type IconData } from '@tofygo/icons';
import { Icon } from '../Icon/Icon.tsx';
import { IconButton } from '../IconButton/IconButton.tsx';
import { useTofy } from '../TofyProvider/context.ts';

export type NoticeTone = MessageTone | 'neutral';

const icons: Partial<Record<NoticeTone, IconData>> = { info: InfoIcon, correct: CheckCircleIcon, 'not-yet': NotYetIcon, critical: WarningIcon };

export interface NoticeProps {
  tone: NoticeTone;
  icon?: IconData | undefined;
  title: string;
  /** Kutunun adı başlıktan geliyorsa. */
  titleId?: string | undefined;
  children?: ReactNode;
  action?: ReactNode;
  onClose?: (() => void) | undefined;
}

/** Alert, Banner ve Toast'un ortak satırı. Zemini, köşesi ve yeri bileşenin kendisinindir. */
export function Notice({ tone, icon = icons[tone], title, titleId, children, action, onClose }: NoticeProps) {
  const messages = useMessages(AlertTexts);
  const common = useMessages(commonTexts);
  const { theme } = useTofy();
  return (
    <div className="tg-notice" data-icon={icon && ''} data-theme={theme}>
      <div className="tg-notice__main">
        <div className="tg-notice__body">
          {icon && (
            <span className="tg-notice__icon" data-tone={tone} data-lit={tone === 'correct' || tone === 'not-yet' || undefined}>
              <Icon icon={icon} tone="inherit" />
            </span>
          )}
          <div className="tg-notice__text">
            <p id={titleId} className="tg-notice__title">
              {tone !== 'neutral' && <span className="tg-hidden">{messages[tone]}: </span>}
              <span>{title}</span>
            </p>
            {children && <div className="tg-notice__description">{children}</div>}
          </div>
        </div>
        {action && <div className="tg-notice__action">{action}</div>}
      </div>
      {onClose && <IconButton icon={CloseIcon} label={common.close} size="sm" onPress={onClose} />}
    </div>
  );
}

/** Haberin ekran okuyucuya söylenen hâli: "Done: Report saved. Open it from the class page." */
export function useNoticeText(tone: NoticeTone, title: string, details?: ReactNode): string {
  const messages = useMessages(AlertTexts);
  const start = tone === 'neutral' ? title : `${messages[tone]}: ${title}`;
  const rest = textOf(details).trim();
  return rest ? `${start}${/[.!?…]$/.test(start) ? '' : '.'} ${rest}` : start;
}

/** Çizilen parçaların içindeki yazı. */
const textOf = (node: ReactNode): string => {
  if (typeof node === 'string' || typeof node === 'number') return String(node);
  if (Array.isArray(node)) return node.map(textOf).join('');
  return isValidElement<{ children?: ReactNode }>(node) ? textOf(node.props.children) : '';
};
