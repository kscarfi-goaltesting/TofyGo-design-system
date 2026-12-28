import { useState } from 'react';
import { hasCharacter } from '@ds/brand';
import { celebrationTimeline, timing } from '@ds/core';
import { characterMotions } from '@ds/motion';
import { fireEvent } from '@testing-library/react-native';
import { apart, beatsOf, near, problemsIn } from '../../../player/test/flow-rules.ts';
import { Celebration, FeedbackBar, Stamp } from '../../src/index.ts';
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

  it.each([250, 380])('son doğru cevaptan %i ms sonra açılınca cevabın sesi yerini verene kadar bekler: ezgi duyulur, görüntü onunla birlikte başlar', async (after) => {
    function Lesson() {
      const [done, setDone] = useState(false);
      return done ? <Celebration kind="task" taskNumber={1} title="Task done!" stars={3} onAction={nothing} /> : <FeedbackBar kind="correct" onAction={() => setDone(true)} />;
    }
    const show = await play(<Lesson />);
    await show.until(after);
    await show.press(show.getByRole('button'));
    await show.until(5000);
    expect(problemsIn(show.flow)).toEqual([]);
    expect(show.events.map(({ moment }) => moment)).toEqual(['correct', 'task-done']);
    expect(show.events[1]!.cut).toBeUndefined();
    // Cevabın bütün vuruşları duyulmuştur.
    expect(show.events[1]!.at).toBeGreaterThanOrEqual(Math.max(after, ...beatsOf(show.events[0], 'sound')));
    const { melody, title } = celebrationTimeline('stamp', hasCharacter ? characterMotions.stamp.cues[0] : undefined, 3);
    const start = show.events[1]!.at - melody;
    // Dev iz sahneyle birlikte yerleşir, ondan önce hiçbir parça gelmez. Başlık ezginin son akorunun ardından basılır.
    const parts = show.strips(after + 1).map(({ starts }) => starts);
    expect(Math.min(...parts)).toBeGreaterThanOrEqual(start - near);
    expect(parts.some((at) => Math.abs(at - start - title) <= near)).toBe(true);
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
