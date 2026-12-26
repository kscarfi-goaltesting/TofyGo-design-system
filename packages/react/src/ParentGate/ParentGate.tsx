import { useEffect, useRef, useState } from 'react';
import { gateAnswerLength, ParentGateTexts, useMessages, useParentGate, type GateQuestion, type ParentGateProps as CoreParentGateProps } from '@ds/core';
import { NotYetIcon } from '@ds/icons';
import { Icon } from '../Icon/Icon.tsx';
import { NumberPad } from '../NumberPad/NumberPad.tsx';
import { Announce } from '../internal/announce.tsx';
import { cx } from '../internal/cx.ts';
import { ModalLayer } from '../internal/overlay.tsx';
import { toStart } from '../internal/pinned.ts';
import type { WebProps } from '../internal/web-props.ts';

export interface ParentGateProps extends CoreParentGateProps, WebProps<HTMLElement> {}

export function ParentGate({ open, onOpenChange, onPass, description, createQuestion, testID, className, id, ref }: ParentGateProps) {
  const messages = useMessages(ParentGateTexts);
  // Her açılış yeni bir sorudur: kapanırken yeniden açılan kapı eski cevapla kalmaz.
  const [opening, setOpening] = useState({ open, count: 0 });
  if (opening.open !== open) setOpening({ open, count: opening.count + (open ? 1 : 0) });
  return (
    <ModalLayer open={open} onOpenChange={onOpenChange} form="window" firstFocus="input" title={messages.title} description={description ?? messages.description} ref={ref} id={id} testID={testID} className={cx('ds-parent-gate', className)}>
      <Question
        key={opening.count}
        createQuestion={createQuestion}
        onPass={() => {
          onOpenChange(false);
          onPass();
        }}
      />
    </ModalLayer>
  );
}

function Question({ createQuestion, onPass }: { createQuestion: (() => GateQuestion) | undefined; onPass: () => void }) {
  const messages = useMessages(ParentGateTexts);
  const gate = useParentGate({ onPass, createQuestion });
  const question = messages.question(gate.question.a, gate.question.b);
  const missed = gate.phase === 'not-yet';
  const asked = useRef<HTMLDivElement>(null);
  // Yanlış cevap yeni soru getirir. Alçak ekranda kişi tuşlara inmiştir, soru yukarıda kalmıştır: pencere ona döner.
  useEffect(() => {
    if (missed && asked.current) toStart(asked.current);
  }, [missed, question]);
  return (
    <div className="ds-parent-gate__body">
      <div ref={asked} className="ds-parent-gate__ask">
        <p className="ds-parent-gate__question">{question}</p>
        <p className="ds-parent-gate__note">
          {missed && (
            <>
              <Icon icon={NotYetIcon} tone="not-yet" />
              {messages['not-yet']}
            </>
          )}
        </p>
      </div>
      <NumberPad label={messages.answer} value={gate.input} onChange={gate.write} maxLength={gateAnswerLength} onSubmit={gate.submit} className="ds-parent-gate__pad" />
      <Announce text={missed ? `${messages['not-yet']} ${question}` : ''} />
    </div>
  );
}
