import { Image as NativeImage, StyleSheet, View } from 'react-native';
import type { SceneName, WordName } from '@tofygo/art';
import { sceneSources, wordSources } from '@tofygo/art/native';
import type { ImageRatio, ImageSource } from '@tofygo/core';
import { Image } from '../Image/Image.tsx';
import { useTokens } from '../TofyProvider/context.ts';

export interface PictureProps {
  /** Uygulamanın görseli. Öbür ikisinden önce gelir. */
  source?: ImageSource | undefined;
  word?: WordName | undefined;
  scene?: SceneName | undefined;
  alt: string;
  ratio: ImageRatio;
  corner: 'inner' | 'card';
}

/** Sorunun görseli: uygulamanın dosyası ya da markanın çizimi, aynı çerçevede. LearningImage ve ProcessFrames bunu çizer. */
export function Picture({ source, word, scene, alt, ratio, corner }: PictureProps) {
  const t = useTokens();
  const art = source !== undefined ? undefined : word ? wordSources[word] : scene && sceneSources[scene];
  if (!art) return <Image source={source ?? ''} alt={alt} ratio={ratio} corner={corner} />;
  const [across, down] = ratio.split(':').map(Number) as [number, number];
  return (
    // Çizim paketin içindedir: yüklenmesi beklenmez, zemin göstermez.
    <View {...(alt !== '' && { accessible: true, role: 'img', 'aria-label': alt })} style={[styles.frame, { aspectRatio: across / down, borderRadius: t.image.radius[corner], backgroundColor: word ? t.surface.picture : t.surface.default }]}>
      {/* Kelime çizimi beyaz kartın ortasında durur, kırpılmaz. */}
      <NativeImage aria-hidden source={art} resizeMode={word ? 'contain' : 'cover'} fadeDuration={0} style={word ? styles.word : styles.scene} />
    </View>
  );
}

const styles = StyleSheet.create({
  frame: { width: '100%', overflow: 'hidden' },
  word: { position: 'absolute', top: '8%', left: '8%', width: '84%', height: '84%' },
  scene: { width: '100%', height: '100%' },
});
