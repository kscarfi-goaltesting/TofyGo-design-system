import { describe, expect, it } from 'vitest';
import { gateAnswerLength, gateQuestion, nextGateQuestion, parentGate, runMachine, type ParentGateEvent } from '../src/logic/index.ts';
import { fixedRandom, seededRandom } from './helpers.ts';

const digits = (text: string): ParentGateEvent[] => [...text].map((digit) => ({ type: 'digit', digit: Number(digit) }));
const next = { a: 13, b: 4 };
const gate = parentGate({ a: 14, b: 6 });

describe('ebeveyn kapısı', () => {
  it('sıradaki soru öncekinin aynısı olmaz; hep aynı soru üretiliyorsa takılmaz', () => {
    const queue = [{ a: 14, b: 6 }, { a: 14, b: 6 }, { a: 13, b: 7 }];
    expect(nextGateQuestion({ a: 14, b: 6 }, () => queue.shift()!)).toEqual({ a: 13, b: 7 });
    expect(nextGateQuestion({ a: 14, b: 6 }, () => ({ a: 14, b: 6 }))).toEqual({ a: 14, b: 6 });
  });

  it('soru çarpım tablosundan gelmez, cevabı iki basamaklıdır', () => {
    const random = seededRandom(42);
    for (let count = 0; count < 500; count += 1) {
      const { a, b } = gateQuestion(random);
      expect(a).toBeGreaterThan(10);
      expect(b).toBeGreaterThanOrEqual(3);
      expect(String(a * b)).toHaveLength(gateAnswerLength);
    }
    expect(gateQuestion(fixedRandom(0))).toEqual({ a: 12, b: 3 });
    expect(gateQuestion(fixedRandom(0.999))).toEqual({ a: 19, b: 5 });
  });

  it('doğru cevap geçirir', () => {
    const state = runMachine(gate, [...digits('84'), { type: 'submit', nextQuestion: next }]);
    expect(state).toMatchObject({ phase: 'passed', attempts: 1 });
    expect(gate.reduce(state, { type: 'digit', digit: 1 })).toBe(state);
    expect(gate.reduce(state, { type: 'submit', nextQuestion: next })).toBe(state);
  });

  it('tutmayan cevapta yeni soru gelir, alan boşalır, bekletmez', () => {
    const state = runMachine(gate, [...digits('80'), { type: 'submit', nextQuestion: next }]);
    expect(state).toEqual({ phase: 'not-yet', question: next, input: '', attempts: 1 });
    expect(runMachine(gate, [...digits('52'), { type: 'submit', nextQuestion: next }], state).phase).toBe('passed');
  });

  it('boş cevap sayılmaz', () => {
    expect(gate.reduce(gate.initial, { type: 'submit', nextQuestion: next })).toBe(gate.initial);
  });

  it('iki rakamdan fazlasını almaz, harfi yok sayar, son rakamı siler', () => {
    expect(runMachine(gate, digits('841')).input).toBe('84');
    expect(gate.reduce(gate.initial, { type: 'write', text: '8a4b7' }).input).toBe('84');
    expect(runMachine(gate, [...digits('84'), { type: 'delete' }]).input).toBe('8');
  });

  it('kapanıp açılınca baştan başlar', () => {
    const state = runMachine(gate, [...digits('80'), { type: 'submit', nextQuestion: next }, { type: 'restart', question: { a: 12, b: 7 } }]);
    expect(state).toEqual({ phase: 'open', question: { a: 12, b: 7 }, input: '', attempts: 0 });
  });
});
