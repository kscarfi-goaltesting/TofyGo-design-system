import { describe, expect, it } from 'vitest';
import {
  answerFeedback,
  answerFlow,
  answerTimeline,
  answerOption,
  isAnswerFinished,
  runMachine,
  type AnswerFlowEvent,
} from '../src/logic/index.ts';
import { trail } from './helpers.ts';

const choose = (id: string): AnswerFlowEvent => ({ type: 'choose', id });
const known = answerFlow({ answer: 'cat' });

describe('cevap anının sırası', () => {
  it('ilk yanlışta yeniden dinletir, doğru şıkkı açmaz, öbür şıkları açık bırakır', () => {
    const state = runMachine(known, [choose('dog')]);
    expect(answerFeedback(state)).toBe('not-yet');
    expect(state.answer).toBeNull();
    expect(answerOption(state, 'dog')).toEqual({ status: 'not-yet', isOpen: false });
    expect(answerOption(state, 'cat')).toEqual({ status: 'idle', isOpen: true });
    expect(answerOption(state, 'fish')).toEqual({ status: 'idle', isOpen: true });
  });

  it('ikinci yanlışta ipucu, üçüncüde cevap gelir', () => {
    const phases = trail(known, [choose('dog'), choose('fish'), choose('bird')]).map((state) => state.phase);
    expect(phases).toEqual(['idle', 'not-yet', 'hint', 'revealed']);
    const state = runMachine(known, [choose('dog'), choose('fish'), choose('bird')]);
    expect(state.answer).toBe('cat');
    expect(answerOption(state, 'cat')).toEqual({ status: 'revealed', isOpen: false });
    expect(isAnswerFinished(state)).toBe(true);
  });

  it('ipucu olmayan soruda ikinci yanlışta da yeniden dinletir', () => {
    const phases = trail(answerFlow({ answer: 'cat', hasHint: false }), [choose('dog'), choose('fish'), choose('bird')]).map((state) => state.phase);
    expect(phases).toEqual(['idle', 'not-yet', 'not-yet', 'revealed']);
  });

  it('doğru cevapta kaç kez denendiğini bilir ve soruyu kapatır', () => {
    const state = runMachine(known, [choose('dog'), choose('cat')]);
    expect(state).toMatchObject({ phase: 'correct', attempts: 2, answer: 'cat', missed: ['dog'] });
    expect(answerOption(state, 'cat').status).toBe('correct');
    expect(answerOption(state, 'dog')).toEqual({ status: 'disabled', isOpen: false });
    expect(answerOption(state, 'fish').isOpen).toBe(false);
    expect(known.reduce(state, choose('fish'))).toBe(state);
  });

  it('denenmiş şık ikinci kez sayılmaz', () => {
    const state = runMachine(known, [choose('dog')]);
    expect(known.reduce(state, choose('dog'))).toBe(state);
  });

  it('çubuk kapanınca soruya döner, denenen şık kapalı kalır', () => {
    const state = runMachine(known, [choose('dog'), { type: 'proceed' }]);
    expect(answerFeedback(state)).toBeNull();
    expect(answerOption(state, 'dog').status).toBe('disabled');
    expect(answerOption(state, 'cat').isOpen).toBe(true);
    const done = runMachine(known, [choose('cat')]);
    expect(known.reduce(done, { type: 'proceed' })).toBe(done);
  });
});

describe('sonucu sunucudan gelen soru', () => {
  const remote = answerFlow();

  it('sonuç gelene kadar seçili durur, ikinci dokunuşu saymaz', () => {
    const state = runMachine(remote, [choose('dog')]);
    expect(answerOption(state, 'dog').status).toBe('selected');
    expect(answerFeedback(state)).toBeNull();
    expect(answerOption(state, 'cat').isOpen).toBe(false);
    expect(remote.reduce(state, choose('cat'))).toBe(state);
  });

  it('geç gelen ikinci sonucu saymaz', () => {
    const state = runMachine(remote, [choose('cat'), { type: 'resolve', correct: true }]);
    expect(state.phase).toBe('correct');
    expect(remote.reduce(state, { type: 'resolve', correct: false })).toBe(state);
  });

  it('üçüncü yanlışta sunucunun verdiği cevabı gösterir', () => {
    const miss = (id: string, answer?: string): AnswerFlowEvent[] => [choose(id), { type: 'resolve', correct: false, answer }];
    const state = runMachine(remote, [...miss('a'), ...miss('b'), ...miss('c', 'd')]);
    expect(state).toMatchObject({ phase: 'revealed', answer: 'd', attempts: 3 });
  });
});

describe('dokunuş hareketi yarıda keser', () => {
  it('son hâle getirir, sonucu değiştirmez', () => {
    const state = runMachine(known, [choose('dog')]);
    expect(state.settled).toBe(false);
    const settled = known.reduce(state, { type: 'settle' });
    expect(settled).toEqual({ ...state, settled: true });
    expect(known.reduce(settled, { type: 'settle' })).toBe(settled);
  });

  it('hareket sürerken yeni şık seçilebilir', () => {
    const state = runMachine(known, [choose('dog'), choose('cat')]);
    expect(state.phase).toBe('correct');
  });
});

describe('cevap anının süresi', () => {
  it('doğruda 1280, henüz değilde 2020 ms sürer', () => {
    expect(answerTimeline('correct').total).toBe(1280);
    expect(answerTimeline('not-yet').total).toBe(2020);
  });

  it('karakter ancak arayüz durunca başlar, ipucunda ve cevapta oynamaz', () => {
    for (const kind of ['correct', 'not-yet'] as const) {
      const { steps } = answerTimeline(kind);
      const character = steps.find((step) => step.part === 'character');
      const others = steps.filter((step) => step.part !== 'character');
      expect(character?.start).toBe(Math.max(...others.map((step) => step.start + step.duration)));
    }
    expect(answerTimeline('hint').steps.some((step) => step.part === 'character')).toBe(false);
    expect(answerTimeline('revealed').steps.some((step) => step.part === 'character')).toBe(false);
  });
});
