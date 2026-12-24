import { fireEvent, userEvent } from '@testing-library/react-native';
import { StyleSheet } from 'react-native';
import { SafeAreaInsetsContext } from 'react-native-safe-area-context';
import { GamepadIcon, HomeIcon, PassportIcon } from '@tofygo/icons';
import { render } from '../../test/render.tsx';
import { NavigationBar } from './NavigationBar.tsx';

const user = userEvent.setup();
const items = [
  { id: 'home', label: 'Home', icon: HomeIcon },
  { id: 'games', label: 'Games', icon: GamepadIcon },
  { id: 'passport', label: 'Passport', icon: PassportIcon, notice: 'New stamp' },
];

describe('NavigationBar', () => {
  it('bulunulan sayfa seçili okunur, noktanın sözü addan sonra gelir', async () => {
    const { getByRole, getByLabelText, getByText } = await render(<NavigationBar items={items} value="home" />);
    expect(getByLabelText('Main')).toBeTruthy();
    expect(getByRole('tab', { name: 'Home' })).toBeSelected();
    expect(getByRole('tab', { name: 'Passport, New stamp' })).not.toBeSelected();
    // Kelime her öğede görünür.
    for (const { label } of items) expect(getByText(label)).toBeTruthy();
  });

  it('dokununca haber verir ve ses ister; bulunulan sayfaya basınca da haber verir', async () => {
    const onChange = jest.fn();
    const { getByRole, onSound } = await render(<NavigationBar items={items} value="home" onChange={onChange} />);
    await user.press(getByRole('tab', { name: 'Games' }));
    await user.press(getByRole('tab', { name: 'Home' }));
    expect(onChange.mock.calls).toEqual([['games'], ['home']]);
    expect(onSound.mock.calls).toEqual([['tap'], ['tap']]);
  });

  it('telefonun alt çizgisi kadar pay bırakır', async () => {
    const { getByTestId } = await render(
      <SafeAreaInsetsContext value={{ top: 59, bottom: 34, left: 0, right: 0 }}>
        <NavigationBar testID="bar" items={items} value="home" />
      </SafeAreaInsetsContext>,
    );
    expect(StyleSheet.flatten(getByTestId('bar').props.style).paddingBottom).toBe(34);
  });

  it('öğe en geniş kelimesinden dar olmaz, sığmayan öğe alt satıra iner', async () => {
    const { getByLabelText, getAllByText, getByRole } = await render(<NavigationBar items={[{ id: 'home', label: 'Ana sayfa', icon: HomeIcon }, ...items.slice(1)]} value="home" />);
    // Ölçülen yazı görünmez: kelimeleri alt alta yazar, okuyucu onu okumaz.
    const [ruler] = getAllByText('Ana\nsayfa', { includeHiddenElements: true });
    await fireEvent(ruler!, 'layout', { nativeEvent: { layout: { x: 0, y: 0, width: 79.4, height: 40 } } });
    const cell = (name: RegExp) => StyleSheet.flatten(getByRole('tab', { name }).parent!.props.style) as { minWidth: number };
    expect(cell(/Ana sayfa/).minWidth).toBeCloseTo(79.9);
    expect(cell(/Games/).minWidth).toBe(48);
    expect(StyleSheet.flatten(getByLabelText('Main').props.style)).toMatchObject({ flexWrap: 'wrap' });
  });

  it('ikinci satıra inince öğenin tabanı kendi eni olur, tek satırda pay eşittir', async () => {
    const { getAllByText, getByLabelText, getByRole } = await render(<NavigationBar items={items} value="home" />);
    const wide = async (width: number) => {
      for (const { label } of items) await fireEvent(getAllByText(label, { includeHiddenElements: true })[0]!, 'layout', { nativeEvent: { layout: { x: 0, y: 0, width, height: 40 } } });
      await fireEvent(getByLabelText('Main'), 'layout', { nativeEvent: { layout: { x: 0, y: 0, width: 344, height: 80 } } });
      return items.map(({ label }): number => StyleSheet.flatten(getByRole('tab', { name: new RegExp(label) }).parent!.props.style).width);
    };
    expect(await wide(90)).toEqual([0, 0, 0]);
    // Tabanların toplamı satırdan büyük olmalıdır: Yoga satırı ancak o zaman bölünmüş sayar.
    expect((await wide(130)).reduce((sum, each) => sum + each)).toBeGreaterThan(344);
  });

  it('öğelerin arasında 8 nokta kalır', async () => {
    const { getByLabelText } = await render(<NavigationBar items={items} value="home" />);
    expect(StyleSheet.flatten(getByLabelText('Main').props.style)).toMatchObject({ gap: 8 });
  });
});
