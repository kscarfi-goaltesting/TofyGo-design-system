import { useEffect, useMemo, useState } from 'react';
import { ActionBar, Button, CharacterStage, Heading, LessonProgress, SafeAreaScreen, SpeakButton, Text, useAtLeast, useMoment, useSpeech } from '@ds/react';
import { realVoice, sampleVoice } from '../ortak/mikrofon.ts';
import { lamp, lampGlass, layers, windows } from './sahne.ts';
import './sokak.css';

const words = [
  { text: 'umbrella', parts: ['um', 'brel', 'la'] },
  { text: 'window', parts: ['win', 'dow'] },
  { text: 'streetlight', parts: ['street', 'light'] },
];
const useReal = new URLSearchParams(location.search).get('mik') === '1';

export default function Sokak() {
  const moment = useMoment();
  const wide = useAtLeast('md');
  const [index, setIndex] = useState(0);
  const [heard, setHeard] = useState(0);
  const word = words[Math.min(index, words.length - 1)]!;
  const speech = useSpeech({ createSpeech: useReal ? realVoice : sampleVoice, resetKey: word.text });
  const listening = speech.phase === 'listening' || speech.phase === 'processing';
  const level = useLevel(speech.level, listening);
  const done = heard === words.length;

  useEffect(() => {
    if (speech.phase !== 'heard') return;
    setHeard(index + 1);
    if (index + 1 < words.length) {
      const timer = setTimeout(() => setIndex(index + 1), 1100);
      return () => clearTimeout(timer);
    }
    const timer = setTimeout(() => moment('task-done'), 500);
    return () => clearTimeout(timer);
  }, [speech.phase]);

  // Söylenmiş kelimelerin camları yanık kalır. Konuşurken ses yükseldikçe ışık lambadan dışarı yayılır.
  const share = Math.ceil(windows.length / words.length);
  const lit = Math.min(windows.length, Math.max(heard * share, listening ? heard * share + Math.round(level * share * 1.15) : 0));

  return (
    <SafeAreaScreen tone="finale" width="wide" footer={<ActionBar><Button size="lg" fullWidth disabled={!done} onPress={() => { setHeard(0); setIndex(0); }}>Good night, London</Button></ActionBar>}>
      <div className="sokak" data-done={done || undefined} data-wide={wide || undefined}>
        <LessonProgress value={heard} total={words.length} onClose={() => { setHeard(0); setIndex(0); }} />
        <Street lit={lit} level={listening ? level : heard / words.length} wide={wide} done={done} />
        <div className="sokak__alt">
          {done ? (
            <div className="sokak__son">
              <Heading level={1}>You lit the whole street!</Heading>
              <Text tone="soft">With three words.</Text>
            </div>
          ) : (
            <>
              <div className="sokak__soz">
                <Text tone="soft">Say it. Watch the windows.</Text>
                <Heading level={1}>{word.text}</Heading>
              </div>
              <SpeakButton key={word.text} text={word.text} parts={word.parts} phase={speech.phase} misses={speech.misses} level={speech.level} size="lg" onStart={speech.start} onStop={speech.stop} />
            </>
          )}
        </div>
      </div>
      <p className="ds-hidden" role="status">{heard > 0 ? `${heard * share} windows are lit.` : ''}</p>
    </SafeAreaScreen>
  );
}

/** Seviye bileşene depo olarak gelir; sahne onu kare kare değil, geldikçe okur. */
function useLevel(source: ReturnType<typeof useSpeech>['level'], on: boolean): number {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!on || typeof source === 'number') return setValue(typeof source === 'number' ? source : 0);
    const read = () => setValue(source.get());
    read();
    return source.subscribe(read);
  }, [source, on]);
  return value;
}

function Street({ lit, level, wide, done }: { lit: number; level: number; wide: boolean; done: boolean }) {
  const scene = useMemo(() => layers.map(({ color, d }, i) => <path key={i} className={`sokak-${color}`} fillRule="evenodd" d={d} />), []);
  return (
    <div className="sokak__sahne">
      <svg viewBox={wide ? '0 520 6684 2240' : '2860 420 3600 3200'} preserveAspectRatio={wide ? 'xMidYMin slice' : 'xMidYMid slice'} role="img" aria-label="A street in London at night">
        <rect className="sokak-sky" width="6684" height="3764" />
        <g style={{ transformOrigin: `${lamp.x}px ${lamp.y}px` }}>
          {[2100, 1360, 760].map((r, i) => (
            <circle key={r} className="sokak-isik" data-ring={i} cx={lamp.x} cy={lamp.y} r={r} style={{ transform: `scale(${Math.max(0, Math.min(1.12, level * (1.05 + i * 0.12)))})`, transformOrigin: `${lamp.x}px ${lamp.y}px` }} />
          ))}
        </g>
        {scene}
        <path className="sokak-cam sokak-cam--lamba" data-lit={level > 0.02 || lit > 0 || undefined} d={lampGlass} />
        {windows.map(({ d }, i) => (
          <path key={i} className="sokak-cam" data-lit={i < lit || undefined} d={d} style={{ transitionDelay: i < lit ? `${Math.min(i % 24, 12) * 14}ms` : '0ms' }} />
        ))}
      </svg>
      {done && <span className="sokak__tofy"><CharacterStage motion="hello" size={wide ? 'lg' : 'md'} alt="Tofy waves under the light" /></span>}
    </div>
  );
}
