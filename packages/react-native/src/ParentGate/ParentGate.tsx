import { use, useEffect, useEffectEvent, useRef, useState } from 'react';
import { StyleSheet, Text as NativeText, View, type HostInstance } from 'react-native';
import { gateAnswerLength, ParentGateTexts, useMessages, useParentGate, type GateQuestion, type ParentGateProps as CoreParentGateProps } from '@ds/core';
import { NotYetIcon } from '@ds/icons';
import { Icon } from '../Icon/Icon.tsx';
import { NumberPad } from '../NumberPad/NumberPad.tsx';
import { useTokens } from '../AppProvider/context.ts';
import { useAnnounce } from '../internal/announce.ts';
import type { NativeProps } from '../internal/native-props.ts';
import { ModalLayer } from '../internal/overlay.tsx';
import { RevealContext } from '../internal/screen.ts';

export interface ParentGateProps extends CoreParentGateProps, NativeProps {}

export function ParentGate({ open, onOpenChange, onPass, description, createQuestion, testID, style, ref }: ParentGateProps) {
  const messages = useMessages(ParentGateTexts);
  const t = useTokens();
  // Her açılış yeni bir sorudur: kapanırken yeniden açılan kapı eski cevapla kalmaz.
  const [opening, setOpening] = useState({ open, count: 0 });
  if (opening.open !== open) setOpening({ open, count: opening.count + (open ? 1 : 0) });
  return (
    <ModalLayer open={open} onOpenChange={onOpenChange} form="window" width={t.dialog.width.sm} title={messages.title} description={description ?? messages.description} ref={ref} testID={testID} style={style}>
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
  const t = useTokens();
  const gate = useParentGate({ onPass, createQuestion });
  const question = messages.question(gate.question.a, gate.question.b);
  const missed = gate.phase === 'not-yet';
  useAnnounce(missed ? `${messages['not-yet']} ${question}` : undefined, useRef(true));
  const token = t.parentGate;
  const reveal = use(RevealContext);
  const asked = useRef<HostInstance>(null);
  // Yanlış cevap yeni soru getirir. Alçak ekranda kişi tuşlara inmiştir, soru yukarıda kalmıştır: pencere ona döner.
  const lookBack = useEffectEvent(() => reveal?.(asked.current, 'start', t.space.md));
  useEffect(() => {
    if (missed) lookBack();
  }, [missed, question]);
  return (
    <View style={{ gap: token.gap }}>
      <View ref={asked} collapsable={false} style={{ gap: token.noteGap }}>
        <NativeText style={[token.question, styles.question, { color: t.text.default }]}>{question}</NativeText>
        {/* Satırının yeri baştan ayrılır: cümle gelince tuşlar yerinden oynamaz. */}
        <View style={[styles.note, { gap: token.noteGap, minHeight: t.size.icon.sm }]}>
          <NativeText aria-hidden numberOfLines={1} style={[token.note, styles.strut, { marginEnd: -token.noteGap }]}>
            {'\u00A0'}
          </NativeText>
          {missed && (
            <>
              <Icon icon={NotYetIcon} tone="not-yet" />
              <NativeText style={[token.note, styles.words, { color: t.text.default }]}>{messages['not-yet']}</NativeText>
            </>
          )}
        </View>
      </View>
      {/* Tuşlar pencereyi doldurur: başlık, cümle, alan ve tuşlar tek çizgide başlar. */}
      <NumberPad label={messages.answer} value={gate.input} onChange={gate.write} maxLength={gateAnswerLength} onSubmit={gate.submit} style={[styles.pad, { maxWidth: t.dialog.width.sm }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  question: { textAlign: 'center' },
  pad: { width: '100%', alignSelf: 'center' },
  note: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  words: { flexShrink: 1 },
  // Görünmeyen satır: yalnızca boyu vardır, dizideki yeri ve boşluğu yoktur.
  strut: { width: 0, opacity: 0 },
});
