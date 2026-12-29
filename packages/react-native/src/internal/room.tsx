import { use, useLayoutEffect, useRef, useState, type ReactNode, type RefObject } from 'react';
import { StyleSheet, Text, useWindowDimensions, View, type HostInstance, type LayoutChangeEvent, type StyleProp, type TextStyle, type ViewStyle } from 'react-native';
import { RowContext } from './container.tsx';

/** Görünmeyen ölçü kutusu: içinde durduğu kutuyu kaplar, dokunuşu almaz. */
export const PROBE: ViewStyle = { ...StyleSheet.absoluteFill, pointerEvents: 'none' };

/** Ölçü kutusunun eni (`now`) ve kaçıncı bildirimi olduğu (`turn`): son çizimde bilinen ve son gelen (`latest`). İkincisi henüz çizilmemiş olabilir. */
interface Seen {
  now: number;
  turn: number;
  latest: RefObject<{ width: number; turn: number }>;
}

/**
 * Dizinin tek satırda kullanabileceği yer; ölçülene kadar 0. Yazının eni dile, fonta ve yazı boyuna bağlıdır,
 * sığıp sığmadığını sabit bir kırılım bilemez. Yeri `probe` ölçer: diziyi saran, payı ve kenarı olmayan `View`'un içine konur.
 * Pencerenin eni değişince yeniden doğar. Eni aynı kalan kutu yeni ölçü bildirmez, dizi eski kararında takılırdı.
 * Kabını doldurmayan dizi sıkışık görünüşe geçince kutusu da küçülür: orada pencere değişene kadar en geniş ölçü geçerlidir.
 */
export function useRoom() {
  const latest = useRef({ width: 0, turn: 0 });
  const { width: screen } = useWindowDimensions();
  const fills = use(RowContext) === false;
  const [seen, setSeen] = useState({ screen, width: 0, now: 0, turn: 0 });
  const measure = ({ nativeEvent }: LayoutChangeEvent) => {
    const now = nativeEvent.layout.width;
    const turn = latest.current.turn + 1;
    latest.current = { width: now, turn };
    setSeen((held) => {
      const width = fills || held.screen !== screen ? now : Math.max(now, held.width);
      return held.screen === screen && held.width === width && held.now === now ? held : { screen, width, now, turn };
    });
  };
  return {
    room: seen.screen === screen || fills ? seen.width : 0,
    /** Kutunun son bildirdiği en. `room` ondan geniş olabilir. `useNaturalWidths`'e verilir. */
    seen: { now: seen.now, turn: seen.turn, latest },
    probe: <View key={screen} onLayout={measure} style={PROBE} />,
  };
}

/**
 * Eni içindekinden gelen satırda `wordOrBelow` kuralı: taban baştan yazılırsa satır ona kadar daralırdı. Yazı doğal eninde başlar;
 * en uzun kelimesinden (`least`) dar kaldıysa `tight` olur, satır o zaman bölünür. Yeri `probe` ölçer, yazının kutusunun içine konur.
 * Pencere ya da yazı boyu değişince yeniden doğar: kutu eski ölçüsünü yeni boydan önce bildirmişse bir daha bildirmez, kelime bölünmüş kalırdı.
 */
export function useTight(least: number): { tight: boolean; probe: ReactNode } {
  const { width } = useWindowDimensions();
  const key = `${width}|${least}`;
  const [held, setHeld] = useState('');
  const tight = held === key;
  const measure = ({ nativeEvent: { layout } }: LayoutChangeEvent) => layout.width > 0 && layout.width < Math.floor(least) && setHeld(key);
  return { tight, probe: !tight && <View key={key} onLayout={measure} style={PROBE} /> };
}

/** Kalan yeri dolduran çizim kendi kutusunu ölçer. İlk kare de ölçülü çizilir; ölçü bilmeyen ortamda boş döner. */
export function useFilled(fills: boolean) {
  const ref = useRef<HostInstance>(null);
  const [room, setRoom] = useState<{ width?: number; height?: number }>({});
  const take = (width: number, height: number) => setRoom((last) => (last.width === width && last.height === height ? last : { width, height }));
  useLayoutEffect(() => {
    const target = ref.current;
    if (!fills || !target || !('getBoundingClientRect' in target)) return;
    const { width, height } = target.getBoundingClientRect();
    if (width > 0) take(width, height);
  }, [fills]);
  return { ...room, ref, onLayout: fills ? ({ nativeEvent: { layout } }: LayoutChangeEvent) => take(layout.width, layout.height) : undefined };
}

interface RulerText {
  /** Yazıyı, boyunu ve yazı ölçeğini içerir: biri değişince ad da değişir, yazı yeniden ölçülür. */
  name: string;
  text: string;
  style: StyleProp<TextStyle>;
}

/**
 * Yazıların tek satırdaki doğal enleri. Görünmeyen, eni sınırsız bir cetvelde ölçülür: kap o an dar da olsa
 * (sayfa açılırken, telefon dönerken) yazı kesilmez ve ölçü kabın ölçüsünü beklemez.
 */
export function useRuler(texts: readonly RulerText[]): { of: (name: string) => number | undefined; ruler: ReactNode } {
  const [held, setHeld] = useState<Readonly<Record<string, number>>>({});
  return {
    of: (name) => held[name],
    ruler: (
      <View style={styles.ruler} aria-hidden>
        <View style={styles.line}>
          {texts.map(({ name, text, style }) => (
            <Text
              key={name}
              style={[style, styles.word]}
              onLayout={({ nativeEvent }) => {
                const { width } = nativeEvent.layout;
                setHeld((all) => (all[name] === width ? all : { ...all, [name]: width }));
              }}
            >
              {text}
            </Text>
          ))}
        </View>
      </View>
    ),
  };
}

interface Held {
  width: number;
  /** Ölçüldüğünde dizinin eni; 0 ise dizi daha ölçülmemişti. */
  within: number;
  /** Ölçü geldiğinde dizi kaç kez bildirmişti. Dizinin yeni eni bu ölçüden birkaç kare sonra gelebilir: sıradaki bildirimde ikisinin dar olanı yazılır, sonra kapanır (`Infinity`). */
  turn: number;
  /** Ölçen kutunun sırası. */
  round: number;
}

/**
 * Dizideki parçaların doğal enleri, ada göre: ad yazıyı, boyu ve yazı ölçeğini içerir. Dizi bir an dar durmuşken alınan ölçü kesilmiş olabilir
 * (sayfa açılırken, telefon dönerken). Satırı dolduran ölçüye bu yüzden güvenilmez: dizi genişleyince parça yeniden doğar ve yeniden ölçülür.
 * `around`: satırda ölçülen kutunun çevresinde kalan pay.
 */
export function useNaturalWidths({ now, turn, latest }: Seen) {
  const [held, setHeld] = useState<Readonly<Record<string, Held>>>({});
  const open = Object.entries(held).filter(([, each]) => each.turn < turn);
  if (open.length > 0) setHeld({ ...held, ...Object.fromEntries(open.map(([name, each]) => [name, { ...each, within: Math.min(each.within || now, now), turn: Infinity }])) });
  /** Ölçülmediyse ya da ölçüsüne güvenilmiyorsa `undefined`. */
  const of = (name: string, around = 0): number | undefined => {
    const own = held[name];
    if (own === undefined) return undefined;
    const within = own.within || now;
    return within >= now || own.width + around < within - 1 ? own.width : undefined; // token-dışı: yuvarlama payı
  };
  return {
    of,
    /** Ölçülen kutuya verilir. `key` değişince kutu yeniden doğar: eni aynı kalsa bile ölçüsü gelir. */
    measure: (name: string, around = 0) => {
      const round = of(name, around) === undefined ? now : held[name]!.round;
      return {
        key: `${name}|${round}`,
        onLayout: ({ nativeEvent }: LayoutChangeEvent) => {
          const { width } = nativeEvent.layout;
          const { width: within, turn: heard } = latest.current;
          // Aynı kutunun sonraki ölçüsü sayılmaz: daralan parçada alt satıra inen yazının eni doğal eni değildir.
          setHeld((all) => (all[name]?.round === round ? all : { ...all, [name]: { width, round, within, turn: heard } }));
        },
      };
    },
  };
}

/** Eşit pay: ihtiyacı paydan büyük olan kendi enini alır, kalanı öbürleri bölüşür. */
export function shareOf(needs: readonly number[], room: number): number {
  const share = room / needs.length;
  const small = needs.filter((need) => need <= share);
  if (small.length === needs.length || small.length === 0) return share;
  return shareOf(small, needs.reduce((left, need) => (need > share ? left - need : left), room));
}

const styles = StyleSheet.create({
  // Boyu sıfırdır ve taşanı keser: cetvelin uzunluğu sayfayı yana kaydırmaz.
  ruler: { position: 'absolute', top: 0, left: 0, right: 0, height: 0, overflow: 'hidden', pointerEvents: 'none' },
  line: { flexDirection: 'row', width: 100_000 }, // token-dışı: hiçbir yazının sığmazlık etmeyeceği bir en
  word: { flexShrink: 0 },
});
