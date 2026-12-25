import { useRef } from 'react';
import { ControlGroupContext, useGroupSize, useShape, type ButtonGroupProps as CoreButtonGroupProps } from '@ds/core';
import { cx } from '../internal/cx.ts';
import { choiceForms, useFit } from '../internal/fit.ts';
import { useMergedRef } from '../internal/refs.ts';
import type { WebProps } from '../internal/web-props.ts';

export interface ButtonGroupProps extends CoreButtonGroupProps, WebProps<HTMLDivElement> {}

export function ButtonGroup({ label, children, layout = 'joined', size: own, orientation = 'horizontal', fullWidth, shape: ownShape, testID, className, id, ref }: ButtonGroupProps) {
  const root = useRef<HTMLDivElement>(null);
  const shape = useShape(ownShape);
  const size = useGroupSize(own);
  // Ayrı duran butonlar tek tek alt satıra iner. Bitişik ya da eşit olanlar ya hep yan yanadır ya hep alt alta.
  useFit(root, choiceForms, orientation === 'horizontal' && (layout === 'joined' || fullWidth === true));
  return (
    <ControlGroupContext value={{ shape, size }}>
      <div
        ref={useMergedRef(root, ref)}
        id={id}
        role="group"
        aria-label={label}
        className={cx('ds-button-group', className)}
        data-layout={layout}
        data-orientation={orientation}
        data-size={size}
        data-full-width={fullWidth || undefined}
        data-testid={testID}
      >
        {children}
      </div>
    </ControlGroupContext>
  );
}
