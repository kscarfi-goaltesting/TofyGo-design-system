import { useState } from 'react';
import { hasCharacter } from '@ds/brand';
import { characterMotions } from '@ds/motion';
import { skillNames, timing, type CharacterMotion } from '@ds/core';
import { describe, expect, it } from 'vitest';
import { apart, beatsOf, near, problemsIn } from '../../../player/test/flow-rules.ts';
import { Button, CharacterStage, InkCounter, PassportPage, ScreenTransition, SkillProgress, Switch } from '../../src/index.ts';
import { feels, hears, play } from './flow.tsx';

type Show = Awaited<ReturnType<typeof play>>;
const names = (show: Show) => show.events.map(({ moment }) => moment);

/** Dokununca yeni değeri veren kısa ekran. */
function Next({ children }: { children: (went: boolean) => React.ReactNode }) {
  const [went, setWent] = useState(false);
  return (
    <>
      <button onClick={() => setWent(true)}>next</button>
      {children(went)}
    </>
  );
}

describe.runIf(hears)('İlerleme', () => {
  for (const count of [1, 4])
    it(`${count} beceri birlikte dolunca her parça kendi notasında basar ve hissedilir`, async () => {
      const added = skillNames.slice(0, count);
      const show = await play(<Next>{(went) => <SkillProgress city="London" cityId="london" skills={Object.fromEntries(added.map((skill) => [skill, went]))} />}</Next>);
      await show.tap('button');
      await show.wait(2500);
      expect(problemsIn(show.flow)).toEqual([]);
      expect(names(show)).toEqual(added.map((skill) => `skill-${skill}`));
      const hits = show.strips('.ds-emblem__segment').flatMap(({ presses }) => presses ?? []);
      expect(hits).toHaveLength(count);
      show.events.forEach((event, index) => {
        for (const part of feels ? (['sound', 'haptic'] as const) : (['sound'] as const)) expect(apart(beatsOf(event, part), hits[index]!)).toBeLessThanOrEqual(near);
        // Nota kesilmeden önce vurmuştur.
        expect(event.cut ?? Infinity).toBeGreaterThan(event.at + timing.emblemFill / 2);
      });
    });

  it('damla sayaca değdiğinde duyulur, titremez; anahtarın sesi ona yer verir', async () => {
    const show = await play(<Next>{(went) => <InkCounter value={went ? 4 : 3} />}</Next>);
    await show.tap('button');
    await show.wait(1000);
    expect(names(show)).toEqual(['ink']);
    expect(show.events[0]).not.toHaveProperty('haptic');
    expect(apart(beatsOf(show.events[0], 'sound'), show.strips('.ds-ink-counter__drop')[0]!.arrives!)).toBeLessThanOrEqual(near);
  });

  it('anahtarın iki yönü iki ayrı sestir', async () => {
    const show = await play(<Switch label="Music" />);
    await show.tap('input');
    await show.wait(500);
    await show.tap('input');
    await show.wait(500);
    expect(problemsIn(show.flow)).toEqual([]);
    expect(names(show)).toEqual(['switch-on', 'switch-off']);
  });

  it('ekran değişince butonun sesi yerini sayfanınkine bırakır, titreşimi parmakta kalır', async () => {
    function Screens() {
      const [went, setWent] = useState(false);
      return (
        <ScreenTransition screenKey={went ? 'map' : 'home'}>
          <Button onPress={() => setWent(true)}>Next</Button>
        </ScreenTransition>
      );
    }
    const show = await play(<Screens />);
    await show.tap('.ds-button');
    await show.wait(1500);
    expect(problemsIn(show.flow)).toEqual([]);
    expect(names(show)).toEqual(['press', 'screen-change']);
    expect(show.events[1]).toMatchObject({ at: 0 });
    if (feels) expect(show.events[0]?.haptic?.beats).toEqual([0]);
  });

  it('pasaport açılır, sesi bitince yeni damga basılır', async () => {
    const show = await play(<PassportPage title="My passport" stamps={[{ city: 'istanbul', stamped: true }, { city: 'london', stamped: true }]} newStamp="london" />);
    await show.wait(600);
    await show.ready(() => show.container.querySelectorAll('.ds-stamp__print[data-ready]').length === 2);
    await show.wait(2500);
    expect(problemsIn(show.flow)).toEqual([]);
    expect(names(show)).toEqual(['passport-open', 'stamp']);
    expect(show.events[0]).not.toHaveProperty('haptic');
    const print = show.strips('.ds-stamp__print').find(({ lands }) => lands !== undefined);
    for (const part of feels ? (['sound', 'haptic'] as const) : (['sound'] as const)) expect(apart(beatsOf(show.events[1], part), print!.lands!)).toBeLessThanOrEqual(near);
  });
});

describe.runIf(hears && hasCharacter)('Karakter: sesi, vuruşunun karesinde başlar', () => {
  const voiced = (Object.keys(characterMotions) as CharacterMotion[]).filter((motion) => characterMotions[motion].moment);
  it.each(voiced)('%s', async (motion) => {
    const { cues, moment } = characterMotions[motion];
    const show = await play(<CharacterStage motion={motion} />);
    await show.ready(() => show.container.querySelector('[data-playing]'));
    const hit = await show.character(cues[0]!);
    await show.wait(3500);
    // Süren hareketin ilk turu sayılır.
    expect(show.asked.slice(0, cues.length).map((one) => one.moment)).toEqual(cues.map(() => moment));
    expect(apart([show.asked[0]!.at], hit)).toBeLessThanOrEqual(near);
  });
});
