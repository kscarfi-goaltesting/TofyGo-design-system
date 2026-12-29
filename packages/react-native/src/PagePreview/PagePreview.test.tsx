import { fireEvent } from '@testing-library/react-native';
import { Image, StyleSheet } from 'react-native';
import type { TestInstance } from 'test-renderer';
import { wordSources } from '@ds/art/native';
import type { PageFace } from '@ds/core';
import { getTokens } from '@ds/tokens/native';
import { render } from '../../test/render.tsx';
import { PagePreview } from './PagePreview.tsx';

const adult = { audience: 'adult' } as const;
const hidden = { includeHiddenElements: true };
const cards: PageFace = { kind: 'cards', cards: [{ text: 'map', word: 'map' }, { text: 'island' }] };
const layout = (width: number) => ({ nativeEvent: { layout: { x: 0, y: 0, width, height: width * 1.41 } } });
/** Öğenin içindeki resimler. */
const imagesIn = (item: TestInstance): number => (item.type === (Image as unknown) || item.type === 'Image' ? 1 : 0) + item.children.reduce((sum, child) => sum + (typeof child === 'string' ? 0 : imagesIn(child as TestInstance)), 0);

describe('PagePreview', () => {
  it('ekran okuyucu için tek resimdir: yalnızca verilen cümle okunur', async () => {
    const { getByRole, queryByText, getByText } = await render(<PagePreview label="Word cards: map and island." face={cards} />, adult);
    expect(getByRole('img', { name: 'Word cards: map and island.' })).toHaveProp('accessible', true);
    expect(queryByText('island')).toBeNull();
    expect(getByText('island', hidden)).toBeOnTheScreen();
  });

  it('kâğıt 240 px boyda 170 px endedir; dar yerde içindeki yazıyla birlikte küçülür', async () => {
    const { getByRole, getByText, update } = await render(<PagePreview label="Cards" face={cards} />, adult);
    const paper = getByRole('img');
    const wide = () => Math.round(StyleSheet.flatten(getByRole('img').props.style).width as number);
    expect(wide()).toBe(170);
    const size = () => StyleSheet.flatten(getByText('island', hidden).props.style).fontSize as number;
    const full = size();
    await fireEvent(paper, 'layout', layout(87));
    expect(size() / full).toBeCloseTo(83 / (170 - 4), 1);
    // Baskı, telefonun yazı ayarıyla büyümez.
    expect(getByText('island', hidden)).toHaveProp('allowFontScaling', false);
    await update(<PagePreview label="Cards" face={cards} size="sm" />);
    expect(wide()).toBe(85);
  });

  it('çizimi olan kelime resimlidir, olmayanın kartında yalnızca yazı durur', async () => {
    const { getByText } = await render(<PagePreview label="Cards" face={cards} />, adult);
    const card = (text: string) => getByText(text, hidden).parent!;
    expect(imagesIn(card('map'))).toBe(wordSources.map ? 1 : 0);
    expect(imagesIn(card('island'))).toBe(0);
  });

  it('kâğıt koyu temada da aynı renktedir; birden çok sayfada arkada ikinci kâğıt durur', async () => {
    const { queryByTestId, getByText, update } = await render(<PagePreview label="One page" face={{ kind: 'rounds', title: 'My passport' }} />, { ...adult, theme: 'dark' });
    expect(getByText('My passport', hidden)).toHaveStyle({ color: getTokens({ ...adult, theme: 'light' }).pagePreview.ink });
    expect(queryByTestId('behind', hidden)).toBeNull();
    await update(<PagePreview label="Four pages" face={{ kind: 'rounds', title: 'My passport' }} pages={4} />);
    expect(queryByTestId('behind', hidden)).not.toBeNull();
  });

  it('yazma sayfasında ilk beş harf üçer kez durur: ilki örnek, öbürleri açık', async () => {
    const { getAllByText, queryByText } = await render(<PagePreview label="Letter lines" face={{ kind: 'lines', letters: ['Aa', 'Bb', 'Cc', 'Dd', 'Ee', 'Ff'] }} />, adult);
    const [first, second, third] = getAllByText('Ee', hidden).map((copy) => StyleSheet.flatten(copy.props.style).opacity);
    expect([first, second, third]).toEqual([undefined, getTokens(adult).pagePreview.soft, getTokens(adult).pagePreview.soft]);
    expect(queryByText('Ff', hidden)).toBeNull();
  });
});
