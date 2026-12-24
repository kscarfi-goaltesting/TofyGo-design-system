import { useState } from 'react';
import { HintButtonTexts, SpeechBubbleTexts, timing, useDisclosure, useMessages, usePresence, type HintButtonProps as CoreHintButtonProps } from '@tofygo/core';
import { LightbulbIcon } from '@tofygo/icons';
import { Button } from '../Button/Button.tsx';
import { SpeechBubble } from '../SpeechBubble/SpeechBubble.tsx';
import { TofyStage } from '../TofyStage/TofyStage.tsx';
import { Announce } from '../internal/announce.tsx';
import { cx } from '../internal/cx.ts';
import type { WebProps } from '../internal/web-props.ts';

export interface HintButtonProps extends CoreHintButtonProps, WebProps<HTMLButtonElement> {}

export function HintButton({ hint, open, defaultOpen, onOpenChange, size = 'md', disabled, testID, className, id, ref }: HintButtonProps) {
  const messages = useMessages(HintButtonTexts);
  const speechBubbleMessages = useMessages(SpeechBubbleTexts);
  const { isOpen, toggle } = useDisclosure({ open, defaultOpen, onOpenChange });
  const { phase, isMounted } = usePresence(isOpen, timing.close);
  // Ekrana açık gelen ipucunu okuyucu sırasıyla okur; yalnızca sonradan açılan duyurulur.
  const [quiet, setQuiet] = useState(isOpen);
  if (quiet && !isOpen) setQuiet(false);
  return (
    <div className={cx('tg-hint-button', className)} data-size={size}>
      <Button ref={ref} id={id} testID={testID} variant="secondary" size={size} icon={LightbulbIcon} onPress={toggle} disabled={disabled}>
        {isOpen ? messages.hide : messages.show}
      </Button>
      {isMounted && (
        <div className="tg-hint-button__hint" data-phase={phase} inert={phase === 'closing'}>
          <div className="tg-hint-button__tofy">
            <TofyStage motion="think" alt="" />
          </div>
          <SpeechBubble size={size} lang="en">
            {hint}
          </SpeechBubble>
        </div>
      )}
      {isOpen && !quiet && <Announce text={`${speechBubbleMessages.says} ${hint}`} />}
    </div>
  );
}
