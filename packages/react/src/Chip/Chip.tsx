import type { Ref } from 'react';
import { ChipTexts, useControllableState, useMessages, type ChipProps as CoreChipProps } from '@ds/core';
import { CheckIcon, CloseIcon } from '@ds/icons';
import { Icon } from '../Icon/Icon.tsx';
import { cx } from '../internal/cx.ts';
import { useDisabled } from '../internal/disabled.ts';
import { Mark } from '../internal/Mark.tsx';
import { usePress } from '../internal/press.ts';
import { useTrigger } from '../internal/trigger.tsx';
import type { WebProps } from '../internal/web-props.ts';

export interface ChipProps extends CoreChipProps, WebProps {}

/** Seçilen ya da basılan çip `button`dur. Yalnızca okunan çip `span`dır. Kaldırma butonu hep ayrı bir butondur, iç içe buton olmaz. */
export function Chip({ children, selected, defaultSelected = false, onChange, onPress, onRemove, icon, size = 'md', disabled: off, testID, className, id, ref }: ChipProps) {
  const disabled = useDisabled(off);
  const messages = useMessages(ChipTexts);
  const [on, setOn] = useControllableState({ value: selected, defaultValue: defaultSelected, onChange });
  const selectable = selected !== undefined || defaultSelected || onChange !== undefined;
  const trigger = useTrigger();
  const pressable = selectable || onPress !== undefined || trigger !== null;
  const split = pressable && onRemove !== undefined;

  const press = () => {
    if (selectable) setOn(!on);
    onPress?.();
  };
  const { props } = usePress<HTMLElement>({ onPress: press, inactive: disabled, moment: selectable ? 'select' : 'tap', ref: split ? undefined : ref, id: split ? undefined : id });
  const remove = usePress({ onPress: onRemove, inactive: disabled });

  const button = { ...props, type: 'button', 'aria-pressed': selectable ? on : undefined, 'aria-disabled': disabled || undefined } as const;
  const root = {
    className: cx('ds-chip', pressable && !split && 'ds-press', className),
    'data-size': size,
    'data-pressable': pressable || undefined,
    'data-selectable': selectable || undefined,
    'data-selected': (selectable && on) || undefined,
    'data-icon': icon ? '' : undefined,
    'data-removable': onRemove ? '' : undefined,
    'data-disabled': disabled || undefined,
    'data-testid': testID,
  };
  const state = selectable && <span className="ds-state ds-chip__state" data-under data-visible={(on && !disabled) || undefined} />;
  const content = (
    <>
      {(icon || selectable) && (
        <span className="ds-chip__slot">
          {icon && (
            <span className="ds-chip__icon">
              <Icon icon={icon} tone="inherit" />
            </span>
          )}
          {selectable && <Mark icon={CheckIcon} visible={on} tone={disabled ? 'inherit' : 'primary'} />}
        </span>
      )}
      <span className="ds-chip__label">{children}</span>
    </>
  );

  if (pressable && !split)
    return (
      <button {...button} {...root} ref={button.ref as Ref<HTMLButtonElement>}>
        {state}
        {content}
      </button>
    );
  return (
    <span {...root} ref={ref as Ref<HTMLSpanElement>} id={id}>
      {state}
      {split ? (
        <button {...button} ref={button.ref as Ref<HTMLButtonElement>} className="ds-chip__main ds-press" data-disabled={disabled || undefined}>
          {content}
        </button>
      ) : (
        content
      )}
      {onRemove && (
        <button {...remove.props} type="button" className="ds-chip__remove ds-press" aria-label={messages.remove([children].flat().join(''))} aria-disabled={disabled || undefined} data-disabled={disabled || undefined}>
          <Icon icon={CloseIcon} tone="inherit" />
        </button>
      )}
    </span>
  );
}
