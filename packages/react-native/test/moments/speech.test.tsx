import { useState, type ReactElement } from 'react';
import { useSpeech, type CreateSpeech, type MomentName } from '@ds/core';
import { patternOf, problemsIn } from '../../../player/test/flow-rules.ts';
import { pretendSpeech, pretendWord } from '../../../player/test/pretend.ts';
import { AudioButton, Button, Celebration, FeedbackBar, SpeakButton } from '../../src/index.ts';
import { feels, hears, play } from './flow.tsx';

type Show = Awaited<ReturnType<typeof play>>;
const only = hears || feels ? describe : describe.skip;
const names = (show: Show) => show.events.map(({ moment }) => moment);
const nothing = () => {};

only('Kelime: önce o duyulur, üstüne hiçbir şey binmez', () => {
  it('kelime çalarken basılan butonun sesi de titreşimi de yoktur, bitince geri gelir', async () => {
    const show = await play(
      <>
        <AudioButton text="umbrella" source="umbrella.mp3" />
        <Button onPress={nothing}>Next</Button>
      </>,
      { createAudio: pretendWord },
    );
    const next = () => show.press(show.getByRole('button', { name: 'Next' }));
    await next();
    // Süren basış sesi kelimeye yer açar.
    await show.wait(40);
    await show.press(show.getByRole('button', { name: 'Listen: umbrella' }));
    await show.wait(200);
    await next();
    await show.wait(200);
    await next();
    await show.wait(400);
    await next();
    await show.wait(300);
    expect(problemsIn(show.flow)).toEqual([]);
    expect(show.flow.gates).toEqual([{ by: 'word', from: 40, to: 640 }]);
    expect(show.events.map(({ at, moment, cut }) => [at, moment, cut])).toEqual([
      [0, 'press', 40],
      [840, 'press', undefined],
    ]);
  });
});

/** Kelimeyi söyleten ekran: duyulan söz cevap olur. */
function Talk({ createSpeech }: { createSpeech: CreateSpeech }) {
  const [kind, setKind] = useState<'correct' | null>(null);
  const speech = useSpeech({ createSpeech, onHeard: () => setKind('correct') });
  return (
    <>
      <SpeakButton testID="mic" text="cat" phase={speech.phase} level={speech.level} onStart={speech.start} onStop={speech.stop} />
      <Button onPress={nothing}>Later</Button>
      <FeedbackBar kind={kind} onAction={nothing} />
    </>
  );
}
const talk = async (thinks = 300) => {
  const notes: [at: number, what: string][] = [];
  const show = await play(<Talk createSpeech={pretendSpeech((what) => notes.push([show.now(), what]), thinks)} />);
  return { show, notes, mic: () => show.press(show.getAllByRole('button')[0]!) };
};

only('Konuşma: sıra sende, kayıt, kayıt bitti', () => {
  it('kayıt "sıra sende" bitince açılır, "kayıt bitti" kayıt kapanınca gelir, arada hiçbir şey yoktur', async () => {
    const { show, notes, mic } = await talk();
    await mic();
    await show.wait(700);
    // Kayıt sürerken basılan buton kayda girmez.
    await show.press(show.getByRole('button', { name: 'Later' }));
    await show.wait(600);
    await mic();
    await show.wait(1500);
    expect(problemsIn(show.flow)).toEqual([]);
    expect(names(show)).toEqual(['your-turn', 'recorded', 'correct']);
    const [turn, recorded] = show.events;
    const [start, stop] = notes;
    expect([start?.[1], stop?.[1]]).toEqual(['start', 'stop']);
    expect(start![0]).toBeGreaterThanOrEqual(turn!.at + turn!.length);
    expect(turn).not.toHaveProperty('cut');
    expect(show.flow.gates[0]).toMatchObject({ by: 'recording', from: start![0], to: recorded!.at });
    expect(recorded!.at).toBeGreaterThan(stop![0]);
  });

  it('"sıra sende" sürerken vazgeçen çocuğun mikrofonu açılmaz, "kayıt bitti" duyulmaz', async () => {
    const { show, notes, mic } = await talk();
    await mic();
    await show.wait(80);
    await mic();
    await show.wait(1500);
    expect(notes).toEqual([]);
    expect(names(show)).toEqual(['your-turn']);
    expect(show.flow.gates).toEqual([]);
  });

  it('söz hemen tanınsa da doğru cevap duyulur', async () => {
    const { show, mic } = await talk(20);
    await mic();
    await show.wait(1000);
    await mic();
    await show.wait(1500);
    expect(problemsIn(show.flow)).toEqual([]);
  });
});

(feels ? describe : describe.skip)('Titreşim: iki farklı anlam aynı deseni bırakmaz', () => {
  const only = async (moment: MomentName, ui: ReactElement, device: 'ios' | 'android', run?: (show: Show) => Promise<void>) => {
    const show = await play(ui, { device });
    await run?.(show);
    await show.wait(3000);
    const pattern = patternOf(show.events.find((event) => event.moment === moment));
    expect(pattern).not.toBe('');
    await show.unmount();
    return pattern;
  };
  it.each(['ios', 'android'] as const)('%s', async (device) => {
    const press = await only('press', <Button onPress={nothing}>Next</Button>, device, (show) => show.press(show.getByRole('button')));
    const notYet = await only('not-yet', <FeedbackBar kind="not-yet" onAction={nothing} />, device);
    const correct = await only('correct', <FeedbackBar kind="correct" onAction={nothing} />, device);
    const task = await only('task-done', <Celebration kind="task" title="Task done!" onAction={nothing} />, device);
    const city = await only('city-done', <Celebration kind="city" city="london" title="We were here!" onAction={nothing} />, device);
    expect(new Set([press, notYet, correct, task, city]).size).toBe(5);
  });
});
