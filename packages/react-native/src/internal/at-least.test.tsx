import { act, fireEvent } from '@testing-library/react-native';
import { Dimensions, Text, View } from 'react-native';
import { getTokens } from '@ds/tokens/native';
import { render } from '../../test/render.tsx';
import * as T from '../index.ts';
import { ContainerScope, useAtLeast } from './container.tsx';

const Told = () => <Text>{[useAtLeast('md'), useAtLeast('md', 'height'), useAtLeast(undefined, 'height')].join(' ')}</Text>;
const at = (width: number, height: number) => jest.spyOn(Dimensions, 'get').mockReturnValue({ width, height, scale: 3, fontScale: 1 });

describe('useAtLeast', () => {
  afterEach(() => jest.restoreAllMocks());

  it.each([
    ['dik telefon', 390, 844, 'false true false'],
    ['yatay telefon', 844, 390, 'true false false'],
    ['boyu tam kırılımda', 390, 600, 'false true false'],
    ['bir piksel kısa', 390, 599, 'false false false'],
  ])('%s: en ve boy ayrı sorulur', async (_, width, height, told) => {
    at(width, height);
    const { getByText } = await render(<Told />);
    expect(getByText(told)).toBeTruthy();
  });

  it('dar kabın içinde en kaba, boy yine ekrana bakar', async () => {
    at(1280, 800);
    const { getByText } = await render(
      <View>
        <ContainerScope reached={['sm']}>
          <Told />
        </ContainerScope>
      </View>,
    );
    expect(getByText('false true false')).toBeTruthy();
  });

  // Web'de `@container` kutunun iç genişliğine bakar. Dış genişliğe bakılırsa aynı kutu iki platformda ayrı yerde kırılır.
  const { alert, card, reportCard, actionBar, breakpoint } = getTokens();
  it.each([
    ['Alert', alert.padding, <T.Alert key="a" testID="box" title="Note"><Told /></T.Alert>],
    ['Card', card.padding.lg, <T.Card key="c" testID="box"><Told /></T.Card>],
    ['ReportCard', reportCard.padding.md, <T.ReportCard key="r" testID="box" title="Week" nextStep="Read one story."><Told /></T.ReportCard>],
    ['ActionBar', actionBar.padding, <T.ActionBar key="b" testID="box"><Told /></T.ActionBar>],
  ])('%s: içindeki düzen kutunun iç genişliğinde kırılır', async (_, padding, box) => {
    at(390, 844);
    const { getByTestId, getByText } = await render(box);
    const grow = (width: number) => act(async () => void fireEvent(getByTestId('box'), 'layout', { nativeEvent: { layout: { width, height: 100, x: 0, y: 0 } } }));
    await grow(breakpoint.md + padding * 2 - 1);
    expect(getByText('false true false')).toBeTruthy();
    await grow(breakpoint.md + padding * 2);
    expect(getByText('true true false')).toBeTruthy();
  });
});
