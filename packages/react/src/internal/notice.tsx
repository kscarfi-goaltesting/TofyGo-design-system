import { isValidElement, type ReactNode } from 'react';
import { AlertTexts, commonTexts, useMessages, type MessageTone, type MessageVariant } from '@ds/core';
import { CheckCircleIcon, CloseIcon, InfoIcon, NotYetIcon, WarningIcon, type IconData } from '@ds/icons';
import { Icon } from '../Icon/Icon.tsx';
import { IconButton } from '../IconButton/IconButton.tsx';
import { useApp } from '../AppProvider/context.ts';
import { useAdultOnly } from './adult-only.ts';

export type NoticeTone = MessageTone | 'neutral';

const icons: Partial<Record<NoticeTone, IconData>> = { info: InfoIcon, correct: CheckCircleIcon, 'not-yet': NotYetIcon, danger: WarningIcon };

/** Sonucun zemini her temada ışıklıdır: koyu temada da açık temanın renklerini taşır. */
const isResult = (tone: NoticeTone) => tone === 'correct' || tone === 'not-yet';

/** Kutunun rengi. `danger` her zaman renklidir, öbürleri istenince. Kutu bu özellikleri kendi köküne yayar. */
export function tintOf(tone: NoticeTone, variant: MessageVariant = 'neutral') {
  const tint = tone === 'danger' || (variant === 'tinted' && tone !== 'neutral') ? tone : undefined;
  return { 'data-tint': tint, 'data-lit': (tint && isResult(tint)) || undefined };
}

export interface NoticeProps {
  tone: NoticeTone;
  variant?: MessageVariant | undefined;
  icon?: IconData | undefined;
  title: string;
  /** Kutunun adı başlıktan geliyorsa. */
  titleId?: string | undefined;
  children?: ReactNode;
  action?: ReactNode;
  onClose?: (() => void) | undefined;
}

/** Alert, Banner ve Toast'un ortak satırı. Zemini, köşesi ve yeri bileşenin kendisinindir. */
export function Notice({ tone, variant, icon = icons[tone], title, titleId, children, action, onClose }: NoticeProps) {
  const messages = useMessages(AlertTexts);
  const common = useMessages(commonTexts);
  const { theme } = useApp();
  useAdultOnly('danger', tone === 'danger');
  const box = tintOf(tone, variant);
  return (
    <div className="ds-notice" data-icon={icon && ''} data-tone={tone} data-tint={box['data-tint']} data-theme={box['data-lit'] ? 'light' : theme}>
      <div className="ds-notice__main">
        <div className="ds-notice__body">
          {icon && (
            <span className="ds-notice__icon" data-tone={tone} data-lit={isResult(tone) || undefined}>
              <Icon icon={icon} tone="inherit" />
            </span>
          )}
          <div className="ds-notice__text">
            <p id={titleId} className="ds-notice__title">
              {tone !== 'neutral' && <span className="ds-hidden">{messages[tone]}: </span>}
              <span>{title}</span>
            </p>
            {children && <div className="ds-notice__description">{children}</div>}
          </div>
        </div>
        {action && <div className="ds-notice__action">{action}</div>}
      </div>
      {onClose && (
        <div className="ds-notice__close">
          <IconButton icon={CloseIcon} label={common.close} size="sm" onPress={onClose} />
        </div>
      )}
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
