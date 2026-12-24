import { Text, useReducedMotion } from '@tofygo/react-native';

// Token okuyan hareket kendiliğinden azalır: süresi 0 olur, son kare 150 ms içinde belirir.
// Bu kanca yalnızca kendi hazırladığın video, çizim ya da oynatıcı için gerekir.
export default function MyScene() {
  const reduced = useReducedMotion();

  return <Text>{reduced ? 'Still picture' : 'Moving picture'}</Text>;
}
