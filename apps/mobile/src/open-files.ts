import { createAudioPlayer, type AudioSource } from 'expo-audio';

/** Bir dosya bu sürede açılmazsa açılmamış sayılır, ms. */
const patience = 5000;

/** Telefonun kendi çözücüsü dosyayı açıyor mu? Süresi okunan dosya açılmıştır; çalınmaz, ses çıkmaz. */
const opens = (source: AudioSource): Promise<boolean> =>
  new Promise((done) => {
    const player = createAudioPlayer(source, { updateInterval: 60_000 });
    const end = (opened: boolean) => {
      clearTimeout(timer);
      watch.remove();
      player.release();
      done(opened);
    };
    const timer = setTimeout(() => end(false), patience);
    const watch = player.addListener('playbackStatusUpdate', ({ error, isLoaded, duration }) => {
      if (error) end(false);
      else if (isLoaded && duration > 0) end(true);
    });
  });

/** Açılmayanların adları. Dosyalar sırayla açılır: Android bir uygulamaya 40 ses kanalı verir. Her dosyadan sonra `tell`, kaçının denendiğini alır. */
export async function unopened(files: Readonly<Record<string, AudioSource>>, tell?: (tried: number) => void): Promise<string[]> {
  const left: string[] = [];
  for (const [index, name] of Object.keys(files).entries()) {
    if (!(await opens(files[name]!).catch(() => false))) left.push(name);
    tell?.(index + 1);
  }
  return left;
}
