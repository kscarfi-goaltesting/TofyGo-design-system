import type { CreateSpeech, SpeechAdapterEvent } from '@ds/core';

/** Örnek ses: gerçek mikrofonu açmaz, konuşmaya benzeyen bir yükseklik verir. */
export const sampleVoice: CreateSpeech = (emit: (event: SpeechAdapterEvent) => void) => {
  let timer: ReturnType<typeof setInterval> | undefined;
  let tick = 0;
  const quiet = () => clearInterval(timer);
  return {
    start() {
      quiet();
      tick = 0;
      emit({ type: 'listening' });
      timer = setInterval(() => {
        tick += 1;
        // Üç hece: her biri yükselir ve iner.
        const syllable = Math.max(0, Math.sin((tick / 6.5) * Math.PI));
        emit({ type: 'level', level: tick > 20 ? 0 : syllable * (0.7 + 0.3 * Math.sin(tick)) });
        if (tick === 26) {
          quiet();
          emit({ type: 'processing' });
          setTimeout(() => emit({ type: 'heard', text: '' }), 260);
        }
      }, 80);
    },
    stop() {
      quiet();
      emit({ type: 'processing' });
      setTimeout(() => emit({ type: 'heard', text: '' }), 260);
    },
    cancel: quiet,
    dispose: quiet,
  };
};

/** Gerçek mikrofon: yalnızca yüksekliği ölçer, sesi kaydetmez, hiçbir yere göndermez. Sözü tanımaz; yarım saniye ses duyunca "duyuldu" der. */
export const realVoice: CreateSpeech = (emit) => {
  let stream: MediaStream | undefined;
  let context: AudioContext | undefined;
  let timer: ReturnType<typeof setInterval> | undefined;
  let voiced = 0;
  let still = 0;
  const close = () => {
    clearInterval(timer);
    stream?.getTracks().forEach((track) => track.stop());
    void context?.close();
    stream = context = undefined;
  };
  const finish = () => {
    close();
    emit({ type: 'processing' });
    setTimeout(() => emit(voiced >= 5 ? { type: 'heard', text: '' } : { type: 'not-heard' }), 260);
  };
  return {
    start() {
      voiced = still = 0;
      navigator.mediaDevices.getUserMedia({ audio: true }).then(
        (live) => {
          stream = live;
          context = new AudioContext();
          const meter = context.createAnalyser();
          meter.fftSize = 1024;
          context.createMediaStreamSource(live).connect(meter);
          const wave = new Float32Array(meter.fftSize);
          emit({ type: 'listening' });
          timer = setInterval(() => {
            meter.getFloatTimeDomainData(wave);
            const power = Math.sqrt(wave.reduce((sum, value) => sum + value * value, 0) / wave.length);
            const level = Math.min(1, Math.max(0, (20 * Math.log10(power + 1e-6) + 50) / 36));
            emit({ type: 'level', level });
            if (level > 0.25) [voiced, still] = [voiced + 1, 0];
            else if (voiced >= 5 && ++still > 9) finish();
          }, 80);
        },
        () => emit({ type: 'denied' }),
      );
    },
    stop: finish,
    cancel: close,
    dispose: close,
  };
};
