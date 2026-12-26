import { useEffect, useState, type CSSProperties } from 'react';
import { emblemShape } from '@ds/brand';
import { skillNames, SkillProgressTexts, timing, windowLabel, type Skill } from '@ds/core';
import { ListeningIcon, ReadingIcon, SpeakingIcon, WritingIcon } from '@ds/icons';
import { Icon, SkillProgress, useMessages, useReducedMotion, type WordName } from '@ds/ui';
import hat from '@cizim/word/hat.svg';
import key from '@cizim/word/key.svg';
import umbrella from '@cizim/word/umbrella.svg';

const icons = { reading: ReadingIcon, listening: ListeningIcon, speaking: SpeakingIcon, writing: WritingIcon };
/** Örnekteki günün kelimeleri. Sistemde çizimi `@ds/art` adından yükler. */
const pictures: Partial<Record<WordName, string>> = { umbrella, hat, key };

/** Ekran geçişi 280 ms sürer. Parmaklar ekran oturduktan sonra dolar ki iki hareket üst üste binmesin. */
const wait = 400;

const [left = 0, top = 0, wide = 1, tall = 1] = emblemShape.viewBox.split(' ').map(Number);
const percent = (value: number) => `${value * 100}%`;

export interface SkillPawProps {
  skills: Partial<Record<Skill, boolean>>;
  /** Bugün bitenler. Ekran açılınca yalnızca bunlar dolar, öncekiler dolu durur. */
  today: readonly Skill[];
  /** Bugünün kelimeleri, en çok üç. */
  words: readonly WordName[];
  city: string;
}

/** Günün patisi: parmaklarda beceriler, tabanda günün kelimeleri. Sistemin `SkillProgress`i altta durur ve kendi hareketini yapar, içi onun üstüne gelir. */
export function SkillPaw({ skills, today, words, city }: SkillPawProps) {
  const messages = useMessages(SkillProgressTexts);
  const reduced = useReducedMotion();
  const [filled, setFilled] = useState(false);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    const start = setTimeout(() => {
      setFilled(true);
      setPlaying(true);
    }, wait);
    return () => clearTimeout(start);
  }, []);
  // Dokunuş hareketi keser: parmaklar ve ikonlar birlikte son hâlini alır.
  useEffect(() => {
    if (!playing) return;
    const life = new AbortController();
    for (const name of ['pointerdown', 'keydown']) window.addEventListener(name, () => setPlaying(false), { capture: true, signal: life.signal });
    return () => life.abort();
  }, [playing]);
  const shown = filled ? skills : { ...skills, ...Object.fromEntries(today.map((skill) => [skill, false])) };
  const done = skillNames.filter((skill) => skills[skill]);
  const said = `${messages.summary(done, city)} Words: ${new Intl.ListFormat('en').format(words)}.`;
  // Dolan parmağın sırası `SkillProgress`tekiyle aynıdır.
  const turns = done.filter((skill) => today.includes(skill));

  const drawn = (
    <span
      className="on-pati__kelimeler"
      data-alt={windowLabel === null || undefined}
      style={windowLabel ? ({ '--_x': percent(windowLabel.x), '--_y': percent(windowLabel.y), '--_en': percent(windowLabel.width) } as CSSProperties) : undefined}
    >
      {words.map((word) => (
        <img key={word} src={pictures[word]} alt="" />
      ))}
    </span>
  );

  return (
    <span className="on-pati" role="img" aria-label={said} data-playing={playing ? (reduced ? 'fade' : 'press') : undefined} style={{ '--_sure': `${timing.emblemFill}ms` } as CSSProperties}>
      <span className="on-pati__iz">
        <SkillProgress size="xl" skills={shown} cityId={city} />
        {skillNames.map((skill, index) => {
          const { cx, cy } = emblemShape.segments[index]!;
          const turn = turns.indexOf(skill);
          return (
            <span
              key={skill}
              className="on-pati__parmak"
              data-full={shown[skill] || undefined}
              data-turn={turn < 0 ? undefined : turn}
              style={{ '--_x': percent((cx - left) / wide), '--_y': percent((cy - top) / tall), '--_sira': turn } as CSSProperties}
            >
              <Icon icon={icons[skill]} tone="inherit" />
              <Icon icon={icons[skill]} tone="inherit" className="on-pati__dolu" />
            </span>
          );
        })}
        {windowLabel && drawn}
      </span>
      {/* Tabanı olmayan amblemde (marka seçer) kelimeler patinin altında durur. */}
      {!windowLabel && drawn}
    </span>
  );
}
