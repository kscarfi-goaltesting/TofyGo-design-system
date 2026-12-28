/** Sayfanın tek ses sahnesi. Efekt de müzik de aynı `AudioContext` içinde çalar; tarayıcı çoğunu birden açtırmaz. */
let context: AudioContext | undefined;
/** Sahneyi kullananlar. Boşalınca sahne uyur, dinleyici kalmaz. */
const users = new Set<(awake: boolean) => void>();
const gestures = ['pointerdown', 'pointerup', 'touchend', 'keydown', 'click'];
/** Son çıkandan sonra sahne bu kadar bekleyip uyur, ms. Hemen uyusaydı sönmekte olan ses donar, bir sonraki açılışta duyulurdu. */
const linger = 100;

const hidden = () => document.visibilityState === 'hidden';
const tell = (awake: boolean) => users.forEach((user) => user(awake));

/** Sunucuda ve eski tarayıcıda ses yoktur, kimse hata görmez. */
export const canHear = (): boolean => typeof document === 'object' && typeof AudioContext === 'function' && typeof OfflineAudioContext === 'function';
/** Tarayıcı ses ve titreşimi kullanıcı sayfaya bir kez dokunduktan sonra verir. Önceki istek konsola uyarı yazar. */
export const touched = (): boolean => !hidden() && (navigator.userActivation?.hasBeenActive ?? true);

/** Sahneyi kurar ve uyandırır. Kullanıcı daha dokunmadıysa ya da cihaz ses açamıyorsa sahne yoktur. */
export function wake(): AudioContext | undefined {
  if (!touched()) return context;
  try {
    const known = context;
    context ??= new AudioContext({ latencyHint: 'interactive' });
    // Dokunuşun içinde kurulan sahne baştan uyanık olabilir: dokunuşu bekleyen müzik haberi yine alır.
    if (!known || known.state !== 'running') void context.resume().then(() => tell(true), () => {});
  } catch {
    // Ses donanımı meşgul: bir sonraki dokunuşta yeniden denenir.
  }
  return context;
}
const wakeOnTouch = () => void wake();
/** Arka plandaki sekme susar. Dönünce müzik kaldığı yerden sürer. */
const follow = () => {
  if (!context) return;
  if (hidden()) {
    tell(false);
    void context.suspend();
  } else wake();
};

const listen = (how: 'addEventListener' | 'removeEventListener') => {
  // Telefon araması sahneyi uyutabilir: dokunuşlar yalnızca ilk seferde değil, hep dinlenir.
  for (const type of gestures) document[how](type, wakeOnTouch, { capture: true, passive: true });
  document[how]('visibilitychange', follow);
};
/** Sahneye girer. `user`, sahne uyanınca `true`, sayfa gizlenince `false` ile çağrılır. Dönen işlev sahneden çıkar. */
export function enter(user: (awake: boolean) => void): () => void {
  if (!users.size) listen('addEventListener');
  users.add(user);
  return () => {
    if (!users.delete(user) || users.size) return;
    listen('removeEventListener');
    setTimeout(() => users.size || void context?.suspend(), linger);
  };
}
