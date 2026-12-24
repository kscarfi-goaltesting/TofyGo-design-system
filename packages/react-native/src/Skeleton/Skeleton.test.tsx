import { act } from '@testing-library/react-native';
import { render } from '../../test/render.tsx';
import { Skeleton } from './Skeleton.tsx';

describe('Skeleton', () => {
  it('bir saniye susar, sonra adını söyler', async () => {
    jest.useFakeTimers();
    const screen = await render(<Skeleton label="Loading reports" />);
    expect(screen.queryByLabelText('Loading reports')).toBeNull();
    await act(() => jest.advanceTimersByTime(1000));
    expect(screen.getByLabelText('Loading reports')).toHaveProp('aria-live', 'polite');
    jest.useRealTimers();
  });

  it('satırın boyunu yazının kendisi verir: telefonun yazı ayarıyla büyür', async () => {
    const screen = await render(<Skeleton count={2} />);
    const lines = screen.getAllByText(' ', { includeHiddenElements: true });
    expect(lines).toHaveLength(2);
    expect(lines[0]).toHaveStyle({ fontSize: 18, lineHeight: 27 });
  });

  it('adı verilmeyen ekran okuyucudan gizlenir', async () => {
    const screen = await render(<Skeleton shape="row" count={2} testID="rows" />);
    expect(screen.getByTestId('rows', { includeHiddenElements: true })).toHaveProp('aria-hidden', true);
  });
});
