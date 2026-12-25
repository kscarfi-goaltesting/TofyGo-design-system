import { createPlayer } from '@ds/player/native';
import { createMusic } from '@ds/player/native/music';

/** Uygulamanın tek oynatıcısı. Üç kanal da kapalı başlar, `tofygo://sound` sayfasından açılır; seçim uygulama kapanana kadar kalır. */
export const player = createPlayer();
export const music = createMusic(player);
