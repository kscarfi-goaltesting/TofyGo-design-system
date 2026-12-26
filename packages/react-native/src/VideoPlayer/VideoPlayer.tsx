import { useState } from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import Animated from 'react-native-reanimated';
import { useAudioPlayer, useLoadingDelay, useMediaControls, useMessages, videoJump, VideoPlayerTexts, warnOnce, type CreateAudio, type CreateVideo, type VideoAdapter, type VideoPlayerProps as CoreVideoPlayerProps } from '@ds/core';
import { FullScreenIcon, ListenIcon, SoundOffIcon, SubtitlesIcon } from '@ds/icons';
import { Heading } from '../Heading/Heading.tsx';
import { IconButton } from '../IconButton/IconButton.tsx';
import { Surface } from '../Surface/Surface.tsx';
import { useApp, useTokens } from '../AppProvider/context.ts';
import { useAnnounceChange } from '../internal/announce.ts';
import { useCaption } from '../internal/captions.ts';
import { RowContext, useRowItem, useUpTo } from '../internal/container.tsx';
import { transition } from '../internal/motion.ts';
import type { NativeProps } from '../internal/native-props.ts';
import { JumpButton, PlayButton } from '../internal/play-button.tsx';
import { useScreenReader } from '../internal/screen-reader.ts';
import { Scrubber } from '../internal/scrubber.tsx';

export interface VideoPlayerProps extends CoreVideoPlayerProps, NativeProps {}

/** Görüntü ile kart aynı yayı çizerse köşede kartın koyusu ince bir çizgi gibi görünür. Kartın köşesi bu kadar daha yuvarlaktır, görüntünün altında kalır. */
const UNDER = 1.2;

const missingVideo: CreateVideo = (_source, emit) => {
  warnOnce('video:missing', 'Native\'de videoyu uygulama oynatır. AppProvider\'a `createVideo` ver, örneğin expo-video ile.');
  const nothing = () => {};
  return { view: null, play: () => emit({ type: 'error' }), pause: nothing, seek: nothing, setRate: nothing, setMuted: nothing, dispose: nothing };
};

export function VideoPlayer({ title, level = 3, source, captions, poster, onEnd, size = 'md', testID, style, ref }: VideoPlayerProps) {
  const messages = useMessages(VideoPlayerTexts);
  const { createVideo = missingVideo } = useApp();
  const t = useTokens();
  const token = t.videoPlayer;
  const rowItem = useRowItem();
  const upTo = useUpTo(token.maxWidth);
  const reader = useScreenReader();
  const [layer, setLayer] = useState<VideoAdapter | null>(null);
  const [track, setTrack] = useState(0);
  const [muted, setMuted] = useState(false);
  const createAudio: CreateAudio = (_source, emit) => {
    const made = createVideo(source, emit);
    made.setMuted(muted);
    setLayer(made);
    return {
      play: () => made.play(),
      pause: () => made.pause(),
      seek: (to) => made.seek(to),
      setRate: (rate) => made.setRate(rate),
      dispose: () => {
        setLayer(null);
        made.dispose();
      },
    };
  };
  const player = useAudioPlayer({ source, createAudio, onPhaseChange: (phase) => phase === 'ended' && onEnd?.() });
  const { phase, position, duration } = player;
  const late = !['idle', 'waiting'].includes(useLoadingDelay(phase === 'loading'));
  const started = duration !== null;
  const caption = captions[track];
  const words = useCaption(caption?.source, position);
  const controls = useMediaControls(phase === 'playing');
  const shown = controls.shown || reader;
  const full = size === 'full';
  const corner = full ? 0 : t.surface.radius;
  // Satırlar arasındaki sessizlikte başlık geri gelmez, şerit boş bekler.
  const speaking = started && caption !== undefined && phase !== 'ended';
  const covered = started || poster !== undefined;
  const sayState = useAnnounceChange(phase === 'error' ? messages.error : late ? messages.loading : '');
  const band = [token.words.type, styles.center, { color: t.text.onMedia }];
  const mute = () => {
    layer?.setMuted(!muted);
    setMuted(!muted);
  };
  // Kontroller görünmezken dokunuş butona gitmez, yalnızca onları açar. Dokunuşun kendisi burada tutulmaz.
  const wake = () => {
    controls.wake();
    return false;
  };
  return (
    <View ref={ref} testID={testID} role="group" aria-label={title} onStartShouldSetResponderCapture={wake} style={[full ? [rowItem, styles.full] : upTo, style]}>
      {/* Kapak görseli yoksa bütün kart tek gece yüzeyidir ve köşesinden dev amblem taşar. */}
      <RowContext value={false}>
        <Surface
          tone="finale"
          emblem={covered ? 'none' : 'top-right'}
          rounded={!full}
          fill={full}
          padding="none"
          style={covered && { borderTopLeftRadius: corner * UNDER, borderTopRightRadius: corner * UNDER }}
        >
          <View
            style={[
              styles.picture,
              full ? styles.full : styles.wide,
              { minHeight: token.minHeight, borderTopLeftRadius: corner, borderTopRightRadius: corner },
              started && { backgroundColor: token.media },
            ]}
          >
            {/* Oran kendi boş kutusundadır. En küçük boyla aynı kutuda dursaydı Yoga dar telefonda boyu tutturmak için eni büyütür, görüntü karttan taşardı. */}
            {!full && <View testID="ratio" style={styles.ratio} />}
            {layer !== null && <View style={StyleSheet.absoluteFill}>{layer.view}</View>}
            {!started && poster !== undefined && <Image source={typeof poster === 'string' ? { uri: poster } : poster} style={[StyleSheet.absoluteFill, styles.poster]} resizeMode="cover" fadeDuration={0} accessible={false} />}
            <Animated.View
              testID="controls"
              style={[
                StyleSheet.absoluteFill,
                styles.controls,
                { opacity: shown ? 1 : t.opacity.hidden, pointerEvents: shown ? 'box-none' : 'none' },
                transition(t.motion.fade, 'opacity'),
              ]}
            >
              {started && <View style={[StyleSheet.absoluteFill, { backgroundColor: token.scrim, pointerEvents: 'none' }]} />}
              <View style={[styles.middle, { gap: t.space.sm }]}>
                {started && <JumpButton seconds={-videoJump} label={messages.backward(videoJump)} disabled={position === 0} onPress={() => player.seek(position - videoJump)} />}
                {/* Kapağın rengi ne olursa olsun sarı buton gece renginden bir halkanın içinde durur. */}
                <View key="play" style={{ padding: started ? 0 : token.ring, borderRadius: t.radius.full, backgroundColor: token.media }}>
                  <PlayButton
                    phase={phase}
                    words={messages}
                    size={full ? 'lg' : 'md'}
                    accent
                    onPress={() => {
                      sayState();
                      player.toggle();
                    }}
                  />
                </View>
                {started && <JumpButton seconds={videoJump} label={messages.forward(videoJump)} disabled={position >= duration} onPress={() => player.seek(position + videoJump)} />}
              </View>
              {started && (
                <>
                  <View
                    style={[
                      styles.bar,
                      { bottom: token.gap, left: token.gap, right: token.gap, height: token.bar.height, paddingHorizontal: token.bar.padding, borderRadius: token.bar.radius, backgroundColor: token.bar.fill },
                    ]}
                  >
                    <Scrubber inline label={messages.position} position={position} duration={duration} describe={messages.time} onSeek={player.seek} />
                  </View>
                  <View style={[styles.tools, { top: token.gap, right: token.gap, gap: token.gap }]}>
                    <IconButton
                      size="md"
                      icon={SubtitlesIcon}
                      label={`${messages.captions}: ${caption?.label ?? messages.captionsOff}`}
                      variant={caption ? 'primary' : 'secondary'}
                      onPress={() => setTrack(track + 1 < captions.length ? track + 1 : -1)}
                    />
                    <IconButton size="md" icon={muted ? SoundOffIcon : ListenIcon} label={muted ? messages.soundOn : messages.soundOff} variant="secondary" onPress={mute} />
                    {layer?.fullScreen && <IconButton size="md" icon={FullScreenIcon} label={messages.fullScreen} variant="secondary" onPress={layer.fullScreen} />}
                  </View>
                </>
              )}
            </Animated.View>
          </View>
          <View style={[styles.words, { padding: token.words.padding, minHeight: 2 * token.words.type.lineHeight + 2 * token.words.padding }]}>
            {phase === 'error' ? (
              <Text style={band} textBreakStrategy="balanced">
                {messages.error}
              </Text>
            ) : speaking ? (
              <Text style={band} textBreakStrategy="balanced" accessibilityLanguage={caption.lang}>
                {words}
              </Text>
            ) : (
              <Heading level={level} size="card" align="center">
                {title}
              </Heading>
            )}
          </View>
        </Surface>
      </RowContext>
    </View>
  );
}

const styles = StyleSheet.create({
  full: { flex: 1 },
  wide: { width: '100%' },
  ratio: { width: '100%', aspectRatio: 16 / 9 },
  picture: { overflow: 'hidden' },
  poster: { width: '100%', height: '100%' },
  controls: { alignItems: 'center', justifyContent: 'center' },
  middle: { flexDirection: 'row', alignItems: 'center' },
  bar: { position: 'absolute', flexDirection: 'row', alignItems: 'center' },
  tools: { position: 'absolute', flexDirection: 'row' },
  words: { justifyContent: 'center' },
  center: { textAlign: 'center' },
});
