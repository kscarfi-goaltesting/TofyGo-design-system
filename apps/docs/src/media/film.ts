/** H.264 çözmeyen tarayıcı (Chromium'un açık sürümü) açık biçimi ister. Telefonda tarayıcı yoktur, filmi uygulama oynatır. */
const open = typeof document !== 'undefined' && !document.createElement('video').canPlayType('video/mp4; codecs="avc1.64001E"');

/** Hikâyelerin on iki saniyelik örnek filmi: İstanbul çiziminin üstünde yalnızca kamera gezer, sesi yoktur. İki Storybook `film` klasörünü sunar. */
export const film = `a-morning-in-istanbul.${open ? 'webm' : 'mp4'}`;
