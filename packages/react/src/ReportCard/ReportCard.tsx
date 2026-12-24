import { useId } from 'react';
import { ReportCardTexts, useMessages, type ReportCardProps as CoreReportCardProps } from '@tofygo/core';
import { ChartIcon } from '@tofygo/icons';
import { EmptyState } from '../EmptyState/EmptyState.tsx';
import { Heading } from '../Heading/Heading.tsx';
import { Skeleton } from '../Skeleton/Skeleton.tsx';
import { Text } from '../Text/Text.tsx';
import { cx } from '../internal/cx.ts';
import type { WebProps } from '../internal/web-props.ts';

export interface ReportCardProps extends CoreReportCardProps, WebProps<HTMLElement> {}

export function ReportCard({ title, summary, children, nextStep, action, loading, emptyText, size = 'md', testID, className, id, ref }: ReportCardProps) {
  const messages = useMessages(ReportCardTexts);
  const titleId = useId();
  const empty = emptyText ?? (summary || children ? undefined : messages.empty);
  return (
    <article ref={ref} id={id} className={cx('tg-report-card', className)} data-size={size} data-testid={testID} aria-labelledby={titleId}>
      <div className="tg-report-card__head">
        <Heading level={2} size={size === 'lg' ? 'title' : 'card'} id={titleId}>
          {title}
        </Heading>
        {summary && !loading && <Text>{summary}</Text>}
      </div>
      {loading ? <Skeleton label={messages.loading} /> : empty ? <EmptyState icon={ChartIcon} title={empty} /> : children}
      {!loading && (
        <div className="tg-report-card__next">
          <div className="tg-report-card__step">
            <p className="tg-report-card__name">{messages.nextStep}</p>
            <p className="tg-report-card__sentence">{nextStep}</p>
          </div>
          {action}
        </div>
      )}
    </article>
  );
}
