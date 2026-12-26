import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react';
import { emblemShape, segmentTransform } from '@ds/brand';
import { skillNames, type Skill } from '@ds/core';
import { ActionBar, Button, CharacterStage, Heading, Icon, SafeAreaScreen, Text, useAtLeast } from '@ds/react';
import { ListeningIcon, PlayIcon, ReadingIcon, SpeakingIcon, WritingIcon } from '@ds/icons';
import reading from '@ds/player/sound/skill-reading.m4a?url';
import listening from '@ds/player/sound/skill-listening.m4a?url';
import speaking from '@ds/player/sound/skill-speaking.m4a?url';
import writing from '@ds/player/sound/skill-writing.m4a?url';
import signature from '@ds/player/sound/signature-short.m4a?url';
import './ezgi.css';

const icons = { reading: ReadingIcon, listening: ListeningIcon, speaking: SpeakingIcon, writing: WritingIcon };
const names: Record<Skill, string> = { reading: 'Reading', listening: 'Listening', speaking: 'Speaking', writing: 'Writing' };
const files: Record<string, string> = { reading, listening, speaking, writing, signature };
/** Dosyada nota, parmak yere değince duyulur; çalgıda beklenmez, oradan başlanır. */
const strike = 0.19;
/** Marka imzasının ritmi: dört nota, sonra taban. */
const beats = [0, 240, 480, 720, 1010];
const silent = new URLSearchParams(location.search).get('ses') === '0';

/** Çocuğun bugünkü sırası. Her gün başka bir ezgi çıkar. */
const today: Skill[] = ['listening', 'writing', 'reading', 'speaking'];

function useNotes() {
  const context = useRef<AudioContext>(undefined);
  const buffers = useRef(new Map<string, Promise<AudioBuffer>>());
  useEffect(() => () => void context.current?.close(), []);
  return useCallback((name: string, from = strike, gain = 1) => {
    if (silent) return;
    const stage = (context.current ??= new AudioContext());
    void stage.resume();
    if (!buffers.current.has(name)) buffers.current.set(name, fetch(files[name]!).then((r) => r.arrayBuffer()).then((data) => stage.decodeAudioData(data)));
    void buffers.current.get(name)!.then((buffer) => {
      const source = stage.createBufferSource();
      const level = stage.createGain();
      level.gain.value = gain;
      source.buffer = buffer;
      source.connect(level).connect(stage.destination);
      source.start(0, from);
    });
  }, []);
}

export default function Ezgi() {
  const wide = useAtLeast('md');
  const note = useNotes();
  /** Çalan ses: parmak ya da taban, ve kaçıncı vuruş. */
  const [hit, setHit] = useState<{ part: Skill | 'pad'; count: number }>();
  const [step, setStep] = useState(-1);
  const [playing, setPlaying] = useState(false);
  const [heard, setHeard] = useState(false);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const stop = () => timers.current.splice(0).forEach(clearTimeout);
  useEffect(() => stop, []);

  const touch = (part: Skill | 'pad') => setHit((last) => ({ part, count: (last?.count ?? 0) + 1 }));
  const tap = (skill: Skill) => {
    stop();
    setPlaying(false);
    setStep(-1);
    touch(skill);
    note(skill);
    navigator.vibrate?.(12);
  };
  const play = () => {
    stop();
    setPlaying(true);
    setStep(-1);
    timers.current = beats.map((time, i) =>
      setTimeout(() => {
        setStep(i);
        const skill = today[i];
        touch(skill ?? 'pad');
        // Son vuruş marka imzasının taban vuruşudur.
        if (skill) note(skill);
        else note('signature', 0.48);
        navigator.vibrate?.(skill ? 12 : 28);
      }, time + 60),
    );
    timers.current.push(setTimeout(() => { setPlaying(false); setHeard(true); }, 1900));
  };
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const skill = skillNames[Number(event.key) - 1];
      if (skill && !event.repeat) tap(skill);
    };
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  });

  const { viewBox, base, segments } = emblemShape;
  const [, , width = 480, height = 384] = viewBox.split(' ').map(Number);
  return (
    <SafeAreaScreen tone="finale" width="wide" footer={<ActionBar><Button size="lg" fullWidth onPress={() => { setHeard(false); setStep(-1); }}>Bye, Tofy</Button></ActionBar>}>
      <div className="ezgi">
        <div className="ezgi__bas">
          <Heading level={1}>{heard ? 'Nobody else has this tune.' : 'Your day made a tune'}</Heading>
          <Text tone="soft">{heard ? 'Now play it yourself.' : 'Press the big pad.'}</Text>
        </div>
        <div className="ezgi__calgi" data-playing={playing || undefined}>
          <svg viewBox={`-24 -30 ${width + 48} ${height + 52}`} className="ezgi__pati" role="group" aria-label="The day's tune">
            {segments.map((shape, i) => {
              const skill = skillNames[i]!;
              const on = hit?.part === skill;
              const SkillIcon = icons[skill];
              return (
                <g key={skill} role="button" tabIndex={0} aria-label={names[skill]} className="ezgi__parmak" onPointerDown={() => tap(skill)} onKeyDown={(event) => { if ((event.key === ' ' || event.key === 'Enter') && !event.repeat) { event.preventDefault(); tap(skill); } }}>
                  <g transform={segmentTransform(shape)}>
                    {on && <ellipse key={`h${hit.count}`} className="ezgi__halka" cx={shape.cx} cy={shape.cy} rx={shape.rx} ry={shape.ry} />}
                    <ellipse key={on ? hit.count : 'x'} className="ezgi__yuz" data-hit={on || undefined} cx={shape.cx} cy={shape.cy} rx={shape.rx} ry={shape.ry} />
                  </g>
                  <foreignObject x={shape.cx! - 22} y={shape.cy! - 22} width="44" height="44" className="ezgi__ikon"><Icon icon={SkillIcon} size="lg" /></foreignObject>
                </g>
              );
            })}
            {base && (
              <g role="button" tabIndex={0} aria-label="Play my day" className="ezgi__taban" onPointerDown={play} onKeyDown={(event) => { if ((event.key === ' ' || event.key === 'Enter') && !event.repeat) { event.preventDefault(); play(); } }}>
                {hit?.part === 'pad' && <path key={`p${hit.count}`} className="ezgi__halka" d={base} />}
                <path key={hit?.part === 'pad' ? hit.count : 'y'} className="ezgi__yuz" data-hit={hit?.part === 'pad' || undefined} d={base} />
                <foreignObject x={width / 2 - 32} y={height * 0.62} width="64" height="64" className="ezgi__ikon"><Icon icon={PlayIcon} size="lg" /></foreignObject>
              </g>
            )}
          </svg>
        </div>
        <div className="ezgi__alt">
          <div className="ezgi__tofy"><CharacterStage motion={playing ? 'listen' : heard ? 'high-five' : 'breathe'} size={wide ? 'md' : 'sm'} alt="" /></div>
          <ol className="ezgi__nota" aria-label="Today, in order">
            {[...today, 'pad' as const].map((part, i) => (
              <li key={part} data-on={step >= i || undefined} data-now={step === i || undefined} style={{ '--h': part === 'pad' ? 0 : skillNames.indexOf(part) } as CSSProperties}>
                {part === 'pad' ? <span className="ezgi__son" /> : <Icon icon={icons[part]} size="md" label={names[part]} />}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </SafeAreaScreen>
  );
}
