import type { ReactNode } from 'react';
import { describe, expect, it } from 'vitest';
import { userEvent } from 'vitest/browser';
import { isDrawnCity } from '@ds/core';
import { ActionBar, Alert, AnswerGroup, Avatar, Badge, Button, Checkbox, EmptyState, FileUpload, Indicator, OfflineState, Pagination, QuestionHeader, ReportBars, ReportCard, SearchField, Skeleton, SkipLink, SplitView, Table, TagInput, Text, TextField, type AppProviderProps } from '../src/index.ts';
import { render } from './render.tsx';

/**
 * Sonradan gelen her parçanın ortak sözü. Sayfayla birlikte gelen durur; değişen gelir, biter, yarıda kesilince doğru hâline döner.
 * Azaltılmış harekette hiçbir şey yol almaz.
 */
interface Case {
  name: string;
  before: ReactNode;
  after: ReactNode;
  /** Oynayan öğe. Yolu `after` geldiği anda ölçülür. */
  who: string;
  /** Yol almayan geçiş yalnızca belirir. */
  fades?: boolean;
  /** Sonunda öğenin kendisi kalmıyorsa (giden) `false`. */
  stays?: false;
  audience?: AppProviderProps['audience'];
}

const people = [{ id: 'a', name: 'Ada', minutes: 40 }, { id: 'b', name: 'Bora', minutes: 12 }, { id: 'c', name: 'Cem', minutes: 55 }];
const table = (rows: typeof people) => (
  <Table caption="Class 4B" rows={rows} rowId={(row) => row.id} rowLabel={(row) => row.name} columns={[{ id: 'name', header: 'Name', cell: (row) => row.name, primary: true }, { id: 'minutes', header: 'Minutes', align: 'end', cell: (row) => row.minutes }]} />
);
const files = [{ id: 'a', name: 'class-4a.csv', bytes: 1200, state: 'done' }, { id: 'b', name: 'words.xlsx', bytes: 5200, state: 'done' }] as const;
const upload = (count: number) => <FileUpload label="Class list" multiple files={files.slice(0, count)} onPick={() => {}} onRemove={() => {}} />;
const field = (status?: 'danger' | 'not-yet', message?: string) => <TextField label="Word" defaultValue="suitcase" status={status} message={message} />;
const tags = (value: string[]) => <TagInput label="Words" value={value} onChange={() => {}} />;
const report = (loading: boolean) => (
  <ReportCard title="Deniz’s week" summary="Deniz can now follow a short talk." nextStep="Speaking, 10 minutes." loading={loading}>
    <ReportBars caption="Minutes this week" items={[{ id: 'r', label: 'Reading', value: 25 }, { id: 'l', label: 'Listening', value: 40 }]} />
  </ReportCard>
);
const asked = (question: string, options: string[]) => (
  <>
    <QuestionHeader onListen={() => {}}>{question}</QuestionHeader>
    <AnswerGroup label={question} answer={options[0]!} options={options.map((value) => ({ value, label: value }))} />
  </>
);
const page = (first: ReactNode) => (
  <div>
    {first}
    <Text>Three words are waiting.</Text>
  </div>
);
const split = (showDetail: boolean) => <SplitView listLabel="Class 4B" detailLabel="Deniz" showDetail={showDetail} onBack={() => {}} list={<Text>Deniz</Text>} detail={<Text>Forty minutes this week.</Text>} />;
// Dar kapta numaralar yerine tek satır yazı durur; zemin geniş kapta kayar.
const pages = (current: number) => (
  <div style={{ inlineSize: 700 }}>
    <Pagination label="Pages" page={current} pageCount={5} onChange={() => {}} />
  </div>
);
const child = 'child' as const;

const cases: Case[] = [
  { name: 'TextField: ileti gelir', before: field(), after: field('danger', 'Write a full word.'), who: '.ds-field__said' },
  { name: 'TextField: ileti gider', before: field('danger', 'Write a full word.'), after: field(), who: '.ds-field__said', stays: false },
  { name: 'TextField: ileti yerinde değişir', before: field('danger', 'Write a full word.'), after: field('danger', 'Write one more letter.'), who: '.ds-field__said' },
  { name: 'TextField: çocukta henüz değil', before: field(), after: field('not-yet', 'Not yet. Listen once more.'), who: '.ds-field__said', audience: child },
  { name: 'Checkbox: ileti gelir', before: <Checkbox label="I agree" />, after: <Checkbox label="I agree" status="danger" message="Tick the box." />, who: '.ds-field__said' },
  { name: 'SearchField: temizleme butonu gelir', before: <SearchField label="Search" value="" onChange={() => {}} />, after: <SearchField label="Search" value="ada" onChange={() => {}} />, who: '.ds-field-action' },
  { name: 'SearchField: temizleme butonu gider', before: <SearchField label="Search" value="ada" onChange={() => {}} />, after: <SearchField label="Search" value="" onChange={() => {}} />, who: '.ds-field-action', stays: false },
  { name: 'TagInput: etiket gelir', before: tags(['cat', 'dog']), after: tags(['cat', 'dog', 'bee']), who: '.ds-tag-input__tag:last-of-type' },
  { name: 'TagInput: kalan kayar', before: tags(['cat', 'dog']), after: tags(['dog']), who: '.ds-tag-input__tag:not([inert])' },
  { name: 'FileUpload: satır gelir', before: upload(1), after: upload(2), who: '.ds-file-upload__row:nth-child(2)' },
  { name: 'FileUpload: satır gider', before: upload(2), after: upload(1), who: '.ds-file-upload__row[inert]', stays: false },
  { name: 'Table: sıra değişir', before: table(people), after: table([...people].reverse()), who: '.ds-table__card', fades: true },
  { name: 'Pagination: seçili zemin kayar', before: pages(1), after: pages(3), who: '.ds-slide__part' },
  { name: 'Alert: gelir', before: page(false), after: page(<Alert live tone="correct" title="Saved" />), who: '.ds-alert' },
  { name: 'Alert: ikonu bir kez oturur', before: page(false), after: page(<Alert live tone="correct" title="Saved" />), who: '.ds-notice__icon' },
  { name: 'Alert: altındaki yer açar', before: page(false), after: page(<Alert live tone="correct" title="Saved" />), who: '.ds-text' },
  { name: 'Alert: gider', before: page(<Alert live tone="correct" title="Saved" />), after: page(false), who: '.ds-alert', stays: false },
  { name: 'Alert: kalan yerini kapatır', before: page(<Alert live tone="correct" title="Saved" />), after: page(false), who: '.ds-text' },
  { name: 'Skeleton: içerik gelince solar', before: <div>{<Skeleton key="a" />}</div>, after: <div>{<Text key="b">Three words.</Text>}</div>, who: '.ds-skeleton', stays: false, fades: true },
  { name: 'EmptyState: gelir', before: page(false), after: page(<EmptyState title="No words yet" />), who: '.ds-empty-state' },
  { name: 'OfflineState: bağlantı dönünce içerik belirir', before: <div>{<OfflineState key="a" onRetry={() => {}} />}</div>, after: <div>{<Text key="b">Three words.</Text>}</div>, who: '.ds-text', fades: true },
  { name: 'ReportCard: çubuk bir kez dolar', before: report(true), after: report(false), who: '.ds-report-bars__bar' },
  { name: 'ReportCard: özet belirir', before: report(true), after: report(false), who: '.ds-report-card__head .ds-text', fades: true },
  { name: 'ActionBar: iş çıkınca alttan gelir', before: page(<ActionBar>{false}</ActionBar>), after: page(<ActionBar><Button>Give task</Button></ActionBar>), who: '.ds-action-bar' },
  { name: 'ActionBar: iş bitince gider', before: page(<ActionBar><Button>Give task</Button></ActionBar>), after: page(<ActionBar>{false}</ActionBar>), who: '.ds-action-bar', stays: false },
  { name: 'Badge: yazı değişince oturur', before: <Badge>3 new</Badge>, after: <Badge>4 new</Badge>, who: '.ds-badge [data-fresh]' },
  { name: 'Indicator: sayı değişince oturur', before: <Indicator label="New" count={3} />, after: <Indicator label="New" count={4} />, who: '.ds-indicator [data-fresh]' },
  { name: 'Indicator: nokta gelir', before: <Indicator label="New" visible={false} />, after: <Indicator label="New" visible />, who: '.ds-indicator__dot' },
  { name: 'QuestionHeader: yeni soru girer', before: asked('Which one is a cat?', ['cat', 'dog']), after: asked('Which one can fly?', ['bird', 'fish']), who: '.ds-question-header__sentence', audience: child },
  { name: 'AnswerGroup: yeni şıklar belirir', before: asked('Which one is a cat?', ['cat', 'dog']), after: asked('Which one can fly?', ['bird', 'fish']), who: '.ds-answer-option', fades: true, audience: child },
  { name: 'SplitView: ayrıntı yandan girer', before: split(false), after: split(true), who: '.ds-split-view__detail' },
];

const animationsOf = (container: Element, who: string) => [...container.querySelectorAll(who)].flatMap((element) => element.getAnimations());
const lasts = (animation: Animation) => Number(animation.effect!.getComputedTiming().activeDuration);
/** Kareleri yer değiştiriyor ve süresi var. Süresiz hareket son hâline hemen oturur. */
const travels = (animation: Animation) => lasts(animation) > 0 && (animation.effect as KeyframeEffect).getKeyframes().some((frame) => 'transform' in frame);
/** Sonu olan bütün hareketler bitti, gidenlerin görüntüsü kalktı. Yüklenirken dönen gösterge ve nefes alan yer tutucu sayılmaz. */
const settled = (container: Element) =>
  expect.poll(() => container.getAnimations({ subtree: true }).filter((animation) => Number.isFinite(animation.effect!.getComputedTiming().endTime)).length + container.querySelectorAll('[inert]').length, { timeout: 4000 }).toBe(0);

/** Bütün parçaların görünüşü. Yarıda kesilen hareketten sonra ilk hâline eşittir. */
const lookOf = (container: Element) =>
  [...container.querySelectorAll('*')].map((element) => {
    const { opacity, transform, translate } = getComputedStyle(element);
    return [element.getAttribute('class'), opacity, transform, translate].join(' ');
  });

/** Son hâl tam görünür: saydam kalan parça yok. */
function expectWhole(container: Element, who: string) {
  for (const element of container.querySelectorAll(who)) {
    for (let node: Element | null = element; node && node !== container; node = node.parentElement) expect(getComputedStyle(node).opacity, node.className).toBe('1');
  }
}

describe('sonradan gelen parça', () => {
  for (const { name, before, after, who, fades, stays = true, audience = 'adult' } of cases) {
    it(`${name}: durur, oynar, yarıda kesilir, biter`, async () => {
      const { container, update } = await render(before, { audience });
      await settled(container);
      const look = lookOf(container);
      await update(after);
      await expect.poll(() => animationsOf(container, who).filter((animation) => lasts(animation) > 0).length).toBeGreaterThan(0);
      if (!fades) expect(animationsOf(container, who).some(travels)).toBe(true);
      await update(before);
      await settled(container);
      expect(lookOf(container)).toEqual(look);
      await update(after);
      await settled(container);
      expectWhole(container, who);
      expect(container.querySelectorAll(who).length > 0).toBe(stays);
    });

    it(`${name}: azaltılmış harekette yol almaz`, async () => {
      const { container, update } = await render(before, { audience, motion: 'reduce' });
      await settled(container);
      await update(after);
      for (let frame = 0; frame < 4; frame++) {
        const moving = container.getAnimations({ subtree: true });
        expect(moving.filter(travels).map((animation) => (animation as CSSAnimation).animationName)).toEqual([]);
        expect(Math.max(0, ...moving.map(lasts).filter(Number.isFinite))).toBeLessThanOrEqual(150);
        await new Promise(requestAnimationFrame);
      }
      await settled(container);
      expectWhole(container, who);
    });
  }

  it('SkipLink odakla üstten iner, odak gidince çıkar', async () => {
    const { container, getByRole } = await render(<><SkipLink href="#main" /><Button>Menu</Button></>);
    const link = getByRole('link', { name: 'Skip to content' }).element();
    expect(link.getAnimations()).toEqual([]);
    // Kayış kısa sürer: tuşun cevabı gecikirse bitmiş olur. Başladığını tarayıcının kendisi söyler.
    const moved: string[] = [];
    link.addEventListener('transitionrun', (event) => moved.push((event as TransitionEvent).propertyName));
    await userEvent.tab();
    await expect.poll(() => moved).toContain('transform');
    await settled(container);
    expect(link.getBoundingClientRect().top).toBeGreaterThanOrEqual(0);
    await userEvent.tab();
    await settled(container);
    expect(link.getBoundingClientRect().bottom).toBeLessThanOrEqual(0);
  });

  it('Pagination: varılan sayı zemini bekler, bırakılan beklemez; ikisi de boş kâğıtta beyaz kalmaz', async () => {
    const { container, update } = await render(pages(1));
    await settled(container);
    await update(pages(3));
    const waits = (page: string) => [...container.querySelectorAll('.ds-pagination__number')].find((number) => number.textContent === page)!.getAnimations().map((animation) => animation.effect!.getComputedTiming().delay);
    expect(waits('1')).toEqual([0]);
    expect(waits('3')[0]).toBeGreaterThan(0);
  });

  it.skipIf(!isDrawnCity('istanbul'))('Avatar: damga gelene kadar baş harf durur, damga belirirken çekilir', async () => {
    const { container } = await render(<Avatar name="Mira" city="istanbul" testID="stamp" />);
    await expect.poll(() => container.querySelector('.ds-art[data-ready] svg'), { timeout: 4000 }).not.toBeNull();
    await settled(container);
    expect(getComputedStyle(container.querySelector('.ds-avatar__stamp')!).opacity).toBe('1');
    expect(getComputedStyle(container.querySelector('.ds-avatar__initial')!).opacity).toBe('0');
  });

  it('Skeleton: uzayan yüklemede nefes alır, azaltılmış harekette durur', async () => {
    for (const motion of ['auto', 'reduce'] as const) {
      const { container, unmount } = await render(<Skeleton label="Loading" />, { motion });
      await expect.poll(() => container.querySelector('.ds-skeleton')!.hasAttribute('data-long'), { timeout: 2500 }).toBe(true);
      expect(container.getAnimations({ subtree: true }).filter((animation) => lasts(animation) > 0).length > 0).toBe(motion === 'auto');
      await unmount();
    }
  });
});
