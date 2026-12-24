import { act } from '@testing-library/react-native';
import { render } from '../../test/render.tsx';
import { Spinner } from './Spinner.tsx';

describe('Spinner', () => {
  afterEach(() => jest.useRealTimers());

  it('ilk saniye boştur, sonra belirir ve ne beklendiğini söyler', async () => {
    jest.useFakeTimers();
    const { getByLabelText, queryByLabelText } = await render(<Spinner label="Packing…" />);
    expect(queryByLabelText('Packing…')).toBeNull();
    await act(async () => jest.advanceTimersByTime(1000));
    expect(getByLabelText('Packing…')).toHaveProp('role', 'progressbar');
    expect(getByLabelText('Packing…')).toHaveProp('aria-live', 'polite');
  });

  it('yanında yazısı varsa okuyucu göstergeyi atlar', async () => {
    const { getByTestId } = await render(<Spinner delayed={false} label="" testID="spinner" />);
    expect(getByTestId('spinner', { includeHiddenElements: true })).toHaveProp('aria-hidden', true);
  });
});
