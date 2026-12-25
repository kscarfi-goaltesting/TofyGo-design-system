import type { ReactElement } from 'react';
import { poseSources } from '@ds/art/native';
import { emblemShape, emblemWindow } from '@ds/brand';
import { FlashcardsIcon } from '@ds/icons';
import { characterStillSources } from '@ds/motion/native/stills';
import { fireEvent, userEvent, waitFor } from '@testing-library/react-native';
import { Text, View } from 'react-native';
import { render } from '../../test/render.tsx';
import * as T from '../index.ts';
import { EmblemWindow } from './emblem-window.tsx';
import { EmblemPrint } from './emblem.tsx';

// Maskotu ve amblemi olmayan marka: hareket listesi boştur, ona bakan bileşen düşer. Amblemin yerini tutan işaret dört yoldur,
// gövdesi yoktur. Yol, içindeki elipsin tam kutusudur: beklenen yer elle hesaplanır.
jest.mock('@ds/brand', () => {
  const segments = [30, 90, 150, 210].map((cx) => ({ cx, cy: 100, rx: 20, ry: 40, rotate: 15, d: `M${cx - 20} 60h40v80h-40z` }));
  return { ...jest.requireActual<typeof import('@ds/brand')>('@ds/brand'), character: null, hasCharacter: false, emblemShape: { own: false, viewBox: '0 0 240 200', segments } };
});
jest.mock('@ds/motion', () => ({ ...jest.requireActual<typeof import('@ds/motion')>('@ds/motion'), characterMotions: {} }));

type Root = NonNullable<Awaited<ReturnType<typeof render>>['root']>;

const noop = () => {};
const stops = [
  { id: 'istanbul', name: 'Istanbul', city: 'istanbul' },
  { id: 'london', name: 'London', city: 'london' },
] as const;

/** Maskotun durduğu ya da köşesine amblem basılan her bileşen. */
const places: Readonly<Record<string, ReactElement>> = {
  Celebration: <T.Celebration kind="task" title="Task done!" stars={3} ink={2} onAction={noop} />,
  'Celebration, şehir': <T.Celebration kind="city" city="london" title="We were here!" onAction={noop} />,
  DayDone: <T.DayDone onClose={noop} />,
  EmptyState: <T.EmptyState title="No friends yet" character="peek-in" />,
  FeedbackBar: <T.FeedbackBar kind="correct" onAction={noop} />,
  FlashCard: <T.FlashCard text="umbrella" word="umbrella" back="It keeps you dry." />,
  GameCard: <T.GameCard title="Flashcards" icon={FlashcardsIcon} done onPress={noop} />,
  HintButton: <T.HintButton hint="Look at the sky in the picture." open />,
  JourneyMap: <T.JourneyMap label="Your journey" stops={stops} current="london" />,
  LoadingState: <T.LoadingState phase="long" />,
  OfflineState: <T.OfflineState size="full" onRetry={noop} />,
  Surface: (
    <T.Surface emblem="top-right">
      <Text>We were here!</Text>
    </T.Surface>
  ),
};
/** Yalın işaret buralarda iş görür, süs değildir: kutlamanın izi, yoldaki yer, dolan parçalar. */
const marked = ['Celebration', 'Celebration, şehir', 'JourneyMap', 'LoadingState'];

/** Dev iz ve pencere ancak ölçü gelince çizilir: ölçüsünü bekleyen her kaba yer verilir. */
async function layOut(root: Root, width = 340) {
  for (const node of root.queryAll(({ props }) => typeof props.onLayout === 'function')) await fireEvent(node, 'layout', { nativeEvent: { layout: { x: 0, y: 0, width, height: 640 } } });
}
const pictures = new Set<unknown>([...Object.values(characterStillSources), ...Object.values(poseSources)]);
const marksIn = (root: Root) => root.queryAll(({ props }) => [props.minX, props.minY, props.vbWidth, props.vbHeight].join(' ') === emblemShape.viewBox).length;

describe('Maskotu olmayan marka', () => {
  it.each(Object.keys(places))('%s maskotu çizmez, köşeye amblem basmaz, sözü kalır', async (name) => {
    const root = (await render(places[name]!)).root!;
    await layOut(root);
    expect(root.queryAll(({ props }) => props.testID === 'lottie' || pictures.has(props.source))).toHaveLength(0);
    expect(marksIn(root) > 0).toBe(marked.includes(name));
    expect(root.queryAll(({ children }) => children.some((child) => typeof child === 'string' && child.trim() !== '')).length).toBeGreaterThan(0);
  });

  it('EmptyState maskotun yerine simgeyi gösterir', async () => {
    const { root } = await render(places['EmptyState']!);
    expect(root!.queryAll(({ type }) => type === 'RNSVGSvgView')).toHaveLength(1);
  });

  it('CharacterStage hiçbir şey çizmez ama bitişi bekleyen uygulamayı bekletmez', async () => {
    const onEnd = jest.fn();
    const { getByTestId } = await render(
      <View testID="box">
        <T.CharacterStage motion="hello" onEnd={onEnd} />
      </View>,
    );
    expect(getByTestId('box').children).toHaveLength(0);
    await waitFor(() => expect(onEnd.mock.calls).toEqual([['hello']]));
  });

  it('dar yerde şehre yürüyen olmaz: pencere hemen açılır, sayfa kayar', async () => {
    const enter = jest.fn();
    const city = (screen: string) => (
      <View>
        <T.CityWindow city="london" label="Open London" onEnter={enter} />
        <T.ScreenTransition screenKey={screen} kind="city">
          <Text>{screen}</Text>
        </T.ScreenTransition>
      </View>
    );
    const { root, getByRole, getByText, update } = await render(city('one'));
    await layOut(root!);
    await fireEvent.press(getByRole('button', { name: 'Open London' }));
    expect(enter).toHaveBeenCalledTimes(1);
    await update(city('two'));
    // Karakter yürüseydi yeni ekran altında saydam beklerdi.
    expect(getByText('two')).toBeVisible();
  });

  // Bilinen hata: cümle karakterin hareketi bitince değişir, karakter yoksa hiç değişmez. HiddenObject düzelince `failing` kalkar.
  it.failing('HiddenObject bulunanı söyler, sonra sıradaki nesneyi sorar', async () => {
    const user = userEvent.setup();
    const objects = [
      { id: 'cup', text: 'cup', x: 0.1, y: 0.1, width: 0.2, height: 0.2 },
      { id: 'boat', text: 'boat', x: 0.6, y: 0.6, width: 0.2, height: 0.2 },
    ];
    const { getByRole, getByText, queryByText } = await render(<T.HiddenObject label="Find the objects" scene="istanbul" alt="A ferry." objects={objects} />);
    await user.press(getByRole('button', { name: 'cup' }));
    await user.press(getByRole('button', { name: 'Look here for the cup.' }));
    // İlk cümle gelmediyse sebep başkadır: test burada biter ve `failing` yüzünden düşer.
    if (!queryByText('You found the cup.')) return;
    const from = performance.now();
    await waitFor(() => expect(getByText('Find the boat.')).toBeOnTheScreen(), { timeout: 2500 });
    // Çocuk cümleyi okuyabilmeli.
    expect(performance.now() - from).toBeGreaterThan(1000);
  });
});

describe('Yolu olan, gövdesiz amblem', () => {
  const round = (sizes: number[]) => sizes.map((size) => Math.round(size * 10) / 10);
  /** Yolların kutusu amblemin biriminde: ortası, yarı eni, yarı boyu. */
  const boxesOf = (root: Root, inside: 'RNSVGGroup' | 'RNSVGClipPath') =>
    root
      .queryAll(({ type, parent }) => type === 'RNSVGPath' && parent?.type === inside)
      .map(({ props }) => {
        const { cx, cy, rx, ry } = emblemShape.segments.find(({ d }) => d === props.d)!;
        const [width, , , height, x, y] = (props.matrix ?? [1, 0, 0, 1, 0, 0]) as [number, number, number, number, number, number];
        return round([cx * width + x, cy * height + y, rx * width, ry * height]);
      });
  const grownBy = (more: (radius: number) => number) => emblemShape.segments.map(({ cx, cy, rx, ry }) => round([cx, cy, more(rx), (ry * more(rx)) / rx]));

  it('parça yerinde çizilir: dönmez, elipse çevrilmez', async () => {
    const { root } = await render(<EmblemPrint size={240} color="#000" />);
    expect(boxesOf(root!, 'RNSVGGroup')).toEqual(grownBy((radius) => radius));
    expect(root!.queryAll(({ type }) => type === 'RNSVGEllipse')).toHaveLength(0);
  });

  it('şehir penceresinde parça ve çerçevesi kendi ortasından büyür', async () => {
    const { root } = await render(<EmblemWindow city="london" width={480} base="#000" />);
    const { segmentScale, frame } = emblemWindow;
    expect(boxesOf(root!, 'RNSVGClipPath')).toEqual(grownBy((radius) => radius * segmentScale));
    expect(boxesOf(root!, 'RNSVGGroup')).toEqual(grownBy((radius) => radius * segmentScale + frame));
  });

  it('şehrin adı pencerenin altında durur', async () => {
    const { root, getByRole } = await render(<T.CityWindow city="london" label="Open London" onEnter={noop} />);
    await layOut(root!, 600);
    expect(boxesOf(root!, 'RNSVGClipPath')).toHaveLength(4);
    const below = getByRole('button', { name: 'Open London' }).children.at(-1) as Root;
    expect([below.type, below.children]).toEqual(['Text', ['London']]);
  });
});
