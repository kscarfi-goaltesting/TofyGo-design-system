import { useState } from 'react';
import { useAnswerFlow } from '@ds/core';
import { describe, expect, it } from 'vitest';
import { apart, beatsOf, near, problemsIn } from '../../../player/test/flow-rules.ts';
import { AnswerGroup, FeedbackBar, HiddenObject, MatchPair, MemoryTile, SpellRow } from '../../src/index.ts';
import { feels, hears, play } from './flow.tsx';

type Show = Awaited<ReturnType<typeof play>>;
const names = (show: Show) => show.events.map(({ moment }) => moment);
const last = (show: Show, moment: string) => show.events.filter((event) => event.moment === moment).at(-1)!;
/** Anın işareti, belirip oturduğu sırada duyulan bir vuruşla gelir. Dalga hâlinde gelenlerin ilki sayılır. */
function expectHeard(show: Show, moment: string, selector: string, count = 1) {
  const event = last(show, moment);
  const marks = show.strips(selector, event.at).slice(0, count);
  expect(marks).toHaveLength(count);
  for (const { starts, lands, presses } of marks) expect(apart(beatsOf(event, 'sound'), starts, lands ?? presses)).toBeLessThanOrEqual(near);
}

function Question({ layout }: { layout: 'list' | 'grid' }) {
  const flow = useAnswerFlow({ answer: 'cat' });
  return (
    <>
      <AnswerGroup label="Which one is a cat?" layout={layout} options={['cat', 'dog', 'cow', 'hen'].map((value) => ({ value, label: `a ${value}` }))} flow={flow} />
      <FeedbackBar kind={flow.feedback} playKey={flow.attempts} onAction={flow.proceed} />
    </>
  );
}
const answer = (show: Show, index: number) => show.tap('[role=radio]', index);
const goOn = async (show: Show) => {
  await show.wait(2000);
  await show.tap('.ds-feedback-bar__action');
  await show.wait(600);
};

describe.runIf(hears)('Cevap: önce dokunuş, sonra tek sonuç', () => {
  it('yanlıştan doğruya: her cevabın tek sesi vardır, karakter susar', async () => {
    const show = await play(<Question layout="grid" />);
    await answer(show, 1);
    await goOn(show);
    await answer(show, 2);
    await goOn(show);
    await answer(show, 0);
    await show.wait(2500);
    expect(problemsIn(show.flow)).toEqual([]);
    expect(names(show)).toEqual(['select', 'not-yet', 'press', 'select', 'hint', 'press', 'select', 'correct']);
  });

  it('işaret, sonucun vuruşuyla belirir: doğruda ikinci nota, henüz değilde tek nota', async () => {
    const show = await play(<Question layout="grid" />);
    await answer(show, 1);
    await show.wait(600);
    expectHeard(show, 'not-yet', '.ds-face-badge__pill');
    await goOn(show);
    await answer(show, 0);
    await show.wait(600);
    expectHeard(show, 'correct', '.ds-face-badge__pill');
    if (feels) expect(apart(beatsOf(last(show, 'correct'), 'haptic'), show.strips('.ds-face-badge__pill', last(show, 'correct').at)[0]!.starts)).toBeLessThanOrEqual(near);
  });

  it('liste biçiminde de işaret ikinci notayla belirir', async () => {
    const show = await play(<Question layout="list" />);
    await answer(show, 0);
    await show.wait(600);
    expectHeard(show, 'correct', '.ds-mark');
  });

  it('gösterilen cevap ipucunun sesiyle, çubukla birlikte gelir', async () => {
    const show = await play(<FeedbackBar kind="revealed" onAction={() => {}} />);
    await show.wait(1500);
    expect(names(show)).toEqual(['hint']);
    expectHeard(show, 'hint', '.ds-feedback-bar__panel');
  });
});

describe.runIf(hears)('Oyunlar: ikinci dokunuşun sesi sonuca bırakılır', () => {
  const side = (name: string) => ['cat', 'dog'].map((word) => ({ id: `${name}-${word}`, pairId: word, text: word }));
  const tapPieces = async (show: Show, ...pieces: number[]) => {
    for (const piece of pieces) {
      await show.tap('.ds-match-pair__piece', piece);
      await show.wait(1500);
    }
  };

  it('eşleştirme: eşleşmeyen çift sessizdir, eşleşen tek kez duyulur', async () => {
    const show = await play(<MatchPair label="Match the words" left={side('left')} right={side('right')} />);
    await tapPieces(show, 0, 3, 0, 2);
    expect(problemsIn(show.flow)).toEqual([]);
    expect(names(show)).toEqual(['select', 'select', 'match']);
  });

  it('eşleşen iki kart sesin iki tıkında basar', async () => {
    const show = await play(<MatchPair label="Match the words" left={side('left')} right={side('right')} />);
    await tapPieces(show, 0, 2);
    expectHeard(show, 'match', '.ds-match-pair__piece[data-status=correct]', 2);
  });

  function Memory() {
    const [open, setOpen] = useState<readonly number[]>([]);
    return [0, 1].map((tile) => <MemoryTile key={tile} text="cat" position={`Card ${tile + 1} of 2`} status={open.length === 2 ? 'matched' : open.includes(tile) ? 'flipped' : 'hidden'} onPress={() => setOpen([...open, tile])} />);
  }
  it('hafıza: kart dokununca döner, eşi bulununca dönüş bitince duyulur', async () => {
    const show = await play(<Memory />);
    await show.tap('.ds-memory-tile__card', 0);
    await show.wait(1000);
    await show.tap('.ds-memory-tile__card', 1);
    const turned = show.now();
    await show.wait(1500);
    expect(problemsIn(show.flow)).toEqual([]);
    expect(names(show)).toEqual(['card-flip', 'card-flip', 'match']);
    expect(show.strips('.ds-flip__side').at(-1)?.starts).toBe(turned);
    expect(show.strips('.ds-memory-tile__card', turned)[0]?.starts).toBe(last(show, 'match').at);
  });

  it('gizli nesne: halka ve işaret, sesin vuruşlarında oturur; karakter susar', async () => {
    const at = (x: number) => ({ x, y: 0.4, width: 0.2, height: 0.2 });
    const show = await play(<HiddenObject label="Find the objects" scene="istanbul" alt="A ferry by the sea." objects={[{ id: 'cat', text: 'cat', ...at(0.1) }, { id: 'dog', text: 'dog', ...at(0.6) }]} />);
    await show.tap('.ds-hidden-object__item', 0);
    await show.wait(1500);
    await show.tap('.ds-hidden-object__item', 0);
    await show.wait(2500);
    expect(problemsIn(show.flow)).toEqual([]);
    expect(names(show)).toEqual(['hint', 'object-found']);
    const found = last(show, 'object-found');
    for (const part of ['ring', 'mark']) expect(apart(beatsOf(found, 'sound'), show.strips(`.ds-hidden-object__${part}`, found.at)[0]!.lands!)).toBeLessThanOrEqual(near);
  });

  const letters = [...'tac'].map((letter) => ({ id: letter, letter }));
  const spell = async (show: Show, ...tiles: number[]) => {
    for (const tile of tiles) {
      await show.tap('.ds-spell-row__tray button', tile);
      await show.wait(500);
    }
  };
  it('harf dizme: son harf yerini sonuca bırakır, doğrunun ilk işareti ikinci notayla belirir', async () => {
    const show = await play(<SpellRow word="cat" letters={letters} />);
    await spell(show, 2, 0, 1);
    await show.wait(2000);
    await spell(show, 1, 0);
    await show.wait(1000);
    expect(problemsIn(show.flow)).toEqual([]);
    expect(names(show)).toEqual(['letter', 'letter', 'letter', 'not-yet', 'letter', 'letter', 'correct']);
    expectHeard(show, 'correct', '.ds-face-badge__pill');
  });

  it('harf dizme: "henüz değil" işaretle aynı karede duyulur', async () => {
    const show = await play(<SpellRow word="cat" letters={letters} />);
    await spell(show, 2, 0, 1);
    expectHeard(show, 'not-yet', '.ds-face-badge__pill');
  });
});
