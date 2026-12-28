import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type MouseEvent, type PointerEvent } from 'react';
import { emblemShape, segmentTransform } from '@ds/brand';
import { skillNames, timing, type Skill } from '@ds/core';
import { ActionBar, Button, CharacterStage, Heading, Icon, SafeAreaScreen, Text, useAtLeast, useSoundSettings } from '@ds/react';
import { ListeningIcon, PlayIcon, ReadingIcon, SpeakingIcon, WritingIcon } from '@ds/icons';
import own from '@ds/player/manifest.json';
import reading from '@ds/player/sound/skill-reading.m4a?url';
import listening from '@ds/player/sound/skill-listening.m4a?url';
import speaking from '@ds/player/sound/skill-speaking.m4a?url';
import writing from '@ds/player/sound/skill-writing.m4a?url';
import pad from '@ds/player/sound/signature-short.m4a?url';
import './ezgi.css';

/** Çalgının bir parçası: dört parmak ve taban. */
type Part = Skill | 'pad';
const icons = { reading: ReadingIcon, listening: ListeningIcon, speaking: SpeakingIcon, writing: WritingIcon };
const names: Record<Part, string> = { reading: 'Reading', listening: 'Listening', speaking: 'Speaking', writing: 'Writing', pad: 'Play my day' };
const files: Record<Part, string> = { reading, listening, speaking, writing, pad };

/** Markanın ses ve titreşim listesinden: bir sesin vuruşları (ms), bir hissin tarayıcıdaki süresi (ms). */
const beatsOf = (sound: string): number[] => own.sounds.find(({ name }) => name === sound)?.beats ?? [0];
const { segment, stamp } = own.haptics.feels;
/** Ezginin ritmi markanın imzasıdır: dört nota, sonra taban. */
const rhythm = beatsOf('signature');
/** Basılan parça bir vuruş boyu yanar. */
const beat = rhythm[1]!;
/**
 * Dosyada çalmaya başlanan yer (sn). Beceri sesinde nota, parmak yere değince duyulur: çalgıda beklenmez, 10 ms öncesinden başlanır ki vuruşun başı kesilmesin.
 * Tabanın vuruşu kısa imzanın son vuruşudur.
 */
const startOf = (part: Part) => (part === 'pad' ? beatsOf('signature-short').at(-1)! : beatsOf(`skill-${part}`)[0]! - 10) / 1000;

/** Örnek günler: dört işin bittiği gün ve bugünkü gün sonu ekranının günü, "You listened, and you spoke." */
const days: Skill[][] = [['listening', 'writing', 'reading', 'speaking'], ['listening', 'speaking']];
/** `&gun=1` ekranı iki işli günle açar. */
const first = new URLSearchParams(location.search).get('gun') === '1' ? 1 : 0;
/** Ezgi her gün aynı uzunluktadır: dört nota ve taban. Az iş biten günde notalar baştan yinelenir, o gün eksik duyulmaz. */
const tuneOf = (jobs: Skill[]): Part[] => rhythm.map((_, i) => (i === rhythm.length - 1 ? 'pad' : jobs[i % jobs.length]!));

const says = [
  { title: 'Your day made a tune.', text: 'Press the big pad.' },
  { title: 'This is your day’s tune.', text: 'Now play it yourself.' },
];

/** token-dışı: hareket değildir. Kalkan parmağın click'i bu süreden önce gelir (ms); eski dokunmatik tarayıcı onu 300 ms bekletir. */
const sameTouch = 400;

const buffers = new Map<Part, Promise<AudioBuffer>>();
/** Ses ilk basıştan önce iner ve çözülür: ilk ezginin ritmi ağı beklemez. */
function load(part: Part) {
  const known = buffers.get(part) ?? fetch(files[part]).then((response) => response.arrayBuffer()).then((data) => new OfflineAudioContext(1, 1, 48000).decodeAudioData(data));
  buffers.set(part, known);
  known.catch(() => buffers.delete(part));
  return known;
}

/** Çocuğun ses ayarına uyar: kapalı kanal çalmaz, dosyası da inmez. */
function useNotes() {
  const { effects, haptics } = useSoundSettings().values;
  const stage = useRef<AudioContext>(undefined);
  useEffect(() => () => void stage.current?.close(), []);
  useEffect(() => {
    if (effects) (Object.keys(files) as Part[]).forEach(load);
  }, [effects]);
  return (part: Part) => {
    if (haptics) navigator.vibrate?.((part === 'pad' ? stamp : segment).web[0]![1]!);
    if (!effects) return;
    const live = (stage.current ??= new AudioContext());
    void live.resume();
    void load(part).then((buffer) => {
      const source = live.createBufferSource();
      source.buffer = buffer;
      source.connect(live.destination);
      source.start(0, startOf(part));
    });
  };
}

/** "Bye, Tofy" uygulamayı kapatır. Burada sıradaki örnek gün açılır. */
export default function Ezgi() {
  const [day, setDay] = useState(first);
  return (
    <SafeAreaScreen tone="finale" width="wide" footer={<ActionBar><Button size="lg" fullWidth onPress={() => setDay(day + 1)}>Bye, Tofy</Button></ActionBar>}>
      <Instrument key={day} tune={tuneOf(days[day % days.length]!)} />
    </SafeAreaScreen>
  );
}

function Instrument({ tune }: { tune: Part[] }) {
  const wide = useAtLeast('md');
  const tall = useAtLeast('md', 'height');
  const high = useAtLeast('lg', 'height');
  const size = wide && high ? 'lg' : 'md';
  const note = useNotes();
  /** Son basılan parça. `lit`: hâlâ yanıyor. */
  const [hit, setHit] = useState<{ part: Part; id: number; lit: boolean }>();
  const [step, setStep] = useState(-1);
  const [playing, setPlaying] = useState(false);
  const [heard, setHeard] = useState(false);
  const count = useRef(0);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const later = (run: () => void, time: number) => timers.current.push(setTimeout(run, time));
  const stop = () => timers.current.splice(0).forEach(clearTimeout);
  useEffect(() => stop, []);

  const strike = (part: Part) => {
    const id = ++count.current;
    setHit({ part, id, lit: true });
    later(() => setHit((now) => (now?.id === id ? { ...now, lit: false } : now)), beat);
    note(part);
  };
  const tap = (part: Part) => {
    stop();
    setPlaying(false);
    setStep(-1);
    strike(part);
  };
  const play = () => {
    stop();
    setPlaying(true);
    tune.forEach((part, i) => {
      const go = () => {
        setStep(i);
        strike(part);
      };
      // İlk nota dokunuşla aynı anda duyulur.
      if (i === 0) go();
      else later(go, rhythm[i]!);
    });
    later(() => {
      setPlaying(false);
      setStep(tune.length);
      setHeard(true);
    }, timing.taskCelebration);
  };

  const act = (part: Part) => (part === 'pad' ? play() : tap(part));
  /** Parmağın bu parçaya en son değdiği ya da kalktığı an. */
  const touched = useRef(-Infinity);
  const press = (part: Part) => ({
    role: 'button',
    tabIndex: 0,
    'aria-label': names[part],
    // Çalgı, buton gibi parmak kalkınca değil, değdiği an çalar.
    onPointerDown: ({ timeStamp }: PointerEvent) => {
      touched.current = timeStamp;
      act(part);
    },
    onPointerUp: ({ timeStamp }: PointerEvent) => void (touched.current = timeStamp),
    // Ekran okuyucunun "etkinleştir"i yalnızca click gönderir. Elin ardından gelen click aynı dokunuştur, ikinci kez çalmaz.
    onClick: ({ timeStamp }: MouseEvent) => {
      if (timeStamp - touched.current > sameTouch) act(part);
    },
    onKeyDown: (event: KeyboardEvent) => {
      if (event.key !== ' ' && event.key !== 'Enter') return;
      event.preventDefault();
      if (!event.repeat) act(part);
    },
  });
  /** Odak çalgıdayken 1, 2, 3 ve 4 parmaklardır; odak da basılan parmağa geçer. Başka yerde tek tuşluk kısayol yoktur (WCAG 2.1.4). */
  const onKeyDown = (event: KeyboardEvent<SVGSVGElement>) => {
    const at = Number(event.key) - 1;
    const skill = skillNames[at];
    if (!skill || event.repeat || event.ctrlKey || event.metaKey || event.altKey) return;
    event.currentTarget.querySelectorAll<SVGGElement>('.ezgi__parmak')[at]!.focus();
    tap(skill);
  };

  const { viewBox, base, segments } = emblemShape;
  const [, , width = 0, height = 0] = viewBox.split(' ').map(Number);
  const parts: Part[] = base ? [...skillNames, 'pad'] : [...skillNames];
  return (
    <div className="ezgi" data-layout={wide && !tall ? 'side' : 'stack'} data-roomy={(tall && (wide || high)) || undefined}>
      {/* İki söz aynı yerde durur: ezgi bitince pati boy değiştirmez. */}
      <div className="ezgi__bas" aria-live="polite">
        {says.map(({ title, text }, i) => (
          <div key={title} className="ezgi__soz" data-shown={i === Number(heard) || undefined}>
            <Heading level={1} size={wide && !tall ? 'title' : 'display'} className="ezgi__baslik">{title}</Heading>
            <Text tone="soft">{text}</Text>
          </div>
        ))}
      </div>
      <div className="ezgi__calgi" style={{ '--en': width, '--boy': height } as CSSProperties}>
        <svg viewBox={viewBox} className="ezgi__pati" role="group" aria-label="The day’s tune" onKeyDown={onKeyDown}>
          {hit && <Shape key={hit.id} part={hit.part} className="ezgi__halka" />}
          {parts.map((part) => {
            const on = hit?.part === part;
            const finger = part === 'pad' ? undefined : segments[skillNames.indexOf(part)]!;
            // token-dışı: ölçü amblemin kendi birimindedir. Parmağın ikonu ortasında, tabanınki en geniş yerinde durur.
            const mark = finger ? 44 : 64;
            const [x, y] = finger ? [finger.cx, finger.cy] : [width / 2, height * 0.62 + mark / 2];
            return (
              <g key={part} className={finger ? 'ezgi__parmak' : 'ezgi__taban'} {...press(part)}>
                <g key={on ? hit.id : 0} className="ezgi__yuz" data-hit={on || undefined} data-lit={(on && hit.lit) || undefined}>
                  <Shape part={part} className="ezgi__zemin" />
                  <Shape part={part} className="ezgi__isik" />
                </g>
                <foreignObject x={x - mark / 2} y={y - mark / 2} width={mark} height={mark} className="ezgi__ikon"><Icon icon={part === 'pad' ? PlayIcon : icons[part]} size="lg" tone="inherit" /></foreignObject>
              </g>
            );
          })}
        </svg>
      </div>
      <div className="ezgi__alt" data-size={size}>
        {tall && <div className="ezgi__tofy"><CharacterStage motion={playing ? 'listen' : heard ? 'high-five' : 'breathe'} size={size} alt="" /></div>}
        <ol className="ezgi__nota" aria-label="Today, in order">
          {tune.map((part, i) => (
            <li key={i} data-on={step >= i || undefined} data-now={step === i || undefined} style={{ '--h': part === 'pad' ? 0 : skillNames.indexOf(part) } as CSSProperties}>
              {part === 'pad' ? <span className="ezgi__son"><span className="ds-hidden">The big pad</span></span> : <Icon icon={icons[part]} size={size} label={names[part]} tone="inherit" />}
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

/** Amblemin bir parçası, markanın çizdiği yerde. */
function Shape({ part, className }: { part: Part; className: string }) {
  const finger = part === 'pad' ? undefined : emblemShape.segments[skillNames.indexOf(part)]!;
  if (!finger) return <path className={className} d={emblemShape.base} />;
  const { d, cx, cy, rx, ry } = finger;
  return <g transform={segmentTransform(finger)}>{d ? <path className={className} d={d} /> : <ellipse className={className} cx={cx} cy={cy} rx={rx} ry={ry} />}</g>;
}
