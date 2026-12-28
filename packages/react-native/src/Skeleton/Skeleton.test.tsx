import { act } from '@testing-library/react-native';
import { render } from '../../test/render.tsx';
import { styleOf } from '../../test/style-of.ts';
import { Stack } from '../Stack/Stack.tsx';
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

  it('yan yana dizide profil resmi ve buton kendi eninde durur, kalan yer yazınındır', async () => {
    const screen = await render(
      <Stack direction="horizontal">
        <Skeleton kind="avatar" testID="avatar" />
        <Skeleton kind="heading" testID="heading" />
        <Skeleton kind="button" testID="button" />
      </Stack>,
    );
    const [avatar, heading, button] = ['avatar', 'heading', 'button'].map((id) => styleOf(screen.getByTestId(id, { includeHiddenElements: true })));
    expect([avatar!.flexGrow, avatar!.flexShrink, button!.flexGrow, button!.flexShrink]).toEqual([undefined, 0, undefined, 0]);
    expect(heading!.flexGrow).toBe(1);
  });

  it('adı verilmeyen ekran okuyucudan gizlenir', async () => {
    const screen = await render(<Skeleton kind="row" count={2} testID="rows" />);
    expect(screen.getByTestId('rows', { includeHiddenElements: true })).toHaveProp('aria-hidden', true);
  });
});
