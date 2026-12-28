import { useEffect } from 'react';
import { systemClock, type Clock } from './clock.ts';
import { useMachine, type MachineSpec } from './machine.ts';
import { timing } from './timing.ts';

/** Sorunun bulunduğu an. `checking`: şık seçildi, sonucu henüz gelmedi. */
export type AnswerFlowPhase = 'idle' | 'checking' | 'correct' | 'not-yet' | 'hint' | 'revealed';

/** Geri bildirim çubuğunun hâli. */
export type AnswerFeedbackKind = Exclude<AnswerFlowPhase, 'idle' | 'checking'>;

/** Tek bir şıkkın hâli. */
export type AnswerFlowOptionStatus = 'idle' | 'selected' | 'correct' | 'not-yet' | 'revealed' | 'disabled';

/** Bir sorunun durumu. */
export interface AnswerFlowState {
  phase: AnswerFlowPhase;
  /** Son dokunulan şık. */
  chosen: string | null;
  /** Denenmiş, henüz olmayan şıklar; deneme sırasıyla. */
  missed: readonly string[];
  /** Verilen cevap sayısı. */
  attempts: number;
  /** Doğru şık. Yalnızca bulununca ya da gösterilince dolar. */
  answer: string | null;
  /** Hareket bitti ya da dokunuşla kesildi. */
  settled: boolean;
}

/** Soruya olabilecekler. */
export type AnswerFlowEvent =
  | { type: 'choose'; id: string; correct?: boolean | undefined }
  | { type: 'resolve'; correct: boolean; answer?: string | undefined }
  | { type: 'settle' }
  | { type: 'proceed' };

/** Sorunun kuralları. */
export interface AnswerFlowConfig {
  /** Doğru şık. Sonuç sunucudan geliyorsa verilmez; o zaman `resolve` çağrılır. */
  answer?: string | undefined;
  /** Bu soruda ipucu var mı? Yoksa ikinci yanlışta da yeniden dinlenir. */
  hasHint?: boolean | undefined;
  /** İpucunun geldiği yanlış sayısı. */
  hintAfter?: number | undefined;
  /** Cevabın sakince gösterildiği yanlış sayısı. */
  revealAfter?: number | undefined;
}

/** Soru bitti mi? Doğru bulundu ya da cevap gösterildi. */
export function isAnswerFinished(state: AnswerFlowState): boolean {
  return state.phase === 'correct' || state.phase === 'revealed';
}

/** İpucunun sırası geldi mi? */
function reachesHint({ hasHint = true, hintAfter = 2 }: AnswerFlowConfig, missed: readonly string[]): boolean {
  return hasHint && missed.length >= hintAfter;
}

/** Çubuğun göstereceği hâl. Çubuk kapalıysa `null`. */
export function answerFeedback(state: AnswerFlowState): AnswerFeedbackKind | null {
  return state.phase === 'idle' || state.phase === 'checking' ? null : state.phase;
}

/**
 * Cevap anının kuralı: önce yeniden dinle, sonra ipucu, en son cevap.
 * İlk yanlışta doğru şık açılmaz, hak sayılmaz, öbür şıklar açık kalır.
 */
export function answerFlow(config: AnswerFlowConfig = {}): MachineSpec<AnswerFlowState, AnswerFlowEvent> {
  const { answer, revealAfter = 3 } = config;

  const resolve = (state: AnswerFlowState, chosen: string, correct: boolean, known?: string): AnswerFlowState => {
    const attempts = state.attempts + 1;
    if (correct) return { ...state, phase: 'correct', chosen, attempts, answer: chosen, settled: false };
    const missed = [...state.missed, chosen];
    if (missed.length >= revealAfter) {
      return { phase: 'revealed', chosen, missed, attempts, answer: known ?? answer ?? null, settled: false };
    }
    const phase = reachesHint(config, missed) ? 'hint' : 'not-yet';
    return { phase, chosen, missed, attempts, answer: null, settled: false };
  };

  return {
    initial: { phase: 'idle', chosen: null, missed: [], attempts: 0, answer: null, settled: true },
    reduce(state, event) {
      switch (event.type) {
        case 'choose': {
          if (isAnswerFinished(state) || state.phase === 'checking' || state.missed.includes(event.id)) return state;
          const correct = event.correct ?? (answer === undefined ? undefined : event.id === answer);
          if (correct !== undefined) return resolve(state, event.id, correct);
          return { ...state, phase: 'checking', chosen: event.id, settled: true };
        }
        case 'resolve':
          if (state.phase !== 'checking' || state.chosen === null) return state;
          return resolve(state, state.chosen, event.correct, event.answer);
        case 'settle':
          return state.settled ? state : { ...state, settled: true };
        case 'proceed':
          if (state.phase !== 'not-yet' && state.phase !== 'hint') return state;
          return { ...state, phase: 'idle', chosen: null, settled: true };
      }
    },
  };
}

/** Şıkkın o andaki hâli ve dokunulup dokunulamayacağı. */
export function answerOption(state: AnswerFlowState, id: string): { status: AnswerFlowOptionStatus; isOpen: boolean } {
  const isOpen = !isAnswerFinished(state) && state.phase !== 'checking' && !state.missed.includes(id);
  if (state.answer === id) return { status: state.phase === 'revealed' ? 'revealed' : 'correct', isOpen: false };
  if (state.phase === 'checking' && state.chosen === id) return { status: 'selected', isOpen: false };
  if ((state.phase === 'not-yet' || state.phase === 'hint') && state.chosen === id) return { status: 'not-yet', isOpen: false };
  return { status: state.missed.includes(id) ? 'disabled' : 'idle', isOpen };
}

/** Cevap anının bir adımı: ne zaman başlar, ne kadar sürer. */
export interface AnswerTimelineStep {
  part: 'color' | 'mark' | 'bar' | 'character';
  start: number;
  duration: number;
}

/** Cevap anının sırası: renk, işaret ve çubuk, en son karakter. Karakter arayüz durunca başlar. */
export function answerTimeline(kind: AnswerFeedbackKind): { steps: readonly AnswerTimelineStep[]; total: number } {
  const mark = kind === 'not-yet' || kind === 'hint' ? timing.answerRetryTurn : timing.answerBar;
  const character = kind === 'correct' ? timing.characterCorrect : kind === 'not-yet' ? timing.characterNotYet : 0;
  const steps: AnswerTimelineStep[] = [
    { part: 'color', start: 0, duration: timing.answerColor },
    { part: 'mark', start: timing.answerColor, duration: mark },
    { part: 'bar', start: timing.answerColor, duration: timing.answerBar },
  ];
  const quiet = timing.answerColor + Math.max(mark, timing.answerBar);
  if (character > 0) steps.push({ part: 'character', start: quiet, duration: character });
  return { steps, total: quiet + character };
}

/** `useAnswerFlow` ayarları. */
export interface AnswerFlowOptions extends AnswerFlowConfig {
  /** Soru değişince değişir: şıklar yeniden açılır, denemeler baştan sayılır. */
  questionId?: string | number | undefined;
  /** Şık seçilince. Sonuç sunucudan geliyorsa istek burada başlar. */
  onChoose?: ((id: string) => void) | undefined;
  /** Soru bitince bir kez. `correct`, çocuk kendisi bulduysa doğrudur. */
  onResult?: ((attempts: number, correct: boolean) => void) | undefined;
  clock?: Clock | undefined;
}

/** Sorunun durumu ve yapılabilecekler. */
export interface AnswerFlow extends AnswerFlowState {
  /** Çubuğun hâli. Çubuk kapalıysa `null`. */
  feedback: AnswerFeedbackKind | null;
  /** Doğru bulundu ya da cevap gösterildi. */
  isFinished: boolean;
  /** İpucunun sırası geldi ve soru sürüyor: `HintButton` şimdi ekrana gelir. */
  isHintReady: boolean;
  option(id: string): { status: AnswerFlowOptionStatus; isOpen: boolean };
  choose(id: string): void;
  /** Sunucudan gelen sonuç. */
  resolve(correct: boolean, answer?: string): void;
  /** Dokunuş hareketi son durumuna getirir. */
  settle(): void;
  /** Çubuğun butonu: "henüz değil" ve ipucundan sonra soruya döner. */
  proceed(): void;
}

/** Bir soruyu yürütür. Sıradaki soruya geçince `questionId` değişir, akış baştan başlar. */
export function useAnswerFlow(options: AnswerFlowOptions = {}): AnswerFlow {
  const { onChoose, onResult, questionId, clock = systemClock } = options;
  const [state, send] = useMachine(answerFlow(options), (next, previous, event) => {
    if (event.type === 'choose') onChoose?.(event.id);
    if (isAnswerFinished(next) && !isAnswerFinished(previous)) onResult?.(next.attempts, next.phase === 'correct');
  }, questionId);
  const feedback = answerFeedback(state);
  const { settled, attempts } = state;
  useEffect(() => {
    if (feedback === null || settled) return;
    const timer = clock.setTimeout(() => send({ type: 'settle' }), answerTimeline(feedback).total);
    return () => clock.clearTimeout(timer);
  }, [feedback, settled, attempts, clock, send]);
  return {
    ...state,
    feedback,
    isFinished: isAnswerFinished(state),
    isHintReady: !isAnswerFinished(state) && reachesHint(options, state.missed),
    option: (id) => answerOption(state, id),
    choose: (id) => send({ type: 'choose', id }),
    resolve: (correct, answer) => send({ type: 'resolve', correct, answer }),
    settle: () => send({ type: 'settle' }),
    proceed: () => send({ type: 'proceed' }),
  };
}
