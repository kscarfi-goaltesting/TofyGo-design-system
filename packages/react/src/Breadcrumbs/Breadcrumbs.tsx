import { useEffect, useRef, useState } from 'react';
import { BreadcrumbsTexts, useMessages, type BreadcrumbsProps as CoreBreadcrumbsProps } from '@tofygo/core';
import { ArrowLeftIcon, ChevronRightIcon, MoreHorizontalIcon } from '@tofygo/icons';
import { Icon } from '../Icon/Icon.tsx';
import { cx } from '../internal/cx.ts';
import { linkClick } from '../internal/link.ts';
import { usePress } from '../internal/press.ts';
import type { WebProps } from '../internal/web-props.ts';

export interface BreadcrumbsProps extends CoreBreadcrumbsProps, WebProps {}

interface PageProps {
  item: BreadcrumbsProps['items'][number];
  onPress: BreadcrumbsProps['onPress'];
}

function Page({ item: { id, label, href }, onPress }: PageProps) {
  const { props } = usePress<HTMLElement>({ onPress: onPress && (() => onPress(id)) });
  const inside = (
    <>
      <span className="tg-breadcrumbs__back">
        <Icon icon={ArrowLeftIcon} tone="inherit" />
      </span>
      <span className="tg-breadcrumbs__label">{label}</span>
    </>
  );
  if (href !== undefined)
    return (
      <a {...props} href={href} onClick={linkClick(onPress !== undefined, props.onClick)} className="tg-breadcrumbs__page tg-press">
        {inside}
      </a>
    );
  return onPress ? (
    <button {...props} type="button" className="tg-breadcrumbs__page tg-press">
      {inside}
    </button>
  ) : (
    <span className="tg-breadcrumbs__label">{label}</span>
  );
}

function More({ label, onPress }: { label: string; onPress: () => void }) {
  const { props } = usePress({ onPress });
  return (
    <button {...props} type="button" aria-label={label} className="tg-breadcrumbs__page tg-press">
      <Icon icon={MoreHorizontalIcon} tone="inherit" />
    </button>
  );
}

const Arrow = () => (
  <span className="tg-breadcrumbs__arrow">
    <Icon icon={ChevronRightIcon} tone="inherit" size="sm" />
  </span>
);

/** Yol bundan uzunsa aradaki sayfalar bir butonun arkasında durur. */
const longest = 4;

export function Breadcrumbs({ items, onPress, size = 'md', testID, className, id, ref }: BreadcrumbsProps) {
  const messages = useMessages(BreadcrumbsTexts);
  const list = useRef<HTMLOListElement>(null);
  const [isOpen, setOpen] = useState(false);
  const folded = !isOpen && items.length > longest;
  const shown = folded ? [items[0]!, ...items.slice(-2)] : items;

  // Açan buton gider; odak onun yerine gelen ilk sayfaya geçer.
  useEffect(() => {
    if (isOpen) list.current?.children[1]?.querySelector<HTMLElement>('a, button')?.focus();
  }, [isOpen]);

  return (
    <nav ref={ref} id={id} aria-label={messages.label} className={cx('tg-breadcrumbs', className)} data-size={size} data-testid={testID}>
      <ol ref={list} role="list" className="tg-breadcrumbs__list">
        {shown.flatMap((item, index) => {
          const last = index === shown.length - 1;
          const page = (
            <li key={item.id} className="tg-breadcrumbs__item" aria-current={last ? 'page' : undefined}>
              {last ? <span className="tg-breadcrumbs__label">{item.label}</span> : <Page item={item} onPress={onPress} />}
              {!last && <Arrow />}
            </li>
          );
          if (!folded || index > 0) return [page];
          return [
            page,
            <li key="more" className="tg-breadcrumbs__item">
              <More label={messages.more} onPress={() => setOpen(true)} />
              <Arrow />
            </li>,
          ];
        })}
      </ol>
    </nav>
  );
}
