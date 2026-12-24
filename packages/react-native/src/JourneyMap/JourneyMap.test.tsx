import { act, fireEvent } from '@testing-library/react-native';
import { StyleSheet } from 'react-native';
import { render } from '../../test/render.tsx';
import { JourneyMap } from './JourneyMap.tsx';

const stops = [
  { id: 'istanbul', name: 'Istanbul', city: 'istanbul' },
  { id: 'london', name: 'London', city: 'london' },
  { id: 'tokyo', name: 'Tokyo', city: 'tokyo' },
  { id: 'van', name: 'Van' },
] as const;

describe('JourneyMap', () => {
  afterEach(() => jest.useRealTimers());

  it('neredeydim, neredeyim, sırada ne var: üçünü de listede okur', async () => {
    const { getByLabelText, queryByRole } = await render(<JourneyMap label="Your journey" stops={stops} current="london" />);
    expect(getByLabelText('Your journey')).toBeOnTheScreen();
    for (const said of ['Istanbul, visited', 'London, you are here', 'Tokyo, next stop', 'Van, later on the road']) expect(getByLabelText(said)).toBeOnTheScreen();
    expect(queryByRole('button')).toBeNull();
  });

  it('yürür ve varınca bir kez haber verir', async () => {
    jest.useFakeTimers();
    const arrive = jest.fn();
    const { getByLabelText, update } = await render(<JourneyMap label="Your journey" stops={stops} current="istanbul" onArrive={arrive} />);
    await update(<JourneyMap label="Your journey" stops={stops} current="london" onArrive={arrive} />);
    const walk = async (prints: number) => {
      for (let print = 0; print < prints; print += 1) await act(() => jest.advanceTimersByTimeAsync(170));
    };
    await walk(5);
    expect(arrive).not.toHaveBeenCalled();
    await walk(1);
    expect(arrive.mock.calls).toEqual([['london']]);
    expect(getByLabelText('Istanbul, visited')).toBeOnTheScreen();
  });

  it('gezilen ve bulunulan durak butondur', async () => {
    const press = jest.fn();
    const { getAllByRole, getByRole } = await render(<JourneyMap label="Your journey" stops={stops} current="istanbul" reached="tokyo" onPressStop={press} />);
    expect(getAllByRole('button')).toHaveLength(3);
    await fireEvent.press(getByRole('button', { name: 'London, visited' }));
    expect(press.mock.calls).toEqual([['london']]);
  });

  it('geniş kapta iki sıraya iner, yol aşağı uzamaz', async () => {
    const more = [...stops, { id: 'cairo', name: 'Cairo', city: 'cairo' }] as const;
    const { getByTestId, getByLabelText } = await render(<JourneyMap label="Your journey" stops={more} current="istanbul" testID="map" />);
    const topOf = (said: string) => StyleSheet.flatten(getByLabelText(said).parent!.props.style).top as number;
    const fitTo = (width: number) => fireEvent(getByTestId('map').children[0] as never, 'layout', { nativeEvent: { layout: { x: 0, y: 0, width, height: 400 } } });
    await fitTo(390);
    const phone = topOf('Cairo, later on the road');
    await fitTo(1100);
    expect(topOf('Cairo, later on the road')).toBeLessThan(phone);
    // 3 + 2: beşinci şehir ikinci sırada, dördüncünün solundadır.
    expect(topOf('Van, later on the road')).toBeGreaterThan(topOf('Istanbul, you are here'));
  });
});
