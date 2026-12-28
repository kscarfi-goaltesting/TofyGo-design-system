import { createElement } from 'react';
import { useSections, type AccordionProps as CoreAccordionProps } from '@ds/core';
import { Icon } from '../Icon/Icon.tsx';
import { Text } from '../Text/Text.tsx';
import { cx } from '../internal/cx.ts';
import { useDisabled } from '../internal/disabled.ts';
import { usePress } from '../internal/press.ts';
import { SectionArrow, useSection } from '../internal/section.tsx';
import type { WebProps } from '../internal/web-props.ts';
import { Whole } from '../internal/whole.tsx';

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
    <div className="ds-accordion__item">
      {createElement(
        `h${level}`,
        { className: 'ds-accordion__heading' },
        <button {...props} {...trigger} className="ds-accordion__trigger ds-press" aria-disabled={disabled || undefined} data-disabled={disabled || undefined}>
          {icon && <Icon icon={icon} tone="inherit" playKey={presses} className="ds-accordion__icon" />}
          <span className="ds-accordion__title">
            <Whole>{title}</Whole>
          </span>
          <SectionArrow />
        </button>,
      )}
      <div {...panel} className="ds-section__panel">
        <div className="ds-accordion__content">{typeof content === 'string' ? <Text>{content}</Text> : content}</div>
      </div>
    </div>
  );
}

export function Accordion({ items, multiple, value, defaultValue, onChange, level = 3, size = 'md', testID, className, id, ref }: AccordionProps) {
  const sections = useSections({ value, defaultValue, onChange, multiple });
  return (
    <div ref={ref} id={id} className={cx('ds-accordion', 'ds-wide', className)} data-size={size} data-testid={testID}>
      {items.map((item) => (
        <Section key={item.id} item={item} level={level} isOpen={sections.isOpen(item.id)} onToggle={() => sections.toggle(item.id)} />
      ))}
    </div>
  );
}
