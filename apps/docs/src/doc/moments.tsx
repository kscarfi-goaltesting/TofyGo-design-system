import { useEffect, useRef, useState } from 'react';
import type { MomentName } from '@ds/core';
import { PlayIcon, StopIcon, VibrationIcon } from '@ds/icons';
import type { SoundPlayer } from '@ds/player';
import manifest from '@ds/player/manifest.json';
import { Icon, IconButton } from '@ds/react';
import { kebab } from '../kebab.ts';
import { DocLink } from './layout.tsx';
import type { Ask, Links } from './links-types.ts';
import { Folded } from './more.tsx';
import { onSight } from './still.ts';
import { plainCode } from './tables.tsx';
import { useLinks } from './token-table.ts';
import './moments.css';

/** Sesi olmayan anlar ses listesinde yoktur, ne zaman istendikleri burada yazar. */
const unheard: Partial<Record<string, string>> = {
  step: 'Adım ya da eşik geçildi',
  hold: 'Basılı tutuldu',
  listen: 'Kelimeyi çalan butona basıldı',
  danger: 'Geri alınamayan iş onaylandı',
};
const sounds = new Map(manifest.sounds.map((sound) => [sound.name, sound]));
const wanted: Partial<Record<string, string>> = manifest.haptics.moments;
const feels: Partial<Record<string, { web: number[][] }>> = manifest.haptics.feels;
const beats = (name: string) => feels[wanted[name] ?? '']?.web ?? [];

const counts = ['', 'tek', 'iki', 'üç', 'dört', 'beş', 'altı'];
const kinds = { web: 'Yalnızca web’de.', native: 'Yalnızca React Native’de.' } as const;
function facts({ name, by, only }: Ask): string {
  const sound = sounds.get(name);
  const count = beats(name).length;
  if (!sound && !count) return 'Duyulan, kelimenin kendisidir.';
  const beat = `titreşim ${counts[count] ?? count} vuruş`;
  const what = !sound ? `yalnızca ${beat}` : `ses ${sound.audible} ms${count ? `, ${beat}` : ''}`;
  return `${what}.${by ? ` \`${by}\` ister.` : ''}${only ? ` ${kinds[only]}` : ''}`;
}

/** Kendi anı olmayan bileşenin içinde ses çıkaran bileşenler: pencerenin kapat butonu gibi. */
function innerVoices(links: Links, id: string, seen = new Set<string>()): string[] {
  if (seen.has(id)) return [];
  seen.add(id);
  const uses = links.pieces.find((piece) => piece.id === id)?.uses ?? [];
  return [...new Set(uses.flatMap((piece) => (links.moments[piece]?.length ? [piece] : innerVoices(links, piece, seen))))];
}

/** Çalıcı bölüm görününce iner, sayfa açılırken beklenmez. */
function useSample() {
  const box = useRef<HTMLDivElement>(null);
  const player = useRef<Promise<SoundPlayer>>(undefined);
  const timer = useRef<number>(undefined);
  const [playing, setPlaying] = useState<string | null>(null);
  const load = () =>
    (player.current ??= import('@ds/player').then(({ createPlayer }) => {
      const made = createPlayer();
      made.settings.set({ effects: true, haptics: true });
      return made;
    }));
  useEffect(() => {
    const unseen = box.current ? onSight(box.current, () => void load()) : undefined;
    return () => {
      unseen?.();
      window.clearTimeout(timer.current);
      void player.current?.then((made) => {
        made.stop();
        made.settings.set({ effects: false, haptics: false });
      });
    };
  }, []);
  const toggle = async (name: string) => {
    window.clearTimeout(timer.current);
    const made = await load();
    made.stop();
    const length = playing === name ? 0 : made.play(name as MomentName);
    setPlaying(length ? name : null);
    if (length) timer.current = window.setTimeout(() => setPlaying(null), length);
  };
  return { box, playing, toggle };
}

/** Bileşenin istediği ses ve titreşim anları. Liste koddan okunur, sesler gerçek çalıcıyla duyulur. */
export function Moments({ id }: { id: string }) {
  const links = useLinks();
  const { box, playing, toggle } = useSample();
  const asks = links.moments[id] ?? [];
  const inside = asks.length ? [] : innerVoices(links, id);
  const longest = Math.max(400, ...asks.map(({ name }) => Math.max(sounds.get(name)?.audible ?? 0, ...beats(name).map(([at = 0]) => at))));
  const list = (shown: Ask[]) => (
    <ul className="doc-moments">
      {shown.map((ask) => {
        const { name } = ask;
        const sound = sounds.get(name);
        const when = sound?.when ?? unheard[name] ?? name;
        return (
          <li key={name}>
            {sound ? (
              <IconButton icon={playing === name ? StopIcon : PlayIcon} label={playing === name ? `Durdur: ${when}` : `Dinle: ${when}`} variant="secondary" onPress={() => void toggle(name)} />
            ) : (
              <span className="doc-moments__still">
                <Icon icon={VibrationIcon} tone="inherit" />
              </span>
            )}
            <div>
              <strong>{when}</strong>
              <span className="doc-moments__facts">
                <code className="doc-code">{name}</code> {plainCode(facts(ask))}
              </span>
              <span className="doc-moments__line" aria-hidden="true">
                {sound && <i style={{ inlineSize: `${(sound.audible / longest) * 100}%` }} />}
                {beats(name).map(([at = 0]) => (
                  <b key={at} style={{ insetInlineStart: `${(at / longest) * 100}%` }} />
                ))}
              </span>
            </div>
          </li>
        );
      })}
    </ul>
  );
  const names = inside.map((piece, index) => (
    <span key={piece}>
      {index > 0 && ', '}
      <DocLink to={`${kebab(piece)}--belge`}>{piece}</DocLink>
    </span>
  ));
  return (
    <div className="doc-moments-all" ref={box}>
      <h3 className="doc-h3">Ses ve titreşim</h3>
      {asks.length > 0 && (
        <Folded items={asks} open={4} title={(rest) => `Kalan ${rest.length} an`}>
          {list}
        </Folded>
      )}
      <p className="doc-moments__note">
        {asks.length > 0 ? 'Çubuk ses, nokta titreşimdir. ' : names.length === 0 ? 'Bu bileşen ses çıkarmaz, titremez.' : <>Kendi sesi ve titreşimi yok. Dokununca içindeki parça çalar: {names}. </>}
        {asks.length + names.length > 0 && (
          <>
            İkisi de kapalı başlar, uygulama açar. Kurulumu: <DocLink to="temel-ses--belge">Ses ve titreşim</DocLink>
          </>
        )}
      </p>
    </div>
  );
}
