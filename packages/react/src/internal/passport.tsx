import { useRef, type CSSProperties, type ReactNode } from 'react';
import { hasCharacter } from '@ds/brand';
import { stampBox, stampColumn, stampOutline, stampRoom, stampRow, stampRows, stampSpot, stampTurn, useCityName, type CharacterMotion, type CharacterPose, type PassportPageProps, type PassportStamp, type StampPlace } from '@ds/core';
import { characterMotions, trimIn } from '@ds/motion';
import { CharacterStage } from '../CharacterStage/CharacterStage.tsx';
import { Stamp } from '../Stamp/Stamp.tsx';
import { Surface } from '../Surface/Surface.tsx';
import { trimOf } from './character-trim.ts';
import { cx } from './cx.ts';
import { useNarrowBox } from './narrow.ts';
import { usePress } from './press.ts';
import { useMergedRef } from './refs.ts';
import { SceneContext } from './scene.ts';
import type { WebProps } from './web-props.ts';
import { Whole } from './whole.tsx';

export interface PassportProps extends Pick<PassportPageProps, 'newStamp' | 'onPressStamp' | 'testID'>, WebProps<HTMLElement> {
  /** Sayfanın başlığı ve yanındaki söz. `labelledBy` başlığın kimliğidir. */
  head: ReactNode;
  labelledBy: string;
  stamps: readonly (PassportStamp & Partial<StampPlace>)[];
  /** Çocuğun bastığı sayfa: her damga kendi yerinde, ikişer. Verilmezse damgalar sıraya dizilir. */
  paired?: boolean | undefined;
  /** Çocuk daha basmadı: basacağı yerin dışındaki boş yerler silik durur, adları yazılmaz. Sayfa boş görünmez, iş yine tektir. */
  waiting?: boolean | undefined;
  size: 'md' | 'lg';
  /** Kâğıt yatıştı mı? Yeni damga ondan sonra iner. */
  settled: boolean;
  /** Damgaların üstünde duran katman: çocuğun elindeki damga. */
  over?: ReactNode;
  /** Sayfanın altındaki tek iş. Karakter yanında durur. */
  work?: ReactNode;
  /** Karakterin bir kez yapacağı sevinç. Verilmezse bekler. */
  cheers?: CharacterMotion | undefined;
  /** Sevinçten sonra kaldığı duruş: şehrin eşyasını tutar. */
  pose?: CharacterPose | undefined;
  tabIndex?: number | undefined;
}

/** Sevincin en yüksek ve en geniş anı: duran karesi sıçrayışın tepesidir. Karakterin yeri buna göre baştan ayrılır. */
const leap = hasCharacter ? characterMotions.jump.trim : undefined;

/** Pasaportun sayfası. PassportPage ve StampPress aynı kâğıdı kullanır: damga basılınca hiçbir şey yerinden oynamaz. */
export function Passport({ head, labelledBy, stamps, paired = false, waiting = false, newStamp, onPressStamp, size, settled, over, work, cheers, pose, tabIndex, testID, className, id, ref }: PassportProps) {
  const nameOf = useCityName();
  const page = useRef<HTMLElement>(null);
  // Boyu CSS verir. Burada yalnızca çizim seçilir: en büyük boyda baskının dokusu görünür.
  // Dört damgaya kadar sayfa tablette de dolar: damgalar ikişer durur ve büyür.
  const few = stamps.length <= 4;
  const art = useNarrowBox(page, few ? '--ds-passport-page-wide-few' : '--ds-passport-page-wide') ? size : 'xl';
  return (
    <section ref={useMergedRef(page, ref)} id={id} className={cx('ds-passport-page', className)} data-size={size} data-testid={testID} tabIndex={tabIndex} aria-labelledby={labelledBy}>
      <Surface tone="record" padding="lg" rounded>
        <div className="ds-passport-page__frame" data-few={few || undefined} data-paired={paired || undefined} data-work={work ? true : undefined} style={paired ? ({ '--_rows': stampRows(stamps.length), '--_fall': stampRoom } as CSSProperties) : undefined}>
          <div className="ds-passport-page__head">{head}</div>
          <div className="ds-passport-page__sheet">
            <ul className="ds-passport-page__stamps">
              {stamps.map(({ city, stamped, note, mark, seat = 0, ...spot }, index) => {
                const { drop, shift } = { ...stampSpot(index), ...spot };
                const isNew = stamped && city === newStamp;
                const printed = stamped && (settled || !isNew);
                const isLater = waiting && !stamped && !mark;
                const face = (
                  <>
                    <span className="ds-passport-page__stamp" style={{ '--_turn': stampTurn(city, mark?.turn), '--_wet': mark?.ink } as CSSProperties}>
                      {isNew && printed && (
                        <svg className="ds-passport-page__ink" viewBox={`0 0 ${stampBox} ${stampBox}`} aria-hidden="true" focusable="false">
                          <path d={stampOutline} />
                        </svg>
                      )}
                      <Stamp city={city} state={printed ? 'stamped' : 'empty'} size={art} tilt={mark?.turn} ink={mark?.ink} animated={isNew && !over} />
                    </span>
                    <span className="ds-passport-page__label">
                      {/* Şehrin adını damganın okunuşu zaten söyler. */}
                      <span className="ds-passport-page__name" aria-hidden="true">
                        <Whole>{nameOf(city)}</Whole>
                      </span>
                      {stamped && note && (
                        <span className="ds-passport-page__note">
                          <Whole>{note}</Whole>
                        </span>
                      )}
                    </span>
                  </>
                );
                return (
                  <li key={city} className="ds-passport-page__spot" data-later={isLater || undefined} aria-hidden={isLater || undefined} style={{ '--_drop': drop, '--_shift': shift, gridArea: paired ? `${stampRow(seat) + 1} / ${stampColumn(seat) + 1}` : undefined } as CSSProperties}>
                    {stamped && onPressStamp ? <Press onPress={() => onPressStamp(city)}>{face}</Press> : <div className="ds-passport-page__print">{face}</div>}
                  </li>
                );
              })}
            </ul>
            {over}
          </div>
          {work && (
            <div className="ds-passport-page__work">
              <div className="ds-passport-page__job">{work}</div>
              {leap && (
                <div className="ds-passport-page__character" style={{ ...trimOf('breathe', 'jump'), '--_top': leap.top, '--_arms': trimIn('jump', 'breathe').end - leap.end } as CSSProperties}>
                  {/* Bekleyen ve sevinen karakter aynı boydadır. */}
                  <SceneContext value="jump">
                    <CharacterStage motion={cheers ?? 'breathe'} pose={pose} alt="" />
                  </SceneContext>
                </div>
              )}
            </div>
          )}
        </div>
      </Surface>
    </section>
  );
}

function Press({ onPress, children }: { onPress: () => void; children: ReactNode }) {
  const { props } = usePress({ onPress });
  return (
    <button {...props} type="button" className="ds-press ds-passport-page__print">
      {children}
    </button>
  );
}
