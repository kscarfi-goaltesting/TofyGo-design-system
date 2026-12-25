import { Fragment, useId } from 'react';
import { CopyButtonTexts, useCopy, useGroupSize, useMessages, type CopyButtonProps as CoreCopyButtonProps } from '@ds/core';
import { CheckIcon, CopyIcon } from '@ds/icons';
import { Icon } from '../Icon/Icon.tsx';
import { useAdultOnly } from '../internal/adult-only.ts';
import { cx } from '../internal/cx.ts';
import { useDisabled } from '../internal/disabled.ts';
import { FieldMessage } from '../internal/field.tsx';
import { IconSwap } from '../internal/icon-swap.tsx';
import { Mark } from '../internal/Mark.tsx';
import { moving } from '../internal/moving.ts';
import { usePill } from '../internal/pill.ts';
import { usePress } from '../internal/press.ts';
import type { WebProps } from '../internal/web-props.ts';

export interface CopyButtonProps extends CoreCopyButtonProps, WebProps<HTMLButtonElement> {}

const write = (text: string) => navigator.clipboard.writeText(text);
const parts = moving('.ds-copy-button__value');
/** Metin seçili gelir: kişiye yalnızca kopyala tuşu kalır. */
const select = (text: HTMLElement | null) => {
  if (text) getSelection()?.selectAllChildren(text);
};

/** Ölçüsü, rengi ve basışı Button ile IconButton'ınkidir. */
export function CopyButton({ value, label, iconOnly, variant = iconOnly ? 'quiet' : 'secondary', size: own, shape, onCopied, disabled: off, testID, className, id, ref }: CopyButtonProps) {
  useAdultOnly('CopyButton');
  const disabled = useDisabled(off);
  const size = useGroupSize(own);
  const texts = useMessages(CopyButtonTexts);
  const message = useId();
  const { phase, copy } = useCopy({ value, fallback: write, onCopied });
  const copied = phase === 'copied';
  const failed = phase === 'failed';
  const { props } = usePress({ onPress: () => void copy(), inactive: disabled, ref, id });
  return (
    <span ref={parts} className={cx('ds-copy-button', className)} data-icon-only={iconOnly || undefined} data-failed={failed || undefined}>
      <button
        {...props}
        type="button"
        className={cx(iconOnly ? 'ds-icon-button' : 'ds-button', 'ds-press', usePill(shape))}
        data-variant={variant}
        data-size={size}
        data-copied={copied || undefined}
        data-disabled={disabled || undefined}
        data-testid={testID}
        aria-label={iconOnly ? label : undefined}
        aria-describedby={failed ? message : undefined}
        aria-disabled={disabled || undefined}
      >
        {iconOnly ? (
          <IconSwap icon={CopyIcon} next={CheckIcon} swapped={copied} />
        ) : (
          <>
            <span className="ds-button__content ds-copy-button__label">
              <Icon icon={CopyIcon} tone="inherit" />
              <span className="ds-button__label">{label}</span>
            </span>
            <span className="ds-button__content ds-copy-button__copied" aria-hidden="true">
              <Mark icon={CheckIcon} visible={copied} />
              <span className="ds-button__label">{texts.copied}</span>
            </span>
          </>
        )}
      </button>
      <span className="ds-hidden" role="status">
        {copied && texts.copied}
      </span>
      <FieldMessage id={message} status="not-yet" message={failed ? texts.failed : undefined} />
      {failed && !iconOnly && (
        <span ref={select} className="ds-copy-button__value">
          {/* Uzun bağlantı kelimenin ortasından değil, işaretin ardından bölünür. `wbr` panoya bir şey eklemez. */}
          {value.split(/([^\p{L}\d\s])/u).map((part, index) => (
            <Fragment key={index}>
              {part}
              {index % 2 === 1 && <wbr />}
            </Fragment>
          ))}
        </span>
      )}
    </span>
  );
}
