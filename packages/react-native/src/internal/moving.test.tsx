import type { ReactElement, ReactNode } from 'react';
import { View } from 'react-native';
import { FadingTransition, LinearTransition } from 'react-native-reanimated';
import { act, fireEvent } from '@testing-library/react-native';
import type { TestInstance } from 'test-renderer';
import { getTokens, type Motion } from '@ds/tokens/native';
import { render } from '../../test/render.tsx';
import { styleOf } from '../../test/style-of.ts';
import { Opening } from './moving.tsx';
import { ActionBar, Alert, AnswerGroup, Badge, Button, Checkbox, EmptyState, FileUpload, Indicator, Pagination, QuestionHeader, ReportCard, SearchField, Skeleton, SplitView, Table, TagInput, Text, TextField, type AppProviderProps } from '../index.ts';

/**
 * Sonradan gelen her parçanın ortak sözü (`internal/moving.tsx`). Ekranla birlikte gelen durur, değişen yolunu token'ın süresinde alır,
 * giden geldiği yoldan döner. Azaltılmış harekette hiçbir şey yol almaz.
 * Testte arayüz iş parçacığı yoktur: hareketin yolu, süresi ve son karesi yazıldığı yerden okunur.
 */
const t = getTokens();
const { motion } = t;

interface Case {
  name: string;
  before: ReactElement;
  after: ReactElement;
  /** Geldiği yer. Verilmezse yerinde belirir. */
  from?: object;
  by?: Motion;
  /** Giderken aynı yoldan döner. */
  leaves?: true;
  /** Ekranla birlikte gelince de oynar: kendisi zaten değişen parçadır. */
  always?: true;
  audience?: AppProviderProps['audience'];
}

const people = [{ id: 'a', name: 'Ada', minutes: 40 }, { id: 'b', name: 'Bora', minutes: 12 }];
const table = (rows: typeof people, loading = false) => (
  <Table caption="Class 4B" rows={rows} loading={loading} rowId={(row) => row.id} rowLabel={(row) => row.name} columns={[{ id: 'name', header: 'Name', cell: (row) => row.name, primary: true }, { id: 'minutes', header: 'Minutes', cell: (row) => row.minutes }]} />
);
const files = [{ id: 'a', name: 'class-4a.csv', bytes: 1200, state: 'done' }, { id: 'b', name: 'words.xlsx', bytes: 5200, state: 'done' }] as const;
const upload = (count: number) => <FileUpload label="Class list" multiple files={files.slice(0, count)} onPick={() => {}} onRemove={() => {}} />;
const field = (status?: 'danger' | 'not-yet', message?: string) => <TextField label="Word" defaultValue="suitcase" status={status} message={message} />;
const tags = (value: string[]) => <TagInput label="Words" value={value} onChange={() => {}} />;
const search = (value: string) => <SearchField label="Search" value={value} onChange={() => {}} />;
const report = (loading: boolean) => (
  <ReportCard title="Deniz’s week" summary="Deniz can now follow a short talk." nextStep="Speaking, 10 minutes." loading={loading}>
    <Text>Forty minutes</Text>
  </ReportCard>
);
const asked = (question: string, options: string[]) => (
  <View>
    <QuestionHeader onListen={() => {}}>{question}</QuestionHeader>
    <AnswerGroup label={question} answer={options[0]!} options={options.map((value) => ({ value, label: value }))} />
  </View>
);
const page = (first: ReactNode) => <View>{first}</View>;
const split = (showDetail: boolean) => <SplitView testID="split" listLabel="Class 4B" detailLabel="Deniz" showDetail={showDetail} onBack={() => {}} list={<Text>Deniz</Text>} detail={<Text>Forty minutes this week.</Text>} />;
const small = { scale: t.scale.mark };

const cases: Case[] = [
  { name: 'TextField iletisi', before: field(), after: field('danger', 'Write a full word.'), from: { translateY: -t.field.gap }, by: motion.place, leaves: true },
  { name: 'TextField iletisinin ikonu', before: field(), after: field('danger', 'Write a full word.'), from: small, by: motion.place },
  { name: 'TextField iletisi yerinde değişince', before: field('danger', 'Write a full word.'), after: field('danger', 'Write one more letter.'), from: { translateY: -t.field.gap }, by: motion.place },
  { name: 'Çocukta henüz değil', before: field(), after: field('not-yet', 'Not yet. Listen once more.'), from: { translateY: -t.field.gap }, by: motion.place, leaves: true, audience: 'child' },
  { name: 'Checkbox iletisi', before: <Checkbox label="I agree" />, after: <Checkbox label="I agree" status="danger" message="Tick the box." />, from: { translateY: -t.field.gap }, by: motion.place, leaves: true },
  { name: 'SearchField temizleme butonu', before: search(''), after: search('ada'), from: small, by: motion.place, leaves: true },
  { name: 'TagInput etiketi', before: tags(['cat']), after: tags(['cat', 'bee']), from: small, by: motion.place, leaves: true },
  { name: 'FileUpload satırı', before: upload(1), after: upload(2), from: { translateY: t.offset.enter }, by: motion.place, leaves: true },
  { name: 'Table satırı', before: table(people.slice(0, 1)), after: table(people), leaves: true },
  { name: 'Table: beklenen satırlar', before: table([], true), after: table(people), leaves: true },
  { name: 'Alert', before: page(false), after: page(<Alert live tone="correct" title="Saved" />), from: { translateY: -t.offset.enter }, by: motion.open, always: true },
  { name: 'EmptyState', before: page(false), after: page(<EmptyState title="No words yet" />), from: { translateY: t.offset.enter }, by: motion.open, always: true },
  { name: 'ReportCard özeti', before: report(true), after: report(false) },
  { name: 'ActionBar', before: <ActionBar>{false}</ActionBar>, after: <ActionBar><Button>Give task</Button></ActionBar>, from: { translateY: t.size.control.lg + 2 * t.actionBar.padding }, by: motion.open, leaves: true },
  { name: 'Badge yazısı', before: <Badge>3 new</Badge>, after: <Badge>4 new</Badge>, from: small, by: motion.check },
  { name: 'Indicator sayısı', before: <Indicator label="New" count={3} />, after: <Indicator label="New" count={4} />, from: small, by: motion.check },
  { name: 'QuestionHeader sorusu', before: asked('Which one is a cat?', ['cat', 'dog']), after: asked('Which one can fly?', ['bird', 'fish']), from: { translateY: t.offset.enter }, by: motion.open, always: true, audience: 'child' },
];

interface Move {
  from: { opacity?: number; transform?: object[] };
  to: { opacity?: number; transform?: object[] };
  duration: number;
}

/** Çizimdeki bütün hareketler. Süresi 0 olan hiç yazılmaz. */
const movesIn = (container: TestInstance): Move[] =>
  container
    .queryAll((node) => Array.isArray(styleOf(node).animationName))
    .flatMap((node) => {
      const { animationName, animationDuration } = styleOf(node) as unknown as { animationName: Omit<Move, 'duration'>[]; animationDuration: number[] };
      return animationName.map(({ from, to }, index) => ({ from, to, duration: animationDuration[index]! }));
    });
const having = (container: TestInstance, prop: 'exiting' | 'layout') => container.queryAll((node) => Boolean(node.props[prop]));

describe('sonradan gelen parça', () => {
  it.each(cases)('$name: ekranla gelen durur, değişen yolunu alır, son kare kendi hâlidir', async ({ before, after, from, by = motion.fade, leaves, always, audience = 'adult' }) => {
    if (!always) expect(movesIn((await render(after, { audience })).container)).toEqual([]);
    const { container, update } = await render(before, { audience });
    if (!always) expect(movesIn(container)).toEqual([]);
    await update(after);
    const moves = movesIn(container);
    expect(moves).toContainEqual(from ? { from: { transform: [from] }, to: { transform: [Object.fromEntries(Object.keys(from).map((key) => [key, key === 'scale' ? 1 : 0]))] }, duration: by.duration } : { from: { opacity: 0 }, to: { opacity: 1 }, duration: by.duration });
    for (const { to } of moves) if (to.opacity !== undefined) expect(to.opacity).toBe(1);
    if (!leaves) return;
    // Giderken bulunduğu yoldan döner, hızlı biter.
    const ways = having(container, 'exiting').map((node) => node.props.exiting as { definitions: Record<string, object>; durationV: number });
    expect(ways.map(({ definitions, durationV }) => [definitions['100'], durationV])).toContainEqual([expect.objectContaining({ opacity: 0, ...(from && { transform: [from] }) }), motion.close.duration]);
    // Yarıda vazgeçilince önceki hâl kalır: saydam ya da kaymış parça yoktur.
    await update(before);
    for (const node of container.queryAll((each) => styleOf(each).opacity === 0)) expect(node.props['aria-hidden'] ?? node.props.pointerEvents ?? styleOf(node).pointerEvents).toBeTruthy();
  });

  it.each(cases)('$name: azaltılmış harekette yalnızca belirir', async ({ before, after, audience = 'adult' }) => {
    const { container, update } = await render(before, { audience, motion: 'reduce' });
    await update(after);
    for (const { from, duration } of movesIn(container)) {
      expect(from).toEqual({ opacity: 0 });
      expect(duration).toBe(motion.reduced.duration);
    }
    expect([...having(container, 'exiting'), ...having(container, 'layout')]).toEqual([]);
  });

  it('kalan öğe yeni yerine kayar', async () => {
    for (const list of [tags(['cat', 'dog']), upload(2), table(people)]) {
      const { container } = await render(list, { audience: 'adult' });
      expect(having(container, 'layout').map((node) => (node.props.layout as { durationV: number }).durationV)).toEqual([motion.slide.duration, motion.slide.duration]);
    }
  });

  it('tek satırdaki etiket kayar; satır satır dizilen yol almaz, öbürlerinin üstünden geçmez', async () => {
    const { container } = await render(tags(['cat', 'dog']), { audience: 'adult' });
    const paths = () => having(container, 'layout').map((node) => node.props.layout as object);
    for (const path of paths()) expect(path).toBeInstanceOf(LinearTransition);
    await fireEvent(having(container, 'layout')[0]!, 'layout', { nativeEvent: { layout: { width: 300, height: 120 } } });
    expect(paths()).toHaveLength(2);
    for (const path of paths()) expect(path).toBeInstanceOf(FadingTransition);
  });

  it('sıralanan tabloda satırlar birbirinin üstünden geçmez: hepsi yeni yerinde belirir', async () => {
    const { container, update } = await render(table(people), { audience: 'adult' });
    await update(table([...people].reverse()));
    const appears = { from: { opacity: 0 }, to: { opacity: 1 }, duration: motion.fade.duration };
    expect(movesIn(container)).toEqual([appears, appears]);
  });

  it('gidip geri gelen etiket yeniden oturur', async () => {
    const { container, update } = await render(tags(['cat', 'dog']), { audience: 'adult' });
    await update(tags(['cat']));
    expect(movesIn(container)).toEqual([]);
    await update(tags(['cat', 'dog']));
    expect(movesIn(container)).toHaveLength(2);
  });
});

describe('yeri kayarak açılan kap', () => {
  const words = (message?: string) => (
    <Opening of={message} gap={4}>
      {message && <Text>{message}</Text>}
    </Opening>
  );
  const boxIn = (container: TestInstance) => styleOf(container.queryAll((node) => styleOf(node).transitionProperty === 'height')[0]!);
  const measure = async (container: TestInstance, height: number) => {
    const inside = container.queryAll((node) => styleOf(node).transitionProperty === 'height')[0]!.children[0] as TestInstance;
    await fireEvent(inside, 'layout', { nativeEvent: { layout: { x: 0, y: 0, width: 300, height } } });
  };
  afterEach(() => jest.useRealTimers());

  it('ekranla gelenin boyu serbesttir; sonradan gelenin yeri kayarak açılır ve süre bitince yeniden serbest kalır', async () => {
    jest.useFakeTimers();
    const { container, update } = await render(words());
    await measure(container, 0);
    expect(boxIn(container).height).toBeUndefined();
    await update(words('Not yet'));
    // Yeni içerik ölçülene kadar eski boyunda bekler, sonra ölçülen boya kayar.
    expect(boxIn(container)).toMatchObject({ height: 0, overflow: 'hidden', transitionDuration: motion.slide.duration, marginTop: -4 });
    await measure(container, 29);
    expect(boxIn(container).height).toBe(29);
    await act(() => jest.advanceTimersByTimeAsync(motion.slide.delay + motion.slide.duration));
    expect(boxIn(container).height).toBeUndefined();
    // Kapanırken de bulunduğu boydan başlar.
    await update(words());
    expect(boxIn(container).height).toBe(29);
    await measure(container, 0);
    expect(boxIn(container).height).toBe(0);
  });

  it('azaltılmış harekette yer kaymaz', async () => {
    const { container, update } = await render(words(), { motion: 'reduce' });
    await measure(container, 0);
    await update(words('Not yet'));
    expect(boxIn(container).height).toBeUndefined();
  });
});

describe('durumu değişen parça', () => {
  it('Indicator: nokta geçişle gelir ve gider, yarıda dönebilir', async () => {
    const { container, update } = await render(<Indicator label="New" visible={false} />);
    const dot = () => container.queryAll((node) => styleOf(node).transitionProperty !== undefined)[0]!;
    const going = { transitionProperty: ['transform', 'opacity'], transitionDuration: [motion.check.duration, motion.fade.duration] };
    expect(styleOf(dot())).toMatchObject({ opacity: 0, transform: [small], ...going });
    await update(<Indicator label="New" visible />);
    expect(styleOf(dot())).toMatchObject({ opacity: 1, transform: [{ scale: 1 }], ...going });
  });

  it('alanın kenarı sonucun rengine geçer, düzelince son rengiyle silinir', async () => {
    const { container, update } = await render(field(), { audience: 'adult' });
    const edge = () => container.queryAll((node) => styleOf(node).transitionProperty === 'opacity' && styleOf(node).borderWidth === t.lineWidth.control)[0]!;
    expect(styleOf(edge())).toMatchObject({ opacity: 0, transitionDuration: motion.state.duration });
    await update(field('danger', 'Write a full word.'));
    expect(styleOf(edge())).toMatchObject({ opacity: 1, borderColor: getTokens({ audience: 'adult' }).field.dangerBorder });
    await update(field());
    expect(styleOf(edge())).toMatchObject({ opacity: 0, borderColor: getTokens({ audience: 'adult' }).field.dangerBorder });
  });

  it('Pagination: zemin sayfaların arkasında kayar, sayı zemin gelince renk değiştirir', async () => {
    const pages = (page: number) => <Pagination label="Words" page={page} pageCount={5} onChange={() => {}} testID="pages" />;
    const { container, getByTestId, update } = await render(pages(1), { audience: 'adult' });
    await fireEvent(getByTestId('pages'), 'layout', { nativeEvent: { layout: { x: 0, y: 0, width: 700, height: 48 } } });
    // Bileşenin kabı ve onu saran sağlayıcı da ölçülür; sayfaların kutusu düz olanlardır.
    const boxes = container.queryAll((node) => node.props.onLayout && node.props.testID !== 'pages' && node.queryAll((inner) => inner.props.role === 'button').length === 1);
    for (const [index, box] of boxes.entries()) await fireEvent(box, 'layout', { nativeEvent: { layout: { x: 60 * index, y: 0, width: 48, height: 48 } } });
    const ground = () => container.queryAll((node) => styleOf(node).position === 'absolute' && Array.isArray(styleOf(node).transform) && 'translateX' in (styleOf(node).transform as object[])[0]!);
    expect(ground()).toHaveLength(3);
    const [first] = ground();
    expect(styleOf(first!).transform).toEqual([{ translateX: 0 }, { translateY: 0 }]);
    await update(pages(3));
    expect(styleOf(ground()[0]!)).toMatchObject({ transform: [{ translateX: 120 }, { translateY: 0 }], transitionProperty: 'transform', transitionDuration: motion.slide.duration });
    // Zeminin gittiği sayı hemen, geldiği sayı zemin varınca renk değiştirir.
    const over = container.queryAll((node) => node.props['aria-hidden'] === true && styleOf(node).transitionProperty === 'opacity').map((node) => styleOf(node));
    expect(over.map(({ opacity, transitionDelay }) => [opacity, transitionDelay])).toEqual([[0, 0], [0, 0], [1, t.delay.answer], [0, 0], [0, 0]]);
  });

  it('SplitView: dar kapta ayrıntı sondan, liste baştan gelir; yan yanayken kimse yer değiştirmez', async () => {
    const { container, getByTestId, update } = await render(split(false), { audience: 'adult' });
    const wide = (width: number) => fireEvent(getByTestId('split'), 'layout', { nativeEvent: { layout: { x: 0, y: 0, width, height: 600 } } });
    const from = (translateX: number) => ({ from: { transform: [{ translateX }] }, to: { transform: [{ translateX: 0 }] }, duration: motion.slide.duration });
    await wide(390);
    expect(movesIn(container)).toEqual([]);
    await update(split(true));
    expect(movesIn(container)).toContainEqual(from(t.offset.enter));
    await update(split(false));
    expect(movesIn(container)).toContainEqual(from(-t.offset.enter));
    await wide(1200);
    expect(movesIn(container)).toEqual([]);
  });

  it('Skeleton: yükleme uzarsa nefes alır, azaltılmış harekette durur', async () => {
    jest.useFakeTimers();
    try {
      for (const mode of ['auto', 'reduce'] as const) {
        const { getByTestId } = await render(<Skeleton label="Loading" testID="wait" />, { motion: mode });
        const node = () => getByTestId('wait', { includeHiddenElements: true });
        expect(styleOf(node()).animationName).toBeUndefined();
        await act(() => jest.advanceTimersByTimeAsync(1100));
        if (mode === 'auto') expect(styleOf(node())).toMatchObject({ animationDuration: [motion.loading.duration], animationIterationCount: ['infinite'] });
        else expect(styleOf(node()).animationName).toBe('none');
      }
    } finally {
      jest.useRealTimers();
    }
  });
});
