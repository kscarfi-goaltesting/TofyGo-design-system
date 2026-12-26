import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { useAudioPlayer, useLoadingDelay, useMediaControls, useMessages, videoJump, VideoPlayerTexts, type CreateAudio, type VideoPlayerProps as CoreVideoPlayerProps } from '@ds/core';
import { ExitFullScreenIcon, FullScreenIcon, ListenIcon, SoundOffIcon, SubtitlesIcon } from '@ds/icons';
import { Heading } from '../Heading/Heading.tsx';
import { IconButton } from '../IconButton/IconButton.tsx';
import { Surface } from '../Surface/Surface.tsx';
import { mediaAdapter } from '../internal/audio.ts';
import { cx } from '../internal/cx.ts';
import { JumpButton, PlayButton } from '../internal/play-button.tsx';
import { useMergedRef } from '../internal/refs.ts';
import { Scrubber } from '../internal/scrubber.tsx';
import type { WebProps } from '../internal/web-props.ts';

export interface VideoPlayerProps extends CoreVideoPlayerProps, WebProps<HTMLDivElement> {}

export function VideoPlayer({ title, level = 3, source, captions, poster, onEnd, size = 'md', testID, className, id, ref }: VideoPlayerProps) {
  const messages = useMessages(VideoPlayerTexts);
  const root = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  // Video öğesi sayfada durur; çekirdek onu sesle aynı arayüzden yönetir.
  const createAudio: CreateAudio = (_source, emit) => mediaAdapter(video.current!, emit);
  const player = useAudioPlayer({ source, createAudio, onPhaseChange: (phase) => phase === 'ended' && onEnd?.() });
  const { phase, position, duration } = player;
  const late = !['idle', 'waiting'].includes(useLoadingDelay(phase === 'loading'));
  const started = duration !== null;
  const [track, setTrack] = useState(0);
  const [muted, setMuted] = useState(false);
  const caption = captions[track];
  const words = useCaption(video, track);
  const { shown, wake } = useMediaControls(phase === 'playing');
  const screen = useFullScreen(root);
  const full = size === 'full' || screen.active;
  // Satırlar arasındaki sessizlikte başlık geri gelmez, şerit boş bekler.
  const speaking = started && caption !== undefined && phase !== 'ended';
  const covered = started || poster !== undefined;
  return (
    <div ref={useMergedRef(ref, root)} id={id} role="group" aria-label={title} className={cx('ds-video-player', className)} data-full={full || undefined} data-testid={testID} onPointerMove={wake} onPointerDown={wake}>
      {/* Kapak görseli yoksa bütün kart tek gece yüzeyidir ve köşesinden dev amblem taşar. */}
      <Surface tone="finale" emblem={covered ? 'none' : 'top-right'} rounded={!full} fill={full} padding="none" className={covered ? 'ds-video-player__under' : undefined}>
        <div className="ds-video-player__picture" data-started={started || undefined}>
          <video ref={video} className="ds-video-player__video" src={String(source)} poster={poster === undefined ? undefined : String(poster)} preload="none" playsInline muted={muted} aria-hidden="true" tabIndex={-1}>
            {captions.map(({ source: file, lang, label }) => (
              <track key={file} kind="captions" src={file} srcLang={lang} label={label} />
            ))}
          </video>
          <div className="ds-video-player__controls" data-hidden={!shown || undefined} data-started={started || undefined}>
            <div className="ds-video-player__middle">
              {started && <JumpButton seconds={-videoJump} label={messages.backward(videoJump)} disabled={position === 0} onPress={() => player.seek(position - videoJump)} />}
              <span key="play" className="ds-video-player__play">
                <PlayButton phase={phase} words={messages} onPress={player.toggle} size={size === 'full' ? 'lg' : 'md'} accent />
              </span>
              {started && <JumpButton seconds={videoJump} label={messages.forward(videoJump)} disabled={position >= duration} onPress={() => player.seek(position + videoJump)} />}
            </div>
            {started && (
              <>
                <div className="ds-video-player__bar">
                  <Scrubber inline label={messages.position} position={position} duration={duration} describe={messages.time} onSeek={player.seek} />
                </div>
                <div className="ds-video-player__tools">
                  <IconButton
                    size="md"
                    icon={SubtitlesIcon}
                    label={`${messages.captions}: ${caption?.label ?? messages.captionsOff}`}
                    variant={caption ? 'primary' : 'secondary'}
                    onPress={() => setTrack(track + 1 < captions.length ? track + 1 : -1)}
                  />
                  <IconButton size="md" icon={muted ? SoundOffIcon : ListenIcon} label={muted ? messages.soundOn : messages.soundOff} variant="secondary" onPress={() => setMuted(!muted)} />
                  {screen.can && <IconButton size="md" icon={screen.active ? ExitFullScreenIcon : FullScreenIcon} label={screen.active ? messages.exitFullScreen : messages.fullScreen} variant="secondary" onPress={screen.toggle} />}
                </div>
              </>
            )}
          </div>
        </div>
        <div className="ds-video-player__words">
          <Heading level={level} size="card" className={cx((speaking || phase === 'error') && 'ds-hidden')}>
            {title}
          </Heading>
          {phase === 'error' ? <p>{messages.error}</p> : speaking && <p lang={caption.lang}>{words}</p>}
        </div>
      </Surface>
      <span className="ds-hidden" role="status">
        {phase === 'error' ? messages.error : late ? messages.loading : ''}
      </span>
    </div>
  );
}

/** Seçili altyazının o anki satırı. Dosyayı ve zamanı tarayıcı okur, yazıyı biz gösteririz. */
function useCaption(video: React.RefObject<HTMLVideoElement | null>, index: number) {
  const [words, setWords] = useState('');
  useEffect(() => {
    const tracks = [...(video.current?.textTracks ?? [])];
    tracks.forEach((track, at) => {
      track.mode = at === index ? 'hidden' : 'disabled';
    });
    const track = tracks[index];
    if (!track) return;
    const read = () => {
      const cues = [...(track.activeCues ?? [])] as VTTCue[];
      setWords(cues.map((cue) => cue.getCueAsHTML().textContent).join('\n'));
    };
    track.addEventListener('cuechange', read);
    return () => {
      track.removeEventListener('cuechange', read);
      setWords('');
    };
  }, [video, index]);
  return words;
}

const onFullScreenChange = (notify: () => void) => {
  document.addEventListener('fullscreenchange', notify);
  return () => document.removeEventListener('fullscreenchange', notify);
};

/** Video değil çerçevenin kendisi büyür: altyazı ve butonlar tam ekranda da bizimkilerdir. */
function useFullScreen(root: React.RefObject<HTMLDivElement | null>) {
  const can = useSyncExternalStore(onFullScreenChange, () => document.fullscreenEnabled, () => false);
  const active = useSyncExternalStore(onFullScreenChange, () => root.current !== null && document.fullscreenElement === root.current, () => false);
  // Tarayıcı izin vermezse video olduğu yerde oynamayı sürdürür.
  const toggle = () => void (active ? document.exitFullscreen() : root.current?.requestFullscreen())?.catch(() => {});
  return { can, active, toggle };
}
