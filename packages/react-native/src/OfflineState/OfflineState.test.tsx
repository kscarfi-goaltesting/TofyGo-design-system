import { userEvent } from '@testing-library/react-native';
import { AccessibilityInfo } from 'react-native';
import { offlineStateSizes } from '@ds/core';
import { GamepadIcon, WifiOffIcon } from '@ds/icons';
import { render } from '../../test/render.tsx';
import { styleOf } from '../../test/style-of.ts';
import { OfflineState } from './OfflineState.tsx';

const user = userEvent.setup();

describe('OfflineState', () => {
  it.each(offlineStateSizes)('%s boyunda ne olduğunu yazar, buton yeniden dener', async (size) => {
    const onRetry = jest.fn();
    const screen = await render(<OfflineState size={size} description="Your stamps are still here." onRetry={onRetry} />);
    expect(screen.getByRole('heading', { name: 'No internet right now.' })).toBeOnTheScreen();
    expect(screen.getByText('Your stamps are still here.')).toBeOnTheScreen();
    await user.press(screen.getByRole('button', { name: 'Try again' }));
    expect(onRetry).toHaveBeenCalledTimes(1);
  });

  it('tam ekranda payı ekran verir, kartta boş durumun kendisi', async () => {
    const pad = async (size: (typeof offlineStateSizes)[number]) => {
      const screen = await render(<OfflineState size={size} onRetry={() => {}} />);
      let up = screen.getByRole('heading').parent;
      const pads = [];
      while (up && up !== screen.container) {
        pads.push(styleOf(up).paddingVertical);
        up = up.parent;
      }
      await screen.unmount();
      return pads.filter((value) => value !== undefined);
    };
    expect(await pad('full')).toEqual([]);
    expect(await pad('md')).toEqual([expect.any(Number)]);
  });

  it('sorun internet değilse verilen ikonu taşır', async () => {
    const paths = async (icon?: typeof GamepadIcon) => {
      const screen = await render(<OfflineState title="This game did not open." {...(icon && { icon })} onRetry={() => {}} />);
      const drawn = screen.container.queryAll((node) => typeof node.props.d === 'string').map((node) => node.props.d);
      await screen.unmount();
      return drawn;
    };
    const net = await paths();
    expect(net.length).toBeGreaterThan(0);
    expect(await paths(WifiOffIcon)).toEqual(net);
    expect(await paths(GamepadIcon)).not.toEqual(net);
  });

  it('denerken ikinci dokunuşu saymaz; deneme sonuçsuz bitince cümle yeniden söylenir', async () => {
    const say = jest.spyOn(AccessibilityInfo, 'announceForAccessibilityWithOptions').mockImplementation(() => {});
    say.mockClear();
    const onRetry = jest.fn();
    const screen = await render(<OfflineState onRetry={onRetry} />);
    await screen.update(<OfflineState onRetry={onRetry} retrying />);
    const button = screen.getByRole('button', { name: 'Looking…' });
    expect(button).toBeBusy();
    await user.press(button);
    expect(onRetry).not.toHaveBeenCalled();
    await screen.update(<OfflineState onRetry={onRetry} />);
    expect(say.mock.calls.map(([text]) => text)).toEqual(['No internet right now.', 'Looking…', 'No internet right now.']);
    say.mockRestore();
  });
});
