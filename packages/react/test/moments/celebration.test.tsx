import { useState } from 'react';
import { hasCharacter } from '@ds/brand';
import { celebrationTimeline, timing } from '@ds/core';
import { characterMotions } from '@ds/motion';
import { describe, expect, it } from 'vitest';
import { apart, beatsOf, near, problemsIn } from '../../../player/test/flow-rules.ts';
import { Celebration, FeedbackBar, Stamp } from '../../src/index.ts';
import { feels, hears, play } from './flow.tsx';

const nothing = () => {};
const drawn = (show: Awaited<ReturnType<typeof play>>) => show.ready(() => !hasCharacter || show.container.querySelector('.ds-character-stage[data-playing]'));

describe.runIf(hears)('Kutlama: tek ezgi, her vuruşu görünür ve hissedilir', () => {
  for (const [name, taskNumber, motion] of [['damga basılır', 1, 'stamp'], ['iki el çakışır', 2, 'high-five']] as const)
    it.runIf(hasCharacter)(`görev: ${name}, son akor ve en güçlü titreşim o karededir`, async () => {
      const show = await play(<Celebration kind="task" taskNumber={taskNumber} title="Task done!" stars={3} ink={2} onAction={nothing} />);
      await drawn(show);
      const hit = await show.character(characterMotions[motion].cues[0]!);
      await show.until(timing.taskCelebration + 500);
      expect(problemsIn(show.flow)).toEqual([]);
      expect(show.asked.map(({ moment }) => moment)).toEqual(['task-done']);
      expect(apart(beatsOf(show.events[0], 'sound').slice(-1), hit)).toBeLessThanOrEqual(near);
      if (feels) expect(apart(beatsOf(show.events[0], 'haptic').slice(-1), hit)).toBeLessThanOrEqual(near);
    });

  it('şehir: damga, zıplayış ve basılan başlık ezginin vuruşlarındadır; karakter ayrıca ses istemez', async () => {
    const show = await play(<Celebration kind="city" city="london" title="We were here!" onAction={nothing} />);
    await drawn(show);
    const hits: number[] = [];
    if (hasCharacter) {
      await show.until(timing.beatCityRise - characterMotions.jump.cues[0]! + 20);
      hits.push(await show.character(characterMotions.jump.cues[0]!));
    }
    await show.until(timing.cityCelebration + 500);
    expect(problemsIn(show.flow)).toEqual([]);
    expect(show.asked.map(({ moment }) => moment)).toEqual(['city-done']);
    hits.push(...['.ds-stamp__print', '.ds-celebration__title'].flatMap((part) => show.strips(part).flatMap(({ lands }) => lands ?? [])));
    expect(hits).toHaveLength(hasCharacter ? 3 : 2);
    for (const hit of hits) {
      expect(apart(beatsOf(show.events[0], 'sound'), hit)).toBeLessThanOrEqual(near);
      if (feels) expect(apart(beatsOf(show.events[0], 'haptic'), hit)).toBeLessThanOrEqual(near);
    }
  });

  it('dokunup geçen çocuğa ezginin kalanı çalınmaz', async () => {
    const show = await play(<Celebration kind="city" city="london" title="We were here!" onAction={nothing} />);
    await show.until(900);
    await show.tap('h1');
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
    await show.tap('.ds-button');
    // Beklerken ekranda yalnızca zemin ve buton vardır; hiçbir parça ezgiden önce belirmez.
    expect(show.container.querySelectorAll('.ds-celebration__part[data-shown]')).toHaveLength(0);
    await show.until(5000);
    expect(problemsIn(show.flow)).toEqual([]);
    expect(show.events.map(({ moment }) => moment)).toEqual(['correct', 'task-done']);
    expect(show.events[1]!.cut).toBeUndefined();
    // Cevabın bütün vuruşları duyulmuştur.
    expect(show.events[1]!.at).toBeGreaterThanOrEqual(Math.max(after, ...beatsOf(show.events[0], 'sound')));
    const { melody, title } = celebrationTimeline('stamp', hasCharacter ? characterMotions.stamp.cues[0] : undefined, 3);
    const [word] = show.strips('.ds-celebration__title', after);
    expect(Math.abs(word!.starts - show.events[1]!.at - (title - melody))).toBeLessThanOrEqual(near);
  });

  it('azaltılmış hareket sesi kapatmaz', async () => {
    const show = await play(<Celebration kind="task" title="Task done!" stars={3} onAction={nothing} />, { motion: 'reduce' });
    await show.until(1500);
    expect(show.events.map(({ moment, cut }) => [moment, cut])).toEqual([['task-done', undefined]]);
  });

  it('tek başına basılan damga kâğıda değdiği karede duyulur', async () => {
    const show = await play(<Stamp city="london" animated />);
    await show.ready(() => show.container.querySelector('[data-ready]'));
    await show.wait(1500);
    const [print] = show.strips('.ds-stamp__print');
    expect(show.events.map(({ moment }) => moment)).toEqual(['stamp']);
    for (const part of feels ? (['sound', 'haptic'] as const) : (['sound'] as const)) expect(apart(beatsOf(show.events[0], part), print!.lands!)).toBeLessThanOrEqual(near);
  });
});
