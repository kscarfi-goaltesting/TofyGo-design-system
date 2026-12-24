import { useMachine, type MachineSpec } from './machine.ts';
import { randomInt, type Random } from './random.ts';

/** Kapıdaki çarpma sorusu. */
export interface GateQuestion {
  a: number;
  b: number;
}

/** Kapının durumu. */
export interface ParentGateState {
  phase: 'open' | 'not-yet' | 'passed';
  question: GateQuestion;
  /** Yazılan rakamlar. */
  input: string;
  attempts: number;
}

/** Kapıda olabilecekler. Yeni soru dışarıdan verilir, makine rastgele sayı üretmez. */
export type ParentGateEvent =
  | { type: 'digit'; digit: number }
  | { type: 'write'; text: string }
  | { type: 'delete' }
  | { type: 'submit'; nextQuestion: GateQuestion }
  | { type: 'restart'; question: GateQuestion };

/** Cevabın en çok kaç rakamı olabilir. */
export const gateAnswerLength = 2;

/**
 * Yetişkin için çarpma sorusu: 12-19 arası bir sayı ile 3-8 arası bir sayı, sonucu iki basamaklı.
 * Çarpım tablosundan seçilmez, çünkü 8 yaş ve üstü çocuk tabloyu okulda öğrenir.
 */
export function gateQuestion(random?: Random): GateQuestion {
  const a = randomInt(12, 19, random);
  const b = randomInt(3, Math.min(8, Math.floor(99 / a)), random);
  return { a, b };
}

/** Ebeveyn kapısı. Tutmayan cevapta suçlamaz, bekletmez; yeni soru sorar. */
export function parentGate(question: GateQuestion): MachineSpec<ParentGateState, ParentGateEvent> {
  const write = (state: ParentGateState, input: string): ParentGateState =>
    state.phase === 'passed' || (input === state.input && state.phase === 'open') ? state : { ...state, phase: 'open', input };
  return {
    initial: { phase: 'open', question, input: '', attempts: 0 },
    reduce(state, event) {
      switch (event.type) {
        case 'digit':
          return state.input.length >= gateAnswerLength ? state : write(state, `${state.input}${Math.floor(event.digit) % 10}`);
        case 'write':
          return write(state, event.text.replace(/\D/g, '').slice(0, gateAnswerLength));
        case 'delete':
          return write(state, state.input.slice(0, -1));
        case 'submit': {
          if (state.phase === 'passed' || state.input === '') return state;
          const attempts = state.attempts + 1;
          if (Number(state.input) === state.question.a * state.question.b) return { ...state, phase: 'passed', attempts };
          return { phase: 'not-yet', question: event.nextQuestion, input: '', attempts };
        }
        case 'restart':
          return { phase: 'open', question: event.question, input: '', attempts: 0 };
      }
    },
  };
}

/** `useParentGate` ayarları. */
export interface ParentGateOptions {
  onPass?: (() => void) | undefined;
  /** Soru üreten işlev. Testte sabit soru verilir. */
  createQuestion?: (() => GateQuestion) | undefined;
  /** İlk soru. Sunucuda çizilen sayfada iki taraf aynı soruyu göstersin diye verilir. */
  question?: GateQuestion | undefined;
}

/** Sıradaki soru öncekinin aynısı olmaz: cümle "yeni bir soru" der. Soru hep aynı üretiliyorsa (testte) o kalır. */
export function nextGateQuestion(previous: GateQuestion, create: () => GateQuestion): GateQuestion {
  let question = create();
  for (let tries = 0; tries < 20 && question.a === previous.a && question.b === previous.b; tries++) question = create();
  return question;
}

/** Ebeveyn kapısını yürütür. */
export function useParentGate(options: ParentGateOptions = {}) {
  const { onPass, createQuestion = () => gateQuestion(), question } = options;
  const [state, send] = useMachine(() => parentGate(question ?? createQuestion()), (next, previous) => {
    if (next.phase === 'passed' && previous.phase !== 'passed') onPass?.();
  });
  return {
    ...state,
    canSubmit: state.input !== '',
    digit: (digit: number) => send({ type: 'digit', digit }),
    write: (text: string) => send({ type: 'write', text }),
    remove: () => send({ type: 'delete' }),
    submit: () => send({ type: 'submit', nextQuestion: nextGateQuestion(state.question, createQuestion) }),
    restart: () => send({ type: 'restart', question: createQuestion() }),
  };
}
