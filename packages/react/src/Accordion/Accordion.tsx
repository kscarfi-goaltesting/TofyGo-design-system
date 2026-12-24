import { createElement } from 'react';
import { useSections, type AccordionProps as CoreAccordionProps } from '@tofygo/core';
import { Icon } from '../Icon/Icon.tsx';
import { Text } from '../Text/Text.tsx';
import { cx } from '../internal/cx.ts';
import { useDisabled } from '../internal/disabled.ts';
import { usePress } from '../internal/press.ts';
import { SectionArrow, useSection } from '../internal/section.tsx';
import type { WebProps } from '../internal/web-props.ts';

export interface AccordionProps extends CoreAccordionProps, WebProps<HTMLDivElement> {}

interface SectionProps {
  item: AccordionProps['items'][number];
  level: NonNullable<AccordionProps['level']>;
  isOpen: boolean;
  onToggle: () => void;
}

function Section({ item: { title, content, icon, disabled: off }, level, isOpen, onToggle }: SectionProps) {
  const disabled = useDisabled(off);
  const { trigger, panel } = useSection(isOpen, onToggle);
  const { props, presses } = usePress({ onPress: onToggle, inactive: disabled });
  return (
    <div className="tg-accordion__item">
      {createElement(
        `h${level}`,
        { className: 'tg-accordion__heading' },
        <button {...props} {...trigger} className="tg-accordion__trigger tg-press" aria-disabled={disabled || undefined} data-disabled={disabled || undefined}>
          {icon && <Icon icon={icon} tone="inherit" playKey={presses} className="tg-accordion__icon" />}
          <span className="tg-accordion__title">{title}</span>
          <SectionArrow />
        </button>,
      )}
      <div {...panel} className="tg-section__panel">
        <div className="tg-accordion__content">{typeof content === 'string' ? <Text>{content}</Text> : content}</div>
      </div>
    </div>
  );
}

export function Accordion({ items, multiple, value, defaultValue, onChange, level = 3, size = 'md', testID, className, id, ref }: AccordionProps) {
  const sections = useSections({ value, defaultValue, onChange, multiple });
  return (
    <div ref={ref} id={id} className={cx('tg-accordion', className)} data-size={size} data-testid={testID}>
      {items.map((item) => (
        <Section key={item.id} item={item} level={level} isOpen={sections.isOpen(item.id)} onToggle={() => sections.toggle(item.id)} />
      ))}
    </div>
  );
}
