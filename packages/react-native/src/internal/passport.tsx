import { use, useState, type ReactNode } from 'react';
import { StyleSheet, Text as RNText, useWindowDimensions, View } from 'react-native';
import Animated from 'react-native-reanimated';
import Svg, { Path } from 'react-native-svg';
import { hasCharacter } from '@ds/brand';
import { stampBox, stampColumn, stampOutline, stampRoom, stampRow, stampRows, stampSpot, StampTexts, stampTurn, useCityName, useMessages, type CharacterMotion, type CharacterPose, type PassportPageProps, type PassportStamp, type StampPlace, type StampSheet } from '@ds/core';
import { characterMotions, trimIn } from '@ds/motion';
import type { TypeStyle } from '@ds/tokens/native';
import { CharacterStage } from '../CharacterStage/CharacterStage.tsx';
import { Stamp } from '../Stamp/Stamp.tsx';
import { Surface } from '../Surface/Surface.tsx';
import { useTokens } from '../AppProvider/context.ts';
import { RowContext, useAtLeast, useShort, useUpTo } from './container.tsx';
import { LeavingContext } from './leaving.tsx';
import { animate, fade, type Keyframes } from './motion.ts';
import type { NativeProps } from './native-props.ts';
import { usePlaying } from './playing.ts';
import { PressBox } from './press.tsx';
import { SceneContext } from './scene.ts';
import { fromTokens } from './styles.ts';
import { SurfaceContext } from './surface.ts';
import { useTextScale } from './text-scale.ts';
import { useWholeWords } from './whole-words.ts';

/** Elle basılan sayfanın ölçüleri, piksel. */
export interface PassportSheet extends StampSheet {
  /** Yerin sol üst köşesi: damganın ineceği nokta. */
  corner: (place: StampPlace) => { x: number; y: number };
}

interface FrameProps extends Pick<PassportPageProps, 'newStamp' | 'onPressStamp'> {
  /** Sayfanın başlığı ve yanındaki söz. */
  head: ReactNode;
  stamps: readonly (PassportStamp & Partial<StampPlace>)[];
  /** Çocuğun bastığı sayfa: her damga kendi yerinde, ikişer. Verilmezse damgalar sıraya dizilir. */
  paired?: boolean | undefined;
  /** Çocuk daha basmadı: basacağı yerin dışındaki boş yerler silik durur, adları yazılmaz. Sayfa boş görünmez, iş yine tektir. */
  waiting?: boolean | undefined;
  size: 'md' | 'lg';
  /** Kâğıt yatıştı mı? Yeni damga ondan sonra iner. */
  settled: boolean;
  /** Damgaların üstünde duran katman: çocuğun elindeki damga. */
  over?: ((sheet: PassportSheet) => ReactNode) | undefined;
  /** Sayfanın altındaki tek iş. Karakter yanında durur. */
  work?: ReactNode;
  /** Karakterin bir kez yapacağı sevinç. Verilmezse bekler. */
  cheers?: CharacterMotion | undefined;
  /** Sevinçten sonra kaldığı duruş: şehrin eşyasını tutar. */
  pose?: CharacterPose | undefined;
}

export interface PassportProps extends FrameProps, NativeProps {
  /** Bölümün okunan adı. */
  label: string;
  testID?: string | undefined;
}

const sink = fromTokens<Keyframes>((t) => ({ '0%': { transform: [{ translateY: t.offset.press }] }, '100%': { transform: [{ translateY: 0 }] } }));

/** Pasaportun sayfası. PassportPage ve StampPress aynı kâğıdı kullanır: damga basılınca hiçbir şey yerinden oynamaz. */
export function Passport({ label, testID, style, ref, ...frame }: PassportProps) {
  const { stamps, newStamp, settled, over } = frame;
  const t = useTokens();
  const token = t.passportPage;
  const upTo = useUpTo(token.maxWidth);
  // Kâğıt ekranın içindeki sayfa kart değildir, iç boşluğu yoktur.
  const padding = use(SurfaceContext) === 'record' ? 0 : t.surface.padding.lg;
  // Damga basınca sayfa da onunla iner ve döner. Damga inene kadar sayfa yerindedir.
  const { stampRing } = t.motion;
  const lands = !over && settled && newStamp !== undefined && stamps.some(({ city, stamped }) => stamped && city === newStamp);
  const { playing } = usePlaying(lands ? newStamp : null, stampRing.delay + stampRing.duration);
  return (
    <Animated.View ref={ref as never} testID={testID} role="region" aria-label={label} style={[upTo, playing && animate([sink(t), stampRing]), style]}>
      <RowContext value={false}>
        <Surface tone="record" padding="lg" rounded>
          <Frame {...frame} landing={playing} room={2 * padding} />
        </Surface>
      </RowContext>
    </Animated.View>
  );
}

/** Ayrı parçadır, çünkü damganın boyunu en yakın kap, yani sayfanın kendisi belirler. */
function Frame({ head, stamps, paired = false, waiting = false, newStamp, onPressStamp, size, settled, over, work, cheers, pose, landing, room }: FrameProps & { landing: boolean; room: number }) {
  const messages = useMessages(StampTexts);
  const nameOf = useCityName();
  const t = useTokens();
  const token = t.passportPage;
  const window = useWindowDimensions();
  const [measured, setMeasured] = useState(0);
  /** Damgaların altındaki yazıların boyu. Elle basılan sayfada sıralar en uzununa göre eşittir. */
  const [labels, setLabels] = useState<Readonly<Record<string, number>>>({});
  // Sayfa genişledikçe damga da büyür: geniş ekranın yarısı boş kalmaz.
  const [isSmall, isWide, isWidest, isShort] = [useAtLeast('sm'), useAtLeast('md'), useAtLeast('lg'), useShort()];
  // Dört damgaya kadar sayfa tablette de dolar: damgalar ikişer durur ve büyür.
  const pairs = size === 'lg' && stamps.length <= 4 && isWide && !isWidest;
  const step = isWidest || pairs ? 'xl' : isWide ? 'lg' : size;
  // Yatay ekranda iş damgaların yanına geçer. Yatay telefonda yazı da küçülür, iki sıra ilk ekrana sığar.
  const beside = !!work && isSmall && window.width > window.height;
  const small = beside && isShort;
  const text = small ? 'md' : step;
  const gap = token.gap[pairs ? 'lg' : step];
  const width = measured || Math.min(window.width, token.maxWidth) - room;

  const { fill, tallest } = token.paired;
  const most = Math.min(t.stamp.size.xl, tallest[small ? 'short' : beside ? 'wide' : 'narrow'] * window.height);
  const across = paired && beside ? Math.min(token.work.beside * width, (2 * most) / fill + gap) : width;
  // Telefonda iki damga yan yana, geniş sayfada sığdığı kadar.
  const least = pairs ? (width - gap) / 2 : Math.min(token.column[step], (width - gap) / 2);
  const columns = paired ? 2 : Math.max(1, Math.floor((width + gap) / (least + gap)));
  // Pencere daha ölçülmediyse eni sıfırdır.
  const cell = Math.max(0, Math.floor((across - (columns - 1) * gap) / columns));
  // Kendi yerini tam doldurmaz: kayacak pay kalır.
  const side = paired ? Math.min(most, cell * fill) : Math.min(t.stamp.size[step], cell * token.fill);
  // İkişer duran sayfada basamak yarıya iner: satırların arası açılıp altındakini ekranın dışına itmez.
  const fall = paired ? stampRoom * side : token.drop[isWide && !pairs ? 'wide' : 'narrow'] * t.stamp.size[step];

  // Ölçülene kadar ad ve gün birer satırdır. Hiçbir damganın günü yoksa yeri de yoktur.
  const [name, note] = [token.name[text], token.note[text]];
  const noteLine = note.lineHeight * useTextScale(note.fontSize);
  const lines = name.lineHeight * useTextScale(name.fontSize) + (stamps.some(({ note: day }) => day) ? noteLine : 0);
  const rows = stampRows(stamps.length);
  const row = side + fall + token.textGap[text] + Math.max(lines, ...stamps.map(({ city }) => labels[city] ?? 0)) + t.space.xs;
  const height = rows * row - t.space.xs;
  const spot = (seat: number) => ({ x: stampColumn(seat) * (cell + gap), y: stampRow(seat) * row });
  const corner = ({ seat, shift, drop }: StampPlace) => ({ x: spot(seat).x + shift * (cell - side), y: spot(seat).y + drop * fall });

  return (
    <View
      onLayout={({ nativeEvent }) => setMeasured(nativeEvent.layout.width)}
      // İş sayfanın öbür kenarına yaslanır: artan yer aralarında kalır, sağ yan boş durmaz.
      style={beside && { paddingLeft: Math.max(across + (small ? t.space.md : t.space.lg), width - token.work.width), minHeight: height }}
    >
      {head}
      <View style={beside ? [styles.first, { width: across }] : { marginTop: paired ? t.space.xs : token.rowGap }}>
        <View role="list" style={paired ? { height } : [styles.stamps, { columnGap: gap, rowGap: token.rowGap }]}>
          {stamps.map(({ city, stamped, note: day, mark, seat = 0, ...own }, index) => {
            const { drop, shift } = { ...stampSpot(index), ...own };
            const isNew = stamped && city === newStamp;
            const printed = stamped && (settled || !isNew);
            const isLater = waiting && !stamped && !mark;
            const face = (
              <View style={[styles.print, { gap: token.textGap[text] }]}>
                <View style={styles.stamp}>
                  {/* Son damganın mürekkebi daha kurumamıştır: çevresinde bir halka kalır. Damga inince belirir. Çocuk ne kadar bastıysa o kadar kalındır. */}
                  {isNew && printed && (
                    <Animated.View aria-hidden style={[StyleSheet.absoluteFill, { transform: [{ rotate: `${stampTurn(city, mark?.turn) * t.tilt.stamp}deg` }] }, landing && animate([fade, t.motion.stampRing])]}>
                      <Svg width="100%" height="100%" viewBox={`0 0 ${stampBox} ${stampBox}`} style={styles.over}>
                        <Path d={stampOutline} fill="none" stroke={token.new} strokeWidth={token.newRingThin + (token.newRing - token.newRingThin) * (mark?.ink ?? 1)} />
                      </Svg>
                    </Animated.View>
                  )}
                  <Stamp city={city} state={printed ? 'stamped' : 'empty'} size={step} tilt={mark?.turn} ink={mark?.ink} animated={isNew && !over} style={paired && { width: side }} />
                </View>
                {/* Büyük yazıda ad ve tarih damgadan biraz geniş olabilir: “Istanbul” bölünmez, “24 May” iki satıra düşmez. Taşan pay sayfanın kenar boşluğunda kalır. `maxWidth` yetmez: Yoga yazıyı kabın eninde ölçer, sınır onu genişletmez. */}
                <View
                  style={[{ width: Math.min(1.3 * side, side + 2 * t.space.sm) }, isLater && styles.unseen]}
                  onLayout={paired ? (({ nativeEvent: { layout } }) => setLabels((known) => (known[city] === layout.height ? known : { ...known, [city]: layout.height }))) : undefined}
                >
                  <Name type={name}>{nameOf(city)}</Name>
                  {stamped && day && <RNText style={[note, styles.text, { color: t.text.soft }]}>{day}</RNText>}
                </View>
              </View>
            );
            return (
              <View
                key={city}
                role="listitem"
                aria-hidden={isLater}
                // Elle basılmış gibi: her damga kendi yerinde biraz aşağıda, biraz yanda durur. Çocuk basmadan önce öbür boş yerler geride kalır.
                style={[{ width: cell, paddingTop: drop * fall, paddingLeft: (cell - side) * shift }, paired && [styles.spot, { left: spot(seat).x, top: spot(seat).y }], isLater && { opacity: t.opacity.waiting }]}
              >
                {stamped && onPressStamp ? (
                  <PressBox onPress={() => onPressStamp(city)} aria-label={day ? `${nameOf(city)}, ${day}` : messages.stamped(nameOf(city))} pressedFill={token.pressed} radius={token.radius} style={{ width: side }}>
                    {face}
                  </PressBox>
                ) : (
                  <View style={{ width: side }}>{face}</View>
                )}
              </View>
            );
          })}
        </View>
        {over?.({ width: across, height, side, corner })}
      </View>
      {work && (
        <Work beside={beside} cheers={cheers} pose={pose} tall={token.character.tallest[beside ? 'wide' : isWide ? 'medium' : 'narrow'] * window.height} style={beside && !small && { marginTop: t.space.sm }}>
          {work}
        </Work>
      )}
    </View>
  );
}

/**
 * Sayfanın tek işi: altta buton, yanında karakter; ikisi aynı çizgiye basar. İş sayfanın yanındaysa ya da büyük yazıda butona
 * yer kalmazsa karakter butonun üstüne basar.
 */
function Work({ beside, cheers, pose, tall, style, children }: Pick<FrameProps, 'cheers' | 'pose'> & { beside: boolean; tall: number; style: false | { marginTop: number }; children: ReactNode }) {
  const t = useTokens();
  const { width, textWidth } = t.passportPage.work;
  const room = textWidth * useTextScale(t.button.type.default.fontSize);
  // Karakterin yeri ayağından sıçrayışının tepesine kadardır: sevinirken üstündeki yazıya değmez, iş her markada aynı satırda kalır.
  // Yanda yalnızca açılan kollara yer vardır, gerisi kırpılır.
  const trim = hasCharacter && trimIn('jump', 'breathe');
  const leap = characterMotions.jump?.trim;
  const box = trim ? Math.min(width, tall / (1 - leap.top - trim.bottom)) : 0;
  const arms = trim ? box * (trim.end - leap.end) : 0;
  const leaving = use(LeavingContext);
  return (
    <View style={[beside ? [styles.above, { maxWidth: width }] : styles.along, style]}>
      {/* İlk sıradaki ana iştir. Karakterle yan yanayken en altta, onu üstünde taşırken en üstte durur. */}
      <View style={[beside ? styles.job : [styles.lowest, { flexBasis: room }, !trim && { marginTop: t.space.sm }], { gap: t.space.sm }]}>{children}</View>
      {trim && (
        <View
          style={[
            styles.character,
            { width: box * (1 - trim.start - trim.end) + 2 * arms, height: box, marginTop: -box * leap.top, marginBottom: -box * trim.bottom, marginLeft: (beside ? 0 : t.space.xs) - arms, marginRight: -arms },
          ]}
        >
          {/* Ekran değişirken ikinci karakter görünmez: sayfayla gelen kayma süresi dolunca belirir, sayfayla giden hemen çekilir. */}
          {!leaving && (
            <Animated.View style={[{ width: box, marginLeft: arms - box * trim.start }, animate([fade, t.motion.fade, { delay: t.motion.screen.duration }])]}>
              {/* Bekleyen ve sevinen karakter aynı boydadır. */}
              <SceneContext value="jump">
                <CharacterStage motion={cheers ?? 'breathe'} pose={pose} alt="" style={{ width: box }} />
              </SceneContext>
            </Animated.View>
          )}
        </View>
      )}
    </View>
  );
}

/** Şehrin adını damganın okunuşu zaten söyler. Sondaki boşluk adı günden ayırır: ikisi tek yazı sayılınca bitişmez. */
function Name({ type: given, children }: { type: TypeStyle; children: string }) {
  const t = useTokens();
  const { type, lines } = useWholeWords(children, given);
  return (
    <RNText aria-hidden {...lines} style={[type, styles.text, { color: t.text.default }]}>
      {`${children} `}
    </RNText>
  );
}

const styles = StyleSheet.create({
  first: { position: 'absolute', left: 0, top: 0 },
  stamps: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'flex-start' },
  spot: { position: 'absolute' },
  unseen: { opacity: 0 },
  print: { alignItems: 'center' },
  stamp: { width: '100%', alignItems: 'center' },
  over: { overflow: 'visible' },
  text: { textAlign: 'center' },
  // `wrap-reverse` sıranın yönünü de çevirir: baştaki kenar alttadır.
  along: { flexDirection: 'row', flexWrap: 'wrap-reverse', alignItems: 'flex-start', justifyContent: 'center' },
  above: { flexDirection: 'column-reverse', alignItems: 'center', width: '100%' },
  job: { width: '100%' },
  lowest: { flexDirection: 'column-reverse', flexGrow: 1, flexShrink: 1, maxWidth: '100%' },
  character: { flexShrink: 0, overflow: 'hidden', pointerEvents: 'none' },
});
