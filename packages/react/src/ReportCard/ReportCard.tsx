import { useId } from 'react';
import { ReportCardTexts, useFresh, useMessages, type ReportCardProps as CoreReportCardProps } from '@ds/core';
import { ChartIcon } from '@ds/icons';
import { EmptyState } from '../EmptyState/EmptyState.tsx';
import { Heading } from '../Heading/Heading.tsx';
import { Skeleton } from '../Skeleton/Skeleton.tsx';
import { Text } from '../Text/Text.tsx';
import { cx } from '../internal/cx.ts';
import { dissolving } from '../internal/moving.ts';
import type { WebProps } from '../internal/web-props.ts';

export interface ReportCardProps extends CoreReportCardProps, WebProps<HTMLElement> {}

export function ReportCard({ title, summary, children, nextStep, action, loading, emptyText, size = 'md', testID, className, id, ref }: ReportCardProps) {
  const messages = useMessages(ReportCardTexts);
  const titleId = useId();
  const [, fresh] = useFresh(!!loading);
  const empty = emptyText ?? (summary || children ? undefined : messages.empty);
  return (
    <article ref={ref} id={id} className={cx('ds-report-card', className)} data-size={size} data-fresh={fresh} data-testid={testID} aria-labelledby={titleId}>
      <div className="ds-report-card__head">
        <Heading level={2} size={size === 'lg' ? 'title' : 'card'} id={titleId}>
          {title}
        </Heading>
        {summary && !loading && <Text>{summary}</Text>}
      </div>
      {loading ? <Skeleton label={messages.loading} /> : empty ? <EmptyState icon={ChartIcon} title={empty} /> : children}
      {loading ? (
        // Her kart yapılacak işle biter: onun da yeri baştan ayrılır.
        <div key="waiting" ref={dissolving} className="ds-report-card__next">
          <div className="ds-report-card__step">
            <Skeleton count={2} />
          </div>
        </div>
      ) : (
        <div key="next" className="ds-report-card__next">
          <div className="ds-report-card__step">
            <p className="ds-report-card__name">{messages.nextStep}</p>
            <p className="ds-report-card__sentence">{nextStep}</p>
          </div>
          {action}
        </div>
      )}
    </article>
  );
}
