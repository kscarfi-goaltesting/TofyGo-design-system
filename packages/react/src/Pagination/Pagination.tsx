import { PaginationTexts, useMessages, usePagination, type PaginationProps as CorePaginationProps } from '@tofygo/core';
import { ChevronLeftIcon, ChevronRightIcon } from '@tofygo/icons';
import { IconButton } from '../IconButton/IconButton.tsx';
import { cx } from '../internal/cx.ts';
import { useDisabled } from '../internal/disabled.ts';
import { usePress } from '../internal/press.ts';
import type { WebProps } from '../internal/web-props.ts';

export interface PaginationProps extends CorePaginationProps, WebProps<HTMLElement> {}

export function Pagination({ label, page, pageCount: given, onChange, size = 'md', disabled: off, testID, className, id, ref }: PaginationProps) {
  const disabled = useDisabled(off);
  const messages = useMessages(PaginationTexts);
  const pages = usePagination({ page, pageCount: given, onPageChange: onChange });
  const { pageCount } = pages;
  // Tek sayfada gidilecek yer yoktur.
  if (pageCount <= 1) return null;
  return (
    <nav ref={ref} id={id} aria-label={messages.label(label)} className={cx('tg-pagination', className)} data-size={size} data-testid={testID}>
      <div className="tg-pagination__row">
        <IconButton icon={ChevronLeftIcon} label={messages.previous} size={size} disabled={disabled || !pages.canPrevious} onPress={pages.previous} />
        <ol className="tg-pagination__pages">
          {pages.items.map((item) => (
            <li key={item} className="tg-pagination__item" aria-hidden={typeof item === 'string' || undefined}>
              {typeof item === 'string' ? <span className="tg-pagination__gap">…</span> : <Page page={item} current={item === pages.page} disabled={disabled} onPress={() => pages.go(item)} />}
            </li>
          ))}
        </ol>
        <span className="tg-pagination__short" aria-hidden="true">
          {messages.short(pages.page, pageCount)}
        </span>
        <IconButton icon={ChevronRightIcon} label={messages.next} size={size} disabled={disabled || !pages.canNext} onPress={pages.next} />
      </div>
      <span className="tg-hidden" role="status">
        {messages.current(pages.page, pageCount)}
      </span>
    </nav>
  );
}

function Page({ page, current, disabled, onPress }: { page: number; current: boolean; disabled: boolean; onPress: () => void }) {
  const messages = useMessages(PaginationTexts);
  const { props } = usePress({ onPress, inactive: disabled || current });
  return (
    <button {...props} type="button" className="tg-pagination__page tg-press" aria-label={messages.page(page)} aria-current={current ? 'page' : undefined} aria-disabled={disabled || undefined} data-disabled={disabled || undefined}>
      <span className="tg-state" data-visible={current || undefined} />
      {page}
    </button>
  );
}
