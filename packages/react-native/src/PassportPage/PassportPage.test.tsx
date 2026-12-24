import { fireEvent } from '@testing-library/react-native';
import { render } from '../../test/render.tsx';
import { PassportPage } from './PassportPage.tsx';

const stamps = [
  { city: 'london', stamped: true, note: '24 May' },
  { city: 'istanbul', stamped: true },
  { city: 'tokyo', stamped: false },
] as const;

describe('PassportPage', () => {
  it('sayfanın adını, damga sayısını ve damgaları okur', async () => {
    const { getByRole, getByText, getByLabelText, queryByRole } = await render(<PassportPage title="My passport" stamps={stamps} />);
    expect(getByRole('heading', { name: 'My passport' })).toBeOnTheScreen();
    expect(getByText('2 stamps')).toBeOnTheScreen();
    expect(getByLabelText('London stamp')).toBeOnTheScreen();
    expect(getByLabelText('A space for the Tokyo stamp')).toBeOnTheScreen();
    expect(queryByRole('button')).toBeNull();
  });

  it('basılan damga butondur, boş yer değildir', async () => {
    const press = jest.fn();
    const { getAllByRole, getByRole } = await render(<PassportPage title="My passport" stamps={stamps} onPressStamp={press} />);
    expect(getAllByRole('button')).toHaveLength(2);
    await fireEvent.press(getByRole('button', { name: 'London stamp, 24 May' }));
    expect(press.mock.calls).toEqual([['london']]);
  });

  it('damga yokken ilk şehri sorar', async () => {
    const { getByText } = await render(<PassportPage title="My passport" stamps={[{ city: 'tokyo', stamped: false }]} />);
    expect(getByText('No stamps yet. Where first?')).toBeOnTheScreen();
  });
});
