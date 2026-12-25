import { useDisclosure, type CollapsibleProps as CoreCollapsibleProps } from '@ds/core';
import { cx } from '../internal/cx.ts';
import { usePress } from '../internal/press.ts';
import { SectionArrow, useSection } from '../internal/section.tsx';
import type { WebProps } from '../internal/web-props.ts';
import { Whole } from '../internal/whole.tsx';
import { Text } from '../Text/Text.tsx';

export interface CollapsibleProps extends CoreCollapsibleProps, WebProps<HTMLDivElement> {}

export function Collapsible({ label, openLabel = label, children, open, defaultOpen, onOpenChange, testID, className, id, ref }: CollapsibleProps) {
  const { isOpen, toggle } = useDisclosure({ open, defaultOpen, onOpenChange });
  const { trigger, panel } = useSection(isOpen, toggle);
  const { props } = usePress({ onPress: toggle });
  return (
    <div ref={ref} id={id} className={cx('ds-collapsible', className)} data-testid={testID}>
      <button {...props} {...trigger} className="ds-collapsible__trigger ds-press">
        <span className="ds-collapsible__label">
          <Whole>{isOpen ? openLabel : label}</Whole>
        </span>
        <SectionArrow />
      </button>
      <div {...panel} className="ds-section__panel">
        <div className="ds-collapsible__content">{typeof children === 'string' ? <Text>{children}</Text> : children}</div>
      </div>
    </div>
  );
}
