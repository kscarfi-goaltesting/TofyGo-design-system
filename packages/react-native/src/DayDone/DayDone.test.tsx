import { enMessages } from '@ds/core';
import { userEvent } from '@testing-library/react-native';
import { render } from '../../test/render.tsx';
import { DayDone } from './DayDone.tsx';

const user = userEvent.setup();

describe('DayDone', () => {
  it('günün bittiğini söyler, tek butonu kapatır', async () => {
    const onClose = jest.fn();
    const screen = await render(<DayDone onClose={onClose} description="Istanbul is in your passport." />);
    expect(screen.getByRole('heading', { name: 'That’s all for today!' })).toBeOnTheScreen();
    expect(screen.getByText('Istanbul is in your passport.')).toBeOnTheScreen();
    expect(screen.getAllByRole('button')).toHaveLength(1);
    await user.press(screen.getByRole('button', { name: enMessages.DayDone.action }));
    expect(onClose).toHaveBeenCalledTimes(1);
    expect(screen.onSound).toHaveBeenCalledWith('button');
  });

  it('mola aynı ekranla önerilir, yazılar değiştirilebilir', async () => {
    const screen = await render(<DayDone reason="break" onClose={() => {}} />);
    expect(screen.getByRole('heading', { name: 'Time for a break.' })).toBeOnTheScreen();
    await screen.update(<DayDone reason="break" title="Look out of the window." actionLabel="See you" onClose={() => {}} />);
    expect(screen.getByRole('heading', { name: 'Look out of the window.' })).toBeOnTheScreen();
    expect(screen.getByRole('button', { name: 'See you' })).toBeOnTheScreen();
  });
});
