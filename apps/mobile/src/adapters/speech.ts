import type { CreateSpeech } from '@tofygo/react-native';

/** Çocuk izni vermediyse `listen` bunu fırlatır. */
export class NotAllowed extends Error {}

export interface ListenOptions {
  /** Çocuk vazgeçince kesilir: mikrofon kapanır, ses atılır. */
  signal: AbortSignal;
  /** İkinci dokunuşta çözülür: konuşma bitti, sözü yazıya çevir. */
  finished: Promise<void>;
  /** Mikrofon açıldı. Dalga bundan sonra görünür. */
  onStart: () => void;
  /** Sesin yüksekliği, 0 ile 1 arası. */
  onLevel: (level: number) => void;
}

/**
 * Uygulamanın konuşma tanıma hizmetini `SpeakButton`’a bağlar.
 * `listen` izni ister, dinler ve duyduğu sözü döndürür. Hiçbir şey duymadıysa `null`.
 */
export const speechWith =
  (listen: (options: ListenOptions) => Promise<string | null>): CreateSpeech =>
  (emit) => {
    let turn: { abort: AbortController; finish: () => void } | null = null;
    const cancel = () => {
      turn?.abort.abort();
      turn = null;
    };
    return {
      start: () => {
        const abort = new AbortController();
        let finish = () => {};
        const finished = new Promise<void>((resolve) => (finish = resolve));
        turn = { abort, finish };
        listen({ signal: abort.signal, finished, onStart: () => emit({ type: 'listening' }), onLevel: (level) => emit({ type: 'level', level }) }).then(
          (text) => abort.signal.aborted || emit(text === null ? { type: 'not-heard' } : { type: 'heard', text }),
          (error: unknown) => abort.signal.aborted || emit({ type: error instanceof NotAllowed ? 'denied' : 'unavailable' }),
        );
      },
      stop: () => {
        turn?.finish();
        emit({ type: 'processing' });
      },
      cancel,
      dispose: cancel,
    };
  };
