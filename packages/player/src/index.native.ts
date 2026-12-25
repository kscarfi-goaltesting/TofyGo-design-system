import { Platform } from 'react-native';
import { android, ios } from './data.ts';
import { canFeel, feel } from './native/haptics.ts';
import { nativeSounds } from './native/sounds.ts';
import { buildPlayer, type PlayerOptions, type SoundPlayer } from './player.ts';

export { aloud } from './native/mode.ts';
export type { PlayerOptions, PlayerSettings, SoundPlayer } from './player.ts';

/**
 * Anların sesini ve titreşimini veren oynatıcı. Uygulama açılırken bir kez, bileşenlerin dışında kurulur: `<AppProvider player={player}>`.
 * Üç kanal da kapalı başlar ve kapalıyken hiçbir dosya yüklenmez. Sesi `expo-audio`, titreşimi `expo-haptics` verir.
 */
export function createPlayer(options?: PlayerOptions): SoundPlayer {
  return buildPlayer({ sound: nativeSounds(), haptic: canFeel() ? feel : undefined, feels: Platform.OS === 'ios' ? ios : android }, options);
}
