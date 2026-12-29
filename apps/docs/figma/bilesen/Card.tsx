import { Card, type CardProps } from '@ds/react';
import { spec } from '../spec.ts';

export default spec({
  // `selected` verilmeyen kart seçilemez: üçüncü değer koddaki `undefined`.
  axes: { size: ['lg', 'md'], onPress: [false, true], selected: ['undefined', false, true], disabled: [false, true] },
  only: ({ onPress, selected, disabled }) => onPress === true || (selected === 'undefined' && !disabled),
  states: ['hover', 'pressed', 'focus'],
  interactive: ({ onPress, disabled }) => onPress === true && !disabled,
  target: '.ds-card__press',
  slots: { children: { height: 56 } },
  width: 342,
  slotIn: { children: '.ds-card__content' },
  copy: (el) => {
    const press = el.querySelector('.ds-card__press');
    const picked = press?.getAttribute('aria-pressed') ?? press?.getAttribute('aria-checked');
    return { props: { onPress: press !== null, selected: picked === null || picked === undefined ? 'undefined' : picked === 'true', disabled: press?.getAttribute('aria-disabled') === 'true' } };
  },
  draw: ({ onPress, selected, size, disabled }, slot) => (
    <Card size={size as CardProps['size']} onPress={onPress ? () => {} : undefined} selected={selected === 'undefined' ? undefined : (selected as boolean)} disabled={disabled as boolean}>
      {slot('children')}
    </Card>
  ),
});
