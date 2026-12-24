import type { ReactNode } from 'react';
import { ListBoxItem } from 'react-aria-components/ListBox';
import type { ChoiceOption, ControlSize } from '@tofygo/core';
import { CheckIcon } from '@tofygo/icons';
import { Icon } from '../Icon/Icon.tsx';
import { Mark } from './Mark.tsx';

/** Alanın boyuna uyan satır boyu. */
export const optionSizes = { xs: 'sm', sm: 'sm', md: 'md', lg: 'lg', xl: 'lg' } as const satisfies Record<ControlSize, string>;

/** Select, Combobox ve TagInput listesindeki satırlar. `ListBox` içinde çizilir. */
export function optionRows(options: readonly ChoiceOption[], size: ControlSize): ReactNode {
  const hasIcons = options.some((option) => option.icon);
  return options.map(({ value, label, description, icon, lang, disabled }) => (
    <ListBoxItem key={value} id={value} textValue={label} isDisabled={disabled} className="tg-option tg-option-list__row tg-press" data-size={optionSizes[size]}>
      {({ isSelected }) => (
        <>
          {hasIcons && <span className="tg-option__icon">{icon && <Icon icon={icon} tone="inherit" />}</span>}
          <span className="tg-option__text">
            <span lang={lang}>{label}</span>
            {description && <span className="tg-option__description">{description}</span>}
          </span>
          <Mark icon={CheckIcon} visible={isSelected} tone="primary" />
        </>
      )}
    </ListBoxItem>
  ));
}
