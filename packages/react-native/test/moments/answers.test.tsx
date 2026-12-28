import { useState } from 'react';
import { useAnswerFlow } from '@ds/core';
import { fireEvent, within } from '@testing-library/react-native';
import { apart, beatsOf, near, problemsIn } from '../../../player/test/flow-rules.ts';
import { AnswerGroup, FeedbackBar, HiddenObject, MatchPair, MemoryTile, SpellRow } from '../../src/index.ts';
import { feels, hears, play } from './flow.tsx';

type Show = Awaited<ReturnType<typeof play>>;
const only = hears ? describe : describe.skip;
const names = (show: Show) => show.events.map(({ moment }) => moment);
const last = (show: Show, moment: string) => show.events.filter((event) => event.moment === moment).at(-1)!;
/** Andan sonra inen işaretler (`lands`) ya da basan kartlar (`presses`), en erken başlayan önce. */
const those = (show: Show, moment: string, beat: 'lands' | 'presses') => show.strips(last(show, moment).at).filter((strip) => strip[beat] !== undefined);
/** Anın işareti, belirip oturduğu sırada duyulan bir vuruşla gelir. Dalga hâlinde gelenlerin ilki sayılır. */
function expectHeard(show: Show, moment: string, beat: 'lands' | 'presses' = 'lands', count = 1) {
  const shown = those(show, moment, beat).slice(0, count);
  expect(shown).toHaveLength(count);
  for (const strip of shown) expect(apart(beatsOf(last(show, moment), 'sound'), strip.starts, strip[beat])).toBeLessThanOrEqual(near);
}

function Question() {
  const flow = useAnswerFlow({ answer: 'cat' });
  return (
    <>
      <AnswerGroup label="Which one is a cat?" layout="grid" options={['cat', 'dog', 'cow', 'hen'].map((value) => ({ value, label: `a ${value}` }))} flow={flow} />
      <FeedbackBar kind={flow.feedback} playKey={flow.attempts} onAction={flow.proceed} />
    </>
  );
}
const answer = (show: Show, index: number) => show.press(show.getAllByRole('radio')[index]!);
const goOn = async (show: Show) => {
  await show.wait(2000);
  await show.press(show.getAllByRole('button').at(-1)!);
  await show.wait(600);
};

only('Cevap: önce dokunuş, sonra tek sonuç', () => {
  it('yanlıştan doğruya: her cevabın tek sesi vardır, karakter susar; işaret sonucun vuruşuyla belirir', async () => {
    const show = await play(<Question />);
    await answer(show, 1);
    await show.wait(600);
    expectHeard(show, 'not-yet');
    await goOn(show);
    await answer(show, 2);
    await goOn(show);
    await answer(show, 0);
    await show.wait(2500);
    expectHeard(show, 'correct');
    if (feels) expect(apart(beatsOf(last(show, 'correct'), 'haptic'), those(show, 'correct', 'lands')[0]!.starts)).toBeLessThanOrEqual(near);
    expect(problemsIn(show.flow)).toEqual([]);
    expect(names(show)).toEqual(['select', 'not-yet', 'press', 'select', 'hint', 'press', 'select', 'correct']);
  });

  it('gösterilen cevap ipucunun sesiyle, çubukla birlikte gelir', async () => {
    const show = await play(<FeedbackBar kind="revealed" onAction={() => {}} />);
    await show.wait(1500);
    expect(names(show)).toEqual(['hint']);
    const [bar] = show.strips(last(show, 'hint').at).filter(({ arrives }) => arrives !== undefined);
    expect(apart(beatsOf(last(show, 'hint'), 'sound'), bar!.starts, bar!.arrives)).toBeLessThanOrEqual(near);
  });
});

only('Oyunlar: ikinci dokunuşun sesi sonuca bırakılır', () => {
  const side = (name: string) => ['cat', 'dog'].map((word) => ({ id: `${name}-${word}`, pairId: word, text: word }));
  const pick = async (show: Show, ...pieces: [side: 'Left side' | 'Right side', word: string][]) => {
    for (const [column, word] of pieces) {
      await show.press(within(show.getByLabelText(column)).getByRole('button', { name: word }));
      await show.wait(1500);
    }
  };

  it('eşleştirme: eşleşmeyen çift sessizdir, eşleşen tek kez duyulur', async () => {
    const show = await play(<MatchPair label="Match the words" left={side('left')} right={side('right')} />);
    await pick(show, ['Left side', 'cat'], ['Right side', 'dog'], ['Left side', 'cat'], ['Right side', 'cat']);
    expect(problemsIn(show.flow)).toEqual([]);
    expect(names(show)).toEqual(['select', 'select', 'match']);
  });

  it('eşleşen iki kart sesin iki tıkında basar', async () => {
    const show = await play(<MatchPair label="Match the words" left={side('left')} right={side('right')} />);
    await pick(show, ['Left side', 'cat'], ['Right side', 'cat']);
    expectHeard(show, 'match', 'presses', 2);
  });

  function Memory() {
    const [open, setOpen] = useState<readonly number[]>([]);
    return [0, 1].map((tile) => <MemoryTile key={tile} text="cat" position={`Card ${tile + 1} of 2`} status={open.length === 2 ? 'matched' : open.includes(tile) ? 'flipped' : 'hidden'} onPress={() => setOpen([...open, tile])} />);
  }
  it('hafıza: kart dokununca döner, eşi bulununca dönüş bitince duyulur', async () => {
    const show = await play(<Memory />);
    await show.press(show.getAllByRole('button')[0]!);
    await show.wait(1000);
    await show.press(show.getAllByRole('button')[1]!);
    await show.wait(1500);
    expect(problemsIn(show.flow)).toEqual([]);
    expect(names(show)).toEqual(['card-flip', 'card-flip', 'match']);
    expectHeard(show, 'match', 'presses');
  });

  it('gizli nesne: halka ve işaret, sesin vuruşlarında oturur; karakter susar', async () => {
    const at = (x: number) => ({ x, y: 0.4, width: 0.2, height: 0.2 });
    const show = await play(<HiddenObject label="Find the objects" scene="istanbul" alt="A ferry by the sea." objects={[{ id: 'cat', text: 'cat', ...at(0.1) }, { id: 'dog', text: 'dog', ...at(0.6) }]} />);
    await show.step(() => fireEvent(show.getByTestId('scene'), 'layout', { nativeEvent: { layout: { x: 0, y: 0, width: 400, height: 225 } } }));
    await show.press(show.getByRole('button', { name: 'cat' }));
    await show.wait(1500);
    await show.press(show.getByRole('button', { name: /cat/ }));
    await show.wait(2500);
    expect(problemsIn(show.flow)).toEqual([]);
    expect(names(show)).toEqual(['hint', 'object-found']);
    const landed = those(show, 'object-found', 'lands').slice(0, 2);
    expect(landed).toHaveLength(2);
    for (const { lands } of landed) expect(apart(beatsOf(last(show, 'object-found'), 'sound'), lands!)).toBeLessThanOrEqual(near);
  });

  const letters = [...'tac'].map((letter) => ({ id: letter, letter }));
  const spell = async (show: Show, word: string) => {
    for (const letter of word) {
      await show.press(show.getByRole('button', { name: `Letter ${letter}` }));
      await show.wait(500);
    }
  };
  it('harf dizme: son harf yerini sonuca bırakır, doğrunun ilk işareti ikinci notayla belirir', async () => {
    const show = await play(<SpellRow word="cat" letters={letters} />);
    await spell(show, 'cta');
    await show.wait(2000);
    await spell(show, 'at');
    await show.wait(1000);
    expect(problemsIn(show.flow)).toEqual([]);
    expect(names(show)).toEqual(['letter', 'letter', 'letter', 'not-yet', 'letter', 'letter', 'correct']);
    expectHeard(show, 'correct', 'presses');
  });
});
