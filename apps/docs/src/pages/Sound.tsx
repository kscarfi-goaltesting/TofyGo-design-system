import { useEffect, useRef, useState } from 'react';
import type { MomentName } from '@ds/core';
import { MusicIcon, PlayIcon, StopIcon } from '@ds/icons';
import { createPlayer } from '@ds/player';
import manifest from '@ds/player/manifest.json';
import { IconButton } from '@ds/react';
import { List, Table } from '../doc/kit.tsx';
import { Hero, Page, Section } from '../doc/layout.tsx';
import { Snippet } from '../doc/motion.tsx';
import { Studio, type StudioSound } from '../doc/studio.tsx';
import { plainCode } from '../doc/tables.tsx';
import { Wave, WaveKey } from '../doc/wave.tsx';

const kinds = [
  { id: 'wood', name: 'Tahta', text: 'Sonuç. Tok ve kısa: bir şey tamamlandı.' },
  { id: 'paper', name: 'Kâğıt', text: 'Hareket. Sayfa, kart, adım.' },
  { id: 'ink', name: 'Mürekkep', text: 'Kazanım, seçim, kayıt.' },
  { id: 'voice', name: 'Islık', text: 'Tofy. Kelime söylemez, sesini duyurur.' },
];

type Sound = { name: string; kind: string; level: number; audible: number; from?: number; beats?: number[]; when: string };
const sounds: Sound[] = manifest.sounds;
const feels = Object.entries(manifest.haptics.feels);
const momentsOf = (feel: string) => Object.entries(manifest.haptics.moments).flatMap(([moment, wanted]) => (wanted === feel ? [moment] : []));

/** Sayfanın tek oynatıcısı. Kanallar kapalı başlar; ilk oynat dokunuşu yalnızca bu sayfanınkini açar. */
function useSample() {
  const [player] = useState(() => createPlayer());
  const [playing, setPlaying] = useState<{ name: string; left: number } | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const holder = useRef<() => void>(undefined);
  const turns = useRef(new Map<string, number>());
  useEffect(
    () => () => {
      holder.current?.();
      player.settings.set({ effects: false, haptics: false });
    },
    [player],
  );
  const sound: StudioSound = {
    take(leave) {
      const last = holder.current;
      holder.current = leave;
      player.stop();
      last?.();
    },
    load(moment) {
      player.settings.set({ effects: true, haptics: true });
      return player.load(moment);
    },
    play(moment, still) {
      const length = player.play(moment, still);
      if (length) turns.current.set(moment, sound.turn(moment) + 1);
      return length;
    },
    turn: (moment) => turns.current.get(moment) ?? 0,
  };
  const toggle = async (name: MomentName) => {
    if (playing?.name === name) return sound.take();
    let isMine = true;
    sound.take(() => {
      isMine = false;
      clearTimeout(timer.current);
      setPlaying(null);
    });
    await sound.load(name);
    if (!isMine) return;
    // Listede görüntü yoktur: ses de ilk vuruşundan başlar.
    const left = sound.play(name, true);
    setPlaying(left ? { name, left } : null);
    timer.current = setTimeout(() => setPlaying(null), left);
  };
  return { playing, toggle, sound };
}

function SoundRow({ sound: { name, when, audible, level, from = 0, beats = [] }, left, onPress }: { sound: Sound; left?: number; onPress: () => void }) {
  return (
    <li data-playing={left ? true : undefined}>
      <IconButton icon={left ? StopIcon : PlayIcon} label={left ? `Durdur: ${name}` : `Dinle: ${name}`} variant="secondary" onPress={onPress} />
      <strong>{when}</strong>
      <span className="doc-sounds__facts">
        <code className="doc-code">{name}</code>
        <span>
          {audible} ms, {level.toLocaleString('tr')} LUFS
        </span>
      </span>
      <Wave name={name} length={audible} beats={beats.map((beat) => beat - from)} left={left} />
    </li>
  );
}

export function SoundPage() {
  const { playing, toggle, sound } = useSample();
  return (
    <Page
      hero={
        <Hero tone="notice" group="Temeller" title="Ses ve titreşim" icon={MusicIcon}>
          <p>Önce kelime duyulur. Efekt onun arkasında kalır.</p>
        </Hero>
      }
    >
      <Section id="studyo" title="Stüdyo" lead="Her anın hareketi, sesi ve titreşimi aynı eksende." panel>
        <Studio sound={sound} />
      </Section>

      {sounds.length > 0 ? (
        <Section id="dalga" title="Dalga nasıl okunur">
          <WaveKey />
        </Section>
      ) : (
        <Section id="sesler" title="Sesler">
          <p>{plainCode('Bu markanın sesi yok. Uygulama sessiz çalışır, her anın görsel karşılığı durur. Eklemek için dosyaları markanın `sounds/` klasörüne koyun, `sounds/sounds.json` dosyasında anlarına bağlayın ve `pnpm marka` komutunu çalıştırın.')}</p>
        </Section>
      )}

      {kinds.map((kind) => {
        const own = sounds.filter((sound) => sound.kind === kind.id);
        return (
          own.length > 0 && (
            <Section key={kind.id} id={`ses-${kind.id}`} title={kind.name} lead={kind.text}>
              <ul className="doc-sounds">
                {own.map((sound) => (
                  <SoundRow key={sound.name} sound={sound} left={playing?.name === sound.name ? playing.left : undefined} onPress={() => void toggle(sound.name as MomentName)} />
                ))}
              </ul>
            </Section>
          )
        );
      })}

      <Section id="titresim" title="Titreşim" lead={feels.length ? 'Vuruş, sesin vuruşuyla aynı yerdedir. Yanlış cevapta uyarı titreşimi yoktur.' : undefined}>
        {feels.length ? (
          <Table title="Titreşimler" head={['His', 'Anlar', 'iPhone']} rows={feels.map(([name, { ios }]) => [<code key="i" className="doc-code">{name}</code>, momentsOf(name).join(', '), ios.map(([at, how]) => `${at} ms ${how}`).join(', ')])} />
        ) : (
          <p>{plainCode('Bu markanın titreşimi yok. Eklemek için hangi anın nasıl titreyeceğini markanın `haptics/haptics.json` dosyasına yazın ve `pnpm marka` komutunu çalıştırın.')}</p>
        )}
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
