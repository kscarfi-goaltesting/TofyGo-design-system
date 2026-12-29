import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated from 'react-native-reanimated';
import { AudioPlayerTexts, audioRates, timing, useAudioPlayer, useLoadingDelay, useMessages, usePresence, type AudioPlayerProps as CoreAudioPlayerProps } from '@ds/core';
import { ChevronDownIcon, SpeedIcon } from '@ds/icons';
import type { Tokens } from '@ds/tokens/native';
import { Heading } from '../Heading/Heading.tsx';
import { Icon } from '../Icon/Icon.tsx';
import { Card } from '../Card/Card.tsx';
import { Surface } from '../Surface/Surface.tsx';
import { useApp, useTokens } from '../AppProvider/context.ts';
import { useAnnounceChange } from '../internal/announce.ts';
import { missingAudio } from '../internal/audio.ts';
import { RowContext, useUpTo } from '../internal/container.tsx';
import { InkContext } from '../internal/ink.ts';
import { useLitTokens } from '../internal/lit.tsx';
import { animate, fade, fadeOut, rise, transition } from '../internal/motion.ts';
import type { NativeProps } from '../internal/native-props.ts';
import { JumpButton, PlayButton } from '../internal/play-button.tsx';
import { PressBox, type PressBoxProps } from '../internal/press.tsx';
import { Scrubber } from '../internal/scrubber.tsx';
import { fromTokens } from '../internal/styles.ts';

export interface AudioPlayerProps extends CoreAudioPlayerProps, NativeProps {}

/** Tek dokunuşta atlanan süre, saniye. */
const JUMP = 10;
const enter = fromTokens((t: Tokens) => rise(t.offset.enter));

export function AudioPlayer({ title, level = 3, source, transcript, speeds = audioRates, onEnd, tone = 'plain', size = 'md', testID, style, ref }: AudioPlayerProps) {
  const messages = useMessages(AudioPlayerTexts);
  // Krem kâğıt koyu temada da ışıklıdır; burada çizilen yazı da onun rengini alır.
  const t = useLitTokens(tone === 'record');
  const token = t.audioPlayer;
  const upTo = useUpTo(token.maxWidth[size]);
  const { createAudio = missingAudio } = useApp();
  const player = useAudioPlayer({ source, createAudio, onPhaseChange: (phase) => phase === 'ended' && onEnd?.() });
  const { phase, position, duration, rate } = player;
  const late = !['idle', 'waiting'].includes(useLoadingDelay(phase === 'loading'));
  const [open, setOpen] = useState(false);
  const words = usePresence(open, timing.reduced);
  const sayState = useAnnounceChange(phase === 'error' ? messages.error : late ? messages.loading : '');
  const sayRate = useAnnounceChange(messages.rate(rate));
  const fills = tone === 'record' ? { chip: token.chip.fill, words: token.words.fill } : { chip: token.plain.chipFill, words: token.plain.wordsFill };
  const body = (
    <View style={{ gap: token.gap }}>
      <Heading level={level} size={size === 'lg' ? 'title' : 'card'}>
        {title}
      </Heading>
      <Scrubber label={messages.position} position={position} duration={duration} describe={messages.time} onSeek={player.seek} />
      <View style={[styles.controls, { gap: token.gap }]}>
        <JumpButton seconds={-JUMP} label={messages.backward(JUMP)} disabled={position === 0} onPress={() => player.seek(position - JUMP)} />
        <PlayButton
          phase={phase}
          words={messages}
          size={size}
          onPress={() => {
            sayState();
            player.toggle();
          }}
        />
        <JumpButton seconds={JUMP} label={messages.forward(JUMP)} disabled={duration === null || position >= duration} onPress={() => player.seek(position + JUMP)} />
      </View>
      {phase === 'error' && <Animated.Text style={[token.message, styles.message, { color: t.text.default }, animate([fade, t.motion.fade])]}>{messages.error}</Animated.Text>}
      <View style={[styles.extras, { gap: token.chip.gap }]}>
        {speeds.length > 1 && (
          <Chip
            fill={fills.chip}
            aria-label={`${messages.speed}, ${messages.rate(rate)}`}
            onPress={() => {
              sayRate();
              player.setRate(speeds[(speeds.indexOf(rate) + 1) % speeds.length] ?? 1);
            }}
          >
            <Icon icon={SpeedIcon} tone="inherit" />
            <Text style={[token.chip.type, styles.number, { color: token.chip.text }]}>{messages.rate(rate)}</Text>
          </Chip>
        )}
        <Chip fill={fills.chip} aria-expanded={open} onPress={() => setOpen(!open)}>
          <Text style={[token.chip.type, styles.shrink, { color: token.chip.text }]}>{open ? messages.hideText : messages.showText}</Text>
          <Animated.View style={[{ transform: [{ rotate: open ? '180deg' : '0deg' }] }, transition(t.motion.toggle, 'transform')]}>
            <Icon icon={ChevronDownIcon} tone="inherit" />
          </Animated.View>
        </Chip>
      </View>
      {words.isMounted && (
        <Animated.View
          key={words.phase}
          style={[
            { padding: token.words.padding, borderRadius: token.words.radius, backgroundColor: fills.words },
            words.phase === 'closing' ? animate([fadeOut, t.motion.fade]) : animate([enter(t), t.motion.open], [fade, t.motion.fade]),
          ]}
        >
          <Text style={[token.words.type, { color: token.words.text }]}>{transcript}</Text>
        </Animated.View>
      )}
    </View>
  );
  return (
    <View ref={ref} testID={testID} role="group" aria-label={title} style={[upTo, style]}>
      <RowContext value={false}>
        {tone === 'record' ? (
          <Surface tone="record" rounded padding={size}>
            {body}
          </Surface>
        ) : (
          <Card size={size}>{body}</Card>
        )}
      </RowContext>
    </View>
  );
}

function Chip({ children, fill, ...press }: Pick<PressBoxProps, 'aria-label' | 'aria-expanded' | 'onPress'> & { children: React.ReactNode; fill: string }) {
  const token = useTokens().audioPlayer.chip;
  return (
    <PressBox {...press} pressedFill={token.pressed} radius={token.radius} style={[styles.chip, { minHeight: token.height, paddingHorizontal: token.padding, gap: token.gap, backgroundColor: fill }]}>
      <InkContext value={token.text}>{children}</InkContext>
    </PressBox>
  );
}

const styles = StyleSheet.create({
  controls: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  message: { textAlign: 'center' },
  extras: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  chip: { flexDirection: 'row', alignItems: 'center', maxWidth: '100%' },
  shrink: { flexShrink: 1 },
  number: { fontVariant: ['tabular-nums'] },
});
