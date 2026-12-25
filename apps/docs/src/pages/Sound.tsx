import { useEffect, useRef, useState } from 'react';
import type { MomentName } from '@ds/core';
import { PlayIcon, StopIcon } from '@ds/icons';
import { createPlayer } from '@ds/player';
import manifest from '@ds/player/manifest.json';
import { IconButton } from '@ds/react';
import { List, Table } from '../doc/kit.tsx';
import { Hero, Page, Section } from '../doc/layout.tsx';
import { Snippet } from '../doc/motion.tsx';
import { Studio } from '../doc/studio.tsx';
import { plainCode } from '../doc/tables.tsx';

const kinds = [
  { id: 'wood', name: 'Tahta', text: 'Sonuç. Tok ve kısa: bir şey tamamlandı.' },
  { id: 'paper', name: 'Kâğıt', text: 'Hareket. Sayfa, kart, adım.' },
  { id: 'ink', name: 'Mürekkep', text: 'Kazanım, seçim, kayıt.' },
  { id: 'voice', name: 'Islık', text: 'Tofy. Kelime söylemez, sesini duyurur.' },
];
const loudest = -14;
const softest = -40;

const sounds = manifest.sounds;
const feels = Object.entries(manifest.haptics.feels);
const momentsOf = (feel: string) => Object.entries(manifest.haptics.moments).flatMap(([moment, wanted]) => (wanted === feel ? [moment] : []));

function useSample() {
  const [player] = useState(() => createPlayer());
  const [playing, setPlaying] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const wanted = useRef<string | null>(null);
  useEffect(() => {
    player.settings.set({ effects: true, haptics: true });
    return () => {
      clearTimeout(timer.current);
      player.settings.set({ effects: false, haptics: false });
    };
  }, [player]);
  const toggle = async (name: string) => {
    clearTimeout(timer.current);
    player.stop();
    wanted.current = playing === name ? null : name;
    if (!wanted.current) return setPlaying(null);
    // Sayfa yeni açıldıysa ses daha iniyordur; imza sesleri ancak istenince iner.
    await player.load(name as MomentName);
    if (wanted.current !== name) return;
    const length = player.play(name as MomentName);
    setPlaying(length ? name : null);
    if (length) timer.current = setTimeout(() => setPlaying(null), length);
  };
  return { playing, toggle };
}

export function SoundPage() {
  const { playing, toggle } = useSample();
  return (
    <Page
      hero={
        <Hero tone="notice" group="Temeller" title="Ses ve titreşim">
          <p>Önce kelime duyulur. Efekt onun arkasında kalır.</p>
        </Hero>
      }
    >
      <Section id="studyo" title="Stüdyo" lead="Her anın hareketi, sesi ve titreşimi aynı eksende." panel>
        <Studio />
      </Section>

      {kinds.map((kind) => (
        <Section key={kind.id} id={`ses-${kind.id}`} title={kind.name} lead={kind.text}>
          <ul className="doc-sounds">
            {sounds
              .filter((sound) => sound.kind === kind.id)
              .map((sound) => {
                const { name } = sound;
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

      <Section id="titresim" title="Titreşim" lead="Vuruş, sesin vuruşuyla aynı yerdedir. Yanlış cevapta uyarı titreşimi yoktur.">
        <Table title="Titreşimler" head={['His', 'Anlar', 'iPhone']} rows={feels.map(([name, { ios }]) => [<code key="i" className="doc-code">{name}</code>, momentsOf(name).join(', '), ios.map(([at, how]) => `${at} ms ${how}`).join(', ')])} />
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

      <Section id="kod" title="Kod" lead="Bileşen bir an ister, oynatıcı onu duyurur ve hissettirir.">
        <div className="doc-pair">
          <Snippet
            title="React"
            text={`import { createPlayer } from '@ds/player';
import { AppProvider } from '@ds/react';

const player = createPlayer();

<AppProvider player={player}>
  <App />
</AppProvider>`}
          />
          <Snippet
            title="React Native"
            text={`import { createPlayer } from '@ds/player/native';
import { AppProvider } from '@ds/react-native';

const player = createPlayer();

<AppProvider player={player}>
  <App />
</AppProvider>`}
          />
        </div>
        <p>{plainCode('Kullanıcı açınca `player.settings.set({ effects: true, haptics: true })` çağrılır.')}</p>
      </Section>
    </Page>
  );
}
