import { warnOnce, type CreateAudio } from '@tofygo/core';

/** Uygulama çalıcı vermediyse: çocuk sessizlikte beklemez, "ses yok" cümlesini görür. */
export const missingAudio: CreateAudio = (_source, emit) => {
  warnOnce('audio:missing', 'Native\'de sesi uygulama çalar. TofyProvider\'a `createAudio` ver, örneğin expo-audio ile.');
  const nothing = () => {};
  return { play: () => emit({ type: 'error' }), pause: nothing, seek: nothing, setRate: nothing, dispose: nothing };
};
