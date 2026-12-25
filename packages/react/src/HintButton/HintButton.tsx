import { useEffect, useRef, useState } from 'react';
import { hasCharacter } from '@ds/brand';
import { HintButtonTexts, PlayerContext, SpeechBubbleTexts, timing, useDisclosure, useMessages, usePresence, type HintButtonProps as CoreHintButtonProps } from '@ds/core';
import { LightbulbIcon } from '@ds/icons';
import { Button } from '../Button/Button.tsx';
import { SpeechBubble } from '../SpeechBubble/SpeechBubble.tsx';
import { CharacterStage } from '../CharacterStage/CharacterStage.tsx';
import { Announce } from '../internal/announce.tsx';
import { trimOf } from '../internal/character-trim.ts';
import { cx } from '../internal/cx.ts';
import { useReducedMotion } from '../internal/reduced-motion.ts';
import type { WebProps } from '../internal/web-props.ts';

export interface HintButtonProps extends CoreHintButtonProps, WebProps<HTMLButtonElement> {}

export function HintButton({ hint, open, defaultOpen, onOpenChange, size = 'md', disabled, testID, className, id, ref }: HintButtonProps) {
  const messages = useMessages(HintButtonTexts);
  const speechBubbleMessages = useMessages(SpeechBubbleTexts);
  const { isOpen, toggle } = useDisclosure({ open, defaultOpen, onOpenChange });
  const { phase, isMounted } = usePresence(isOpen, timing.close);
  const reduced = useReducedMotion();
  const bubble = useRef<HTMLDivElement>(null);
  // Sayfayla birlikte açık gelen ipucunu okuyucu sırasıyla okur. Bir basışla gelen duyurulur ve ekranın dışında kalmaz.
  const [quiet, setQuiet] = useState(() => isOpen && !globalThis.navigator?.userActivation?.isActive);
  if (quiet && !isOpen) setQuiet(false);
  useEffect(() => {
    if (isOpen && !quiet) bubble.current?.scrollIntoView({ block: 'nearest', behavior: reduced ? 'auto' : 'smooth' });
  }, [isOpen, quiet, reduced]);
  return (
    <div className={cx('ds-hint-button', className)} data-size={size}>
      <Button ref={ref} id={id} testID={testID} variant="secondary" size={size} icon={LightbulbIcon} moment={isOpen ? 'tap' : 'hint'} onPress={toggle} disabled={disabled}>
        {isOpen ? messages.hide : messages.show}
      </Button>
      {isMounted && (
        <div ref={bubble} className="ds-hint-button__hint" data-phase={phase} inert={phase === 'closing'}>
          {hasCharacter && (
            <div className="ds-hint-button__character" style={trimOf('think')}>
              {/* İpucunun sesi çalar, karakter susar. */}
              <PlayerContext value={null}>
                <CharacterStage motion="think" alt="" />
              </PlayerContext>
            </div>
          )}
          <div className="ds-hint-button__bubble">
            <SpeechBubble size={size} lang="en">
              {hint}
            </SpeechBubble>
          </div>
        </div>
      )}
      {isOpen && !quiet && <Announce text={`${speechBubbleMessages.says} ${hint}`} />}
    </div>
  );
}
