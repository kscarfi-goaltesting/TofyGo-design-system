import { buttonVariants } from '@ds/core';
import { ArrowRightIcon } from '@ds/icons';
import { Button, type ButtonProps } from '@ds/react';
import { spec } from '../spec.ts';

export default spec({
  axes: { variant: buttonVariants, size: ['lg', 'xs', 'sm', 'md', 'xl'], shape: ['rounded', 'pill'], iconPosition: ['start', 'end'], loading: [false, true], disabled: [false, true] },
  only: ({ loading, disabled }) => !(loading && disabled),
  states: ['hover', 'pressed', 'focus'],
  interactive: ({ loading, disabled }) => !loading && !disabled,
  text: { children: 'Continue' },
  icons: { icon: { name: 'arrow-right', optional: true } },
  draw: ({ children, state: _, ...props }) => (
    <Button {...(props as Omit<ButtonProps, 'children'>)} icon={ArrowRightIcon}>
      {children as string}
    </Button>
  ),
});
