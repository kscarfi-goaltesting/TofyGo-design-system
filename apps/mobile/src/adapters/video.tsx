import { createRef } from 'react';
import { StyleSheet } from 'react-native';
import { createVideoPlayer, VideoView } from 'expo-video';
import type { CreateVideo } from '@tofygo/react-native';

/** Videoyu çalan parça. Kontrolleri `VideoPlayer` çizer, burada yalnızca görüntü durur. */
export const createVideo: CreateVideo = (source, emit) => {
  const player = createVideoPlayer(source);
  player.timeUpdateEventInterval = 0.25;
  const view = createRef<VideoView>();
  const watches = [
    player.addListener('statusChange', ({ status }) => {
      if (status === 'error') emit({ type: 'error' });
      if (status === 'loading') emit({ type: 'waiting' });
      if (status === 'readyToPlay') emit({ type: 'ready', duration: player.duration });
    }),
    player.addListener('playingChange', ({ isPlaying }) => {
      if (isPlaying) emit({ type: 'playing' });
    }),
    player.addListener('timeUpdate', ({ currentTime }) => emit({ type: 'time', position: currentTime })),
    player.addListener('playToEnd', () => {
      // Android durdurulmayan videoyu, çubuk geri çekilince kendiliğinden sürdürür.
      player.pause();
      emit({ type: 'ended' });
    }),
  ];
  return {
    view: <VideoView ref={view} player={player} nativeControls={false} contentFit="contain" style={StyleSheet.absoluteFill} />,
    play: () => player.play(),
    pause: () => player.pause(),
    seek: (position) => {
      player.currentTime = position;
    },
    setRate: (rate) => {
      player.playbackRate = rate;
    },
    setMuted: (muted) => {
      player.muted = muted;
    },
    fullScreen: () => void view.current?.enterFullscreen(),
    dispose: () => {
      for (const watch of watches) watch.remove();
      player.release();
    },
  };
};
