import type { ReactNode } from 'react';
import { ListBoxItem } from 'react-aria-components/ListBox';
import type { ChoiceOption, ControlSize } from '@ds/core';
import { CheckIcon } from '@ds/icons';
import { Icon } from '../Icon/Icon.tsx';
import { ChoiceBox, type ChoiceBoxProps } from './choice.tsx';
import { Mark } from './Mark.tsx';

/** Alanın boyuna uyan satır boyu. */
export const optionSizes = { xs: 'sm', sm: 'sm', md: 'md', lg: 'lg', xl: 'lg' } as const satisfies Record<ControlSize, string>;

/** Açılan listelerin satırları. `ListBox` içinde çizilir. `box`: seçileni sondaki işaret değil baştaki kutu ya da yuvarlak gösterir. */
export function optionRows(options: readonly ChoiceOption[], size: ControlSize, box?: ChoiceBoxProps['kind']): ReactNode {
  const hasIcons = options.some((option) => option.icon);
  return options.map(({ value, label, description, icon, lang, disabled }) => (
    <ListBoxItem key={value} id={value} textValue={label} isDisabled={disabled} className="ds-option ds-option-list__row ds-press" data-size={optionSizes[size]}>
      {({ isSelected }) => (
        <>
          {box && <ChoiceBox kind={box} checked={isSelected} size={optionSizes[size]} />}
          {hasIcons && <span className="ds-option__icon">{icon && <Icon icon={icon} tone="inherit" />}</span>}
          <span className="ds-option__text">
            <span lang={lang}>{label}</span>
            {description && <span className="ds-option__description">{description}</span>}
          </span>
          {!box && <Mark icon={CheckIcon} visible={isSelected} tone="primary" />}
        </>
      )}
    </ListBoxItem>
  ));
}
