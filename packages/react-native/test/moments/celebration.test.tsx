import { hasCharacter } from '@ds/brand';
import { timing } from '@ds/core';
import { characterMotions } from '@ds/motion';
import { fireEvent } from '@testing-library/react-native';
import { apart, beatsOf, near, problemsIn } from '../../../player/test/flow-rules.ts';
import { Celebration, Stamp } from '../../src/index.ts';
import { feels, hears, play } from './flow.tsx';

const nothing = () => {};
const only = hears ? describe : describe.skip;
const withCharacter = hasCharacter ? it : it.skip;
const parts = feels ? (['sound', 'haptic'] as const) : (['sound'] as const);

only('Kutlama: tek ezgi, her vuruşu görünür ve hissedilir', () => {
  withCharacter.each([
    ['damga basılır', 1, 'stamp'],
    ['iki el çakışır', 2, 'high-five'],
  ] as const)('görev: %s, son akor ve en güçlü titreşim o karededir', async (_name, taskNumber, motion) => {
    const show = await play(<Celebration kind="task" taskNumber={taskNumber} title="Task done!" stars={3} ink={2} onAction={nothing} />);
    const hit = show.character(characterMotions[motion].cues[0]!);
    await show.until(timing.taskCelebration + 500);
    expect(problemsIn(show.flow)).toEqual([]);
    expect(show.asked.map(({ moment }) => moment)).toEqual(['task-done']);
    for (const part of parts) expect(apart(beatsOf(show.events[0], part).slice(-1), hit)).toBeLessThanOrEqual(near);
  });

  it('şehir: damga, zıplayış ve basılan başlık ezginin vuruşlarındadır; karakter ayrıca ses istemez', async () => {
    const show = await play(<Celebration kind="city" city="london" title="We were here!" onAction={nothing} />);
    await show.until(timing.beatCityRise - 1);
    const rise = hasCharacter ? [show.character(characterMotions.jump.cues[0]!)] : [];
    await show.until(timing.cityCelebration + 500);
    expect(problemsIn(show.flow)).toEqual([]);
    expect(show.asked.map(({ moment }) => moment)).toEqual(['city-done']);
    const landings = show.strips().flatMap(({ lands }) => lands ?? []);
    for (const beat of [timing.beatCity, timing.beatCityLand]) expect(apart(landings, beat)).toBeLessThanOrEqual(near);
    for (const part of parts) for (const hit of [timing.beatCity, ...rise, timing.beatCityLand]) expect(apart(beatsOf(show.events[0], part), hit)).toBeLessThanOrEqual(near);
  });

  it('dokunup geçen çocuğa ezginin kalanı çalınmaz', async () => {
    const show = await play(<Celebration kind="city" city="london" title="We were here!" onAction={nothing} />);
    await show.until(900);
    await show.step(() => fireEvent(show.getByText('We were here!'), 'startShouldSetResponderCapture'));
    await show.until(4000);
    expect(show.events).toEqual([expect.objectContaining({ moment: 'city-done', cut: 900 })]);
  });

  it('azaltılmış hareket sesi kapatmaz', async () => {
    const show = await play(<Celebration kind="task" title="Task done!" stars={3} onAction={nothing} />, { motion: 'reduce' });
    await show.until(1500);
    expect(show.events.map(({ moment, cut }) => [moment, cut])).toEqual([['task-done', undefined]]);
  });

  it('tek başına basılan damga kâğıda değdiği karede duyulur', async () => {
    const show = await play(<Stamp city="london" animated />);
    await show.wait(1500);
    expect(show.events.map(({ moment }) => moment)).toEqual(['stamp']);
    for (const part of parts) expect(apart(beatsOf(show.events[0], part), show.strips()[0]!.lands!)).toBeLessThanOrEqual(near);
  });
});
