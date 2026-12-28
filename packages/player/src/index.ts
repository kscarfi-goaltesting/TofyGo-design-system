import { web } from './data.ts';
import { buildPlayer, type PlayerOptions, type SoundPlayer } from './player.ts';
import { webSounds } from './web/sounds.ts';
import { canHear } from './web/stage.ts';
import { canVibrate, vibrate } from './web/vibrate.ts';

export type { PlayerOptions, PlayerSettings, SoundPlayer } from './player.ts';

/**
 * Anların sesini ve titreşimini veren oynatıcı. Uygulama açılırken bir kez, bileşenlerin dışında kurulur: `<AppProvider player={player}>`.
 * Üç kanal da kapalı başlar ve kapalıyken ağdan hiçbir şey inmez. Çalışmayan cihazda sessiz kalır, hata vermez.
 */
export function createPlayer(options?: PlayerOptions): SoundPlayer {
  return buildPlayer({ sound: canHear() ? webSounds() : undefined, haptic: canVibrate() ? vibrate : undefined, feels: web }, options);
}
