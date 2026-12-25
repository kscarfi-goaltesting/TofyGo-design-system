import { SoundWelcome } from '@ds/ui';

export default function Example({ onStart = () => {} }: { onStart?: () => void }) {
  // Seçimi oynatıcı saklar. Uygulama yalnızca sorunun sorulduğunu hatırlar.
  return <SoundWelcome onDone={onStart} />;
}
