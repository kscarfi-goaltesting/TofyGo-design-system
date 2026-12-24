import { useEffect, useRef, useState } from 'react';
import type { SoundName } from '@tofygo/core';
import { PlayIcon, StopIcon } from '@tofygo/icons';
import { loadSound, sounds } from '@tofygo/motion';
import { IconButton } from '@tofygo/react';
import { useTokenMeta } from '../doc/data.ts';
import { List, Table } from '../doc/kit.tsx';
import { Hero, Page, Section } from '../doc/layout.tsx';
import { Snippet } from '../doc/motion.tsx';
import { plainCode } from '../doc/tables.tsx';

const kinds = [
  { id: 'wood', name: 'Tahta', text: 'Sonuç. Tok ve kısa: bir şey tamamlandı.' },
  { id: 'paper', name: 'Kâğıt', text: 'Hareket. Sayfa, kart, adım.' },
  { id: 'ink', name: 'Mürekkep', text: 'Kazanım. Damla ve seçim.' },
  { id: 'voice', name: 'Islık', text: 'Tofy. Kelime söylemez, sesini duyurur.' },
];
const loudest = -14;
const softest = -40;

function useSample() {
  const audio = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState<SoundName | null>(null);
  useEffect(() => () => audio.current?.pause(), []);
  const toggle = async (name: SoundName) => {
    audio.current?.pause();
    if (playing === name) return setPlaying(null);
    const next = new Audio(await loadSound(name));
    audio.current = next;
    next.addEventListener('ended', () => setPlaying((now) => (now === name ? null : now)));
    setPlaying(name);
    await next.play().catch(() => setPlaying(null));
  };
  return { playing, toggle };
}

export function SoundPage() {
  const { playing, toggle } = useSample();
  const haptics = useTokenMeta().filter((token) => token.id.startsWith('haptic.'));
  const names = Object.keys(sounds) as SoundName[];
  return (
    <Page
      hero={
        <Hero tone="sun" group="Temeller" title="Ses ve titreşim">
          <p>Önce kelime duyulur. Efekt onun arkasında kalır.</p>
        </Hero>
      }
    >
      {kinds.map((kind, index) => (
        <Section key={kind.id} id={`ses-${kind.id}`} title={kind.name} lead={kind.text} panel={index === 0}>
          <ul className="doc-sounds">
            {names
              .filter((name) => sounds[name].kind === kind.id)
              .map((name) => {
                const sound = sounds[name];
                return (
                  <li key={name}>
                    <IconButton icon={playing === name ? StopIcon : PlayIcon} label={playing === name ? `Durdur: ${name}` : `Dinle: ${name}`} variant="secondary" onPress={() => void toggle(name)} />
                    <div>
                      <strong>{sound.when}</strong>
                      <span>
                        <code className="doc-code">{name}</code> {sound.audible} ms, {sound.level} LUFS
                      </span>
                      <span className="doc-sounds__level" aria-hidden="true">
                        <i style={{ inlineSize: `${((sound.level - softest) / (loudest - softest)) * 100}%` }} />
                      </span>
                    </div>
                  </li>
                );
              })}
          </ul>
        </Section>
      ))}

      <Section id="titresim" title="Titreşim" lead="Altı titreşim vardır. Yanlış cevapta uyarı titreşimi yoktur.">
        <Table title="Titreşimler" head={['Ad', 'Cihazdaki karşılığı', 'Not']} rows={haptics.map((token) => [<code key="i" className="doc-code">{token.id.slice(7)}</code>, String(token.value), token.description ?? ''])} />
      </Section>

      <Section id="kurallar" title="Kurallar">
        <List
          items={[
            'Ses ve titreşim varsayılan olarak kapalıdır. Uygulama açar.',
            'İngilizce kelime çalarken hiçbir efekt çalmaz.',
            'Her sesin görsel karşılığı vardır. Sesi kapatan çocuk hiçbir şey kaçırmaz.',
            'Efektler kelimenin düzeyine göre hazırlandı; ayrıca kısılmaz.',
            'Art arda gelen doğru cevapta aynı ses yinelenmez, dört çeşit sırayla çalar.',
          ]}
        />
      </Section>

      <Section id="kod" title="Kod" lead="Bileşen sesin adını ister, uygulama çalar.">
        <div className="doc-pair">
          <Snippet
            title="React"
            text={`import { loadSound } from '@tofygo/motion';
import { TofyProvider } from '@tofygo/react';

<TofyProvider
  onSound={async (name) => {
    await new Audio(await loadSound(name)).play();
  }}
>
  <App />
</TofyProvider>`}
          />
          <Snippet
            title="React Native"
            text={`import { createAudioPlayer } from 'expo-audio';
import { soundSources } from '@tofygo/motion/native/sounds';
import { TofyProvider, type SoundName } from '@tofygo/react-native';

/** Efekti çalar, bitince çalıcıyı bırakır. Bırakılmayan çalıcılar bellekte birikir. */
const playSound = (name: SoundName) => {
  const player = createAudioPlayer(soundSources[name][0]);
  player.addListener('playbackStatusUpdate', (status) => {
    if (status.didJustFinish || status.error) player.remove();
  });
  player.play();
};

<TofyProvider onSound={playSound}>
  <App />
</TofyProvider>`}
          />
        </div>
        <p>{plainCode('Titreşim için `onHaptic` aynı yolla verilir.')}</p>
      </Section>
    </Page>
  );
}
