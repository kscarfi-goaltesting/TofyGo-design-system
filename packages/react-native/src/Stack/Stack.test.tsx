import { fireEvent } from '@testing-library/react-native';
import { StyleSheet, type ViewStyle } from 'react-native';
import { render } from '../../test/render.tsx';
import { Card } from '../Card/Card.tsx';
import { Chip } from '../Chip/Chip.tsx';
import { Grid } from '../Grid/Grid.tsx';
import { ScrollArea } from '../ScrollArea/ScrollArea.tsx';
import { Text } from '../Text/Text.tsx';
import { Waveform } from '../Waveform/Waveform.tsx';
import { WordCard } from '../WordCard/WordCard.tsx';
import { Stack } from './Stack.tsx';

const style = (element: { props: { style?: unknown } }) => StyleSheet.flatten(element.props.style as never) as ViewStyle;
const layout = (width: number) => ({ nativeEvent: { layout: { x: 0, y: 0, width, height: 400 } } });

describe('Stack', () => {
  it('alt alta dizideki `grow` parça yüksekliğini içeriğinden alır, yan yana dizide payını', async () => {
    const { getByTestId } = await render(
      <Stack>
        <Stack grow testID="in-column">
          {null}
        </Stack>
        <Stack direction="horizontal">
          <Stack grow testID="in-row">
            {null}
          </Stack>
          <Card testID="card">
            <Stack grow testID="in-card">
              {null}
            </Stack>
          </Card>
        </Stack>
      </Stack>,
    );
    // Yan yana dizide pay `width` ile verilir: telefon ilk düzenden sonra değişen `flexBasis` değerini okumaz.
    expect(['in-column', 'in-row', 'in-card'].map((id) => [style(getByTestId(id)).flexBasis, style(getByTestId(id)).width])).toEqual([['auto', undefined], [undefined, '0%'], ['auto', undefined]]);
  });

  it('boşluklar ölçekten gelir', async () => {
    const gaps = ['none', 'xs', 'sm', 'md', 'lg', 'xl', '2xl'] as const;
    const { getByTestId } = await render(
      <>
        {gaps.map((gap) => (
          <Stack key={gap} gap={gap} testID={gap}>
            {null}
          </Stack>
        ))}
      </>,
    );
    expect(gaps.map((gap) => style(getByTestId(gap)).gap)).toEqual([0, 8, 16, 24, 32, 48, 64]);
  });

  it('kabı daralınca alt alta, genişleyince yan yana durur', async () => {
    const { getByTestId } = await render(
      <Card testID="card">
        <Stack horizontalFrom="md" testID="row">
          {null}
        </Stack>
      </Card>,
    );
    await fireEvent(getByTestId('card'), 'layout', layout(320));
    expect(style(getByTestId('row')).flexDirection).toBe('column');
    await fireEvent(getByTestId('card'), 'layout', layout(720));
    expect(style(getByTestId('row')).flexDirection).toBe('row');
  });

  it('yan yana dizide yazı daralır, satırı taşırmaz', async () => {
    const { getByText } = await render(
      <Stack direction="horizontal">
        <Text>Then say the word that you hear in the last sentence.</Text>
      </Stack>,
    );
    expect(style(getByText(/Then say/))).toMatchObject({ flexShrink: 1, minWidth: 0 });
  });

  it('hizalı dizide satır kabını aşmaz, yatay kayan alanda sıkışmaz', async () => {
    const { getByTestId } = await render(
      <>
        <Stack align="start">
          <Stack direction="horizontal" testID="aligned">
            {null}
          </Stack>
        </Stack>
        <ScrollArea label="Cities" orientation="horizontal">
          <Stack direction="horizontal" testID="scrolled">
            {null}
          </Stack>
        </ScrollArea>
      </>,
    );
    expect(['aligned', 'scrolled'].map((id) => style(getByTestId(id)).maxWidth)).toEqual(['100%', undefined]);
  });

  it('kendi sınırı olan parça kabını aşmaz, ızgara gözünü doldurur', async () => {
    const { getByTestId } = await render(
      <>
        <Stack align="center">
          <Stack>
            <WordCard text="umbrella" testID="in-stack" />
          </Stack>
        </Stack>
        <Grid>
          <WordCard text="umbrella" testID="in-grid" />
        </Grid>
      </>,
    );
    const [inStack, inGrid] = [style(getByTestId('in-stack')), style(getByTestId('in-grid'))];
    expect(inStack).toMatchObject({ width: inGrid.maxWidth, maxWidth: '100%' });
    expect(inGrid).toMatchObject({ width: '100%', flex: 1 });
  });

  it('yazısı kadar duran parçanın hizasını dizi verir', async () => {
    const { getByTestId } = await render(
      <>
        <Stack>
          <Chip testID="plain">12 pages</Chip>
        </Stack>
        <Stack align="center">
          <Chip testID="centered">12 pages</Chip>
          <Waveform testID="wave" />
        </Stack>
      </>,
    );
    expect(['plain', 'centered', 'wave'].map((id) => style(getByTestId(id, { includeHiddenElements: true })).alignSelf)).toEqual(['flex-start', undefined, undefined]);
  });
});
