import { useDisclosure, type CollapsibleProps as CoreCollapsibleProps } from '@tofygo/core';
import { cx } from '../internal/cx.ts';
import { usePress } from '../internal/press.ts';
import { SectionArrow, useSection } from '../internal/section.tsx';
import type { WebProps } from '../internal/web-props.ts';
import { Text } from '../Text/Text.tsx';

export interface CollapsibleProps extends CoreCollapsibleProps, WebProps<HTMLDivElement> {}

export function Collapsible({ label, openLabel = label, children, open, defaultOpen, onOpenChange, testID, className, id, ref }: CollapsibleProps) {
  const { isOpen, toggle } = useDisclosure({ open, defaultOpen, onOpenChange });
  const { trigger, panel } = useSection(isOpen, toggle);
  const { props } = usePress({ onPress: toggle });
  return (
    <div ref={ref} id={id} className={cx('tg-collapsible', className)} data-testid={testID}>
      <button {...props} {...trigger} className="tg-collapsible__trigger tg-press">
        <span className="tg-collapsible__label">{isOpen ? openLabel : label}</span>
        <SectionArrow />
      </button>
      <div {...panel} className="tg-section__panel">
        <div className="tg-collapsible__content">{typeof children === 'string' ? <Text>{children}</Text> : children}</div>
      </div>
    </div>
  );
}
