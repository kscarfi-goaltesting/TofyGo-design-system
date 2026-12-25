import { useState } from 'react';
import { hasCharacter } from '@ds/brand';
import { skillNames, timing, type CharacterMotion } from '@ds/core';
import { characterMotions } from '@ds/motion';
import { apart, beatsOf, near, problemsIn } from '../../../player/test/flow-rules.ts';
import { Button, CharacterStage, InkCounter, PassportPage, ScreenTransition, SkillProgress, Switch } from '../../src/index.ts';
import { feels, hears, play } from './flow.tsx';

type Show = Awaited<ReturnType<typeof play>>;
const only = hears ? describe : describe.skip;
const parts = feels ? (['sound', 'haptic'] as const) : (['sound'] as const);
const names = (show: Show) => show.events.map(({ moment }) => moment);

only('İlerleme', () => {
  it.each([1, 4])('%i beceri birlikte dolunca her parça kendi notasında basar ve hissedilir', async (count) => {
    const added = skillNames.slice(0, count);
    const at = (done: boolean) => <SkillProgress city="London" cityId="london" skills={Object.fromEntries(added.map((skill) => [skill, done]))} />;
    const show = await play(at(false));
    await show.step(() => show.update(at(true)));
    await show.wait(2500);
    expect(problemsIn(show.flow)).toEqual([]);
    expect(names(show)).toEqual(added.map((skill) => `skill-${skill}`));
    const hits = show.strips().flatMap(({ presses }) => presses ?? []);
    show.events.forEach((event, index) => {
      for (const part of parts) expect(apart(beatsOf(event, part), hits[index]!)).toBeLessThanOrEqual(near);
      // Nota kesilmeden önce vurmuştur.
      expect(event.cut ?? Infinity).toBeGreaterThan(event.at + timing.emblemFill / 2);
    });
  });

  it('damla sayaca değdiğinde duyulur, titremez', async () => {
    const show = await play(<InkCounter value={3} />);
    await show.step(() => show.update(<InkCounter value={4} />));
    await show.wait(1000);
    expect(names(show)).toEqual(['ink']);
    expect(show.events[0]).not.toHaveProperty('haptic');
    expect(apart(beatsOf(show.events[0], 'sound'), show.strips()[0]!.arrives!)).toBeLessThanOrEqual(near);
  });

  it('anahtarın iki yönü iki ayrı sestir', async () => {
    const show = await play(<Switch label="Music" />);
    for (let round = 0; round < 2; round++) {
      await show.press(show.getByRole('switch'));
      await show.wait(500);
    }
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
    await show.press(show.getByRole('button'));
    await show.wait(1500);
    expect(problemsIn(show.flow)).toEqual([]);
    expect(names(show)).toEqual(['press', 'screen-change']);
    if (feels) expect(show.events[0]?.haptic?.beats).toEqual([0]);
  });

  it('pasaport açılır, sesi bitince yeni damga basılır', async () => {
    const show = await play(<PassportPage title="My passport" stamps={[{ city: 'istanbul', stamped: true }, { city: 'london', stamped: true }]} newStamp="london" />);
    await show.wait(3000);
    expect(problemsIn(show.flow)).toEqual([]);
    expect(names(show)).toEqual(['passport-open', 'stamp']);
    expect(show.events[0]).not.toHaveProperty('haptic');
    for (const part of parts) expect(apart(show.strips().flatMap(({ lands }) => lands ?? []), beatsOf(show.events[1], part)[0]!)).toBeLessThanOrEqual(near);
  });
});

(hears && hasCharacter ? describe : describe.skip)('Karakter: sesi, vuruşunun karesinde başlar', () => {
  const voiced = (Object.keys(characterMotions) as CharacterMotion[]).filter((motion) => characterMotions[motion].moment);
  it.each(voiced)('%s', async (motion) => {
    const { cues, moment } = characterMotions[motion];
    const show = await play(<CharacterStage motion={motion} />);
    await show.wait(3500);
    expect(show.asked.slice(0, cues.length)).toEqual(cues.map((cue) => expect.objectContaining({ at: show.character(cue), moment })));
  });
});
