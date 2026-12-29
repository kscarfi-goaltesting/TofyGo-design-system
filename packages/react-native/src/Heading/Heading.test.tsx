import { fireEvent } from '@testing-library/react-native';
import { StyleSheet } from 'react-native';
import { render } from '../../test/render.tsx';
import { Card } from '../Card/Card.tsx';
import { Heading } from './Heading.tsx';

const px = (element: { props: { style?: unknown } }) => (StyleSheet.flatten(element.props.style as never) as { fontSize: number }).fontSize;
const layout = (width: number) => ({ nativeEvent: { layout: { x: 0, y: 0, width, height: 400 } } });

describe('Heading', () => {
  it('okuyucuya başlık olduğunu söyler', async () => {
    const { getByRole } = await render(<Heading level={1}>My passport</Heading>);
    expect(getByRole('heading', { name: 'My passport' })).toBeOnTheScreen();
  });

  it('boyu düzeyden gelir, istenirse değişir', async () => {
    const { getByText } = await render(
      <>
        <Heading level={1}>one</Heading>
        <Heading level={2}>two</Heading>
        <Heading level={3}>three</Heading>
        <Heading level={2} size="card">
          small two
        </Heading>
      </>,
    );
    const [one, two, three] = ['one', 'two', 'three'].map((name) => px(getByText(name))) as [number, number, number];
    expect(one).toBeGreaterThan(two);
    expect(two).toBeGreaterThan(three);
    expect(px(getByText('small two'))).toBe(three);
  });

  it('boyu ekrana değil kabına bakar', async () => {
    const { getByTestId, getByText } = await render(
      <Card testID="card">
        <Heading level={1}>inside</Heading>
      </Card>,
    );
    await fireEvent(getByTestId('card'), 'layout', layout(1200));
    const wide = px(getByText('inside'));
    await fireEvent(getByTestId('card'), 'layout', layout(320));
    expect(px(getByText('inside'))).toBeLessThan(wide);
  });

  it('ekranın başlığı 600 px\'te, bölüm başlığı 840 px\'te büyür', async () => {
    const { getByTestId, getByText } = await render(
      <Card testID="card">
        <Heading level={1}>screen</Heading>
        <Heading level={2}>section</Heading>
      </Card>,
    );
    const at = async (width: number) => {
      await fireEvent(getByTestId('card'), 'layout', layout(width));
      return ['screen', 'section'].map((name) => px(getByText(name))) as [number, number];
    };
    const narrow = await at(590);
    const tablet = await at(700);
    expect(tablet[0]).toBeGreaterThan(narrow[0]);
    expect(tablet[1]).toBe(narrow[1]);
    expect((await at(900))[1]).toBeGreaterThan(narrow[1]);
  });

  it('kelimeyi ortadan bölen satır yazıyı küçültür, sığan başlığın boyu değişmez', async () => {
    const lines = (...parts: [string, number][]) => ({ nativeEvent: { lines: parts.map(([text, width]) => ({ text, width })) } });
    const { getByText } = await render(<Heading level={1}>My passport</Heading>);
    const whole = px(getByText('My passport'));
    await fireEvent(getByText('My passport'), 'textLayout', lines(['My ', 60], ['passport', 140]));
    expect(px(getByText('My passport'))).toBe(whole);
    await fireEvent(getByText('My passport'), 'textLayout', lines(['My ', 60], ['passpor', 272], ['t', 20]));
    expect(px(getByText('My passport'))).toBeLessThan(whole);
  });

  it('kelime sığmadığı için küçülen başlık, kutusu genişleyince kendi boyuna döner', async () => {
    const box = (width: number) => ({ nativeEvent: { layout: { x: 0, y: 0, width, height: 40 } } });
    const broken = { nativeEvent: { lines: [{ text: 'passpor', width: 140 }, { text: 't', width: 12 }] } };
    const { getByText } = await render(<Heading level={1}>passport</Heading>);
    const size = () => px(getByText('passport'));
    const whole = size();
    await fireEvent(getByText('passport'), 'layout', box(150));
    await fireEvent(getByText('passport'), 'textLayout', broken);
    const small = size();
    expect(small).toBeLessThan(whole);
    // Aynı kutuda, küçülen yazının kendi ölçüsü onu geri büyütmez.
    await fireEvent(getByText('passport'), 'layout', box(150));
    expect(size()).toBe(small);
    await fireEvent(getByText('passport'), 'layout', box(300));
    expect(size()).toBe(whole);
  });

  it('pencere bir an sıfıra yakın ene inse de yazı küçük kalmaz', async () => {
    const box = (width: number) => ({ nativeEvent: { layout: { x: 0, y: 0, width, height: 40 } } });
    const { getByText } = await render(<Heading level={1}>passport</Heading>);
    const size = () => px(getByText('passport'));
    const whole = size();
    // Dar anın kutusu haber verilmez: eldeki ölçü bir önceki geniş kutununkidir.
    await fireEvent(getByText('passport'), 'layout', box(300));
    await fireEvent(getByText('passport'), 'textLayout', { nativeEvent: { lines: [...'passport'].map((text) => ({ text, width: 8 })) } });
    expect(size()).toBeLessThan(whole);
    await fireEvent(getByText('passport'), 'layout', box(150));
    expect(size()).toBe(whole);
  });
});
