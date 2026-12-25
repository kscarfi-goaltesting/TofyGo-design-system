import { overlapping } from '../rules.ts';
import type { SoundOutput, Voice } from '../timeline.ts';
import { enter, wake } from './stage.ts';

type Files = Readonly<Record<string, () => Promise<{ default: string }>>>;
/** Dosyaların listesi de ses açılınca iner: sesi açmayan kişi onu taşımaz. */
const list = async () => (await import('../../generated/files.js')).soundFiles as Files;
/** Dosyaların örnek hızı. Çözme sahne kurulmadan önce de yapılabilsin diye ayrı bir bağlamda olur. */
const rate = 48_000;
/** Aynı anda inen dosya. Uygulamanın kendi isteklerine yer kalır. */
const lanes = 3;
/** Uyuyan sahne bu sürede açılmazsa ses atılır, ms. Dokunuştan bu kadar sonra gelen ses yersizdir. */
const patience = 150;
/** Kulaklık gecikmesi için en çok bu kadar beklenir, ms. */
const longestDelay = 400;

/** Efektler çözülmüş olarak bellekte durur; her çalışta yalnızca küçük bir kaynak düğümü kurulur. */
export function webSounds(): SoundOutput {
  const loads = new Map<string, Promise<void>>();
  const ready = new Map<string, AudioBuffer>();
  let opened = false;
  let leave: (() => void) | undefined;
  /** Süren ses ve yerini ona bırakmakta olanlar. */
  let voices: Voice[] = [];
  /** Sayfa gizlenince süren ses biter; dönünce yarım kalan ses duyulmaz. */
  const hold = () => (leave ??= enter((awake) => awake || voices.forEach((voice) => voice.fade(0))));

  const decode = async (file: string): Promise<AudioBuffer> => {
    const { default: data } = await (await list())[file]!();
    const bytes = Uint8Array.from(atob(data), (letter) => letter.charCodeAt(0));
    return new OfflineAudioContext(1, 1, rate).decodeAudioData(bytes.buffer);
  };
  const load = (file: string): Promise<void> => {
    const known = loads.get(file);
    if (known) return known;
    const job: Promise<void> = decode(file).then(
      (buffer) => void (loads.get(file) === job && ready.set(file, buffer)),
      // Ağ koptu ya da tarayıcı biçimi açamadı: an sessiz geçer, sonraki istek yeniden dener.
      () => void loads.delete(file),
    );
    loads.set(file, job);
    return job;
  };

  return {
    open(names) {
      if (opened) return;
      opened = true;
      hold();
      const queue = [...names];
      const lane = async () => {
        for (let file = queue.shift(); file && opened; file = queue.shift()) await load(file);
      };
      for (let count = 0; count < lanes; count++) void lane();
    },
    close() {
      opened = false;
      leave?.();
      leave = undefined;
      loads.clear();
      ready.clear();
    },
    load(file) {
      hold();
      wake();
      return load(file);
    },
    play(file, gain, lead) {
      const buffer = ready.get(file);
      if (!buffer) return void load(file);
      const context = wake();
      if (!context) return undefined;
      const source = context.createBufferSource();
      const level = context.createGain();
      source.buffer = buffer;
      level.gain.value = gain;
      source.connect(level).connect(context.destination);
      source.start(0, lead / 1000);
      if (context.state !== 'running') setTimeout(() => context.state !== 'running' && level.disconnect(), patience);
      const voice: Voice = {
        late: Math.min(longestDelay, 1000 * ((context.baseLatency || 0) + (context.outputLatency || 0))),
        fade(ms) {
          const now = context.currentTime;
          const end = now + ms / 1000;
          level.gain.setValueAtTime(gain, now);
          level.gain.linearRampToValueAtTime(0, end);
          source.stop(end);
        },
      };
      voices = [...voices, voice].slice(-overlapping);
      return voice;
    },
  };
}
