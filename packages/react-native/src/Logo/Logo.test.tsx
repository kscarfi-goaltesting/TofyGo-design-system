import { fireEvent } from '@testing-library/react-native';
import { render } from '../../test/render.tsx';
import { Surface } from '../Surface/Surface.tsx';
import { Logo } from './Logo.tsx';

const nodes = (screen: Awaited<ReturnType<typeof render>>, type: string) => screen.container.queryAll((node) => node.type === type);
const fills = (screen: Awaited<ReturnType<typeof render>>) => nodes(screen, 'RNSVGPath').map((node) => (node.props.fill as { payload: number }).payload >>> 0);

describe('Logo', () => {
  it('adıyla okunur, yanında ad yazıyorsa susar', async () => {
    const screen = await render(<Logo />);
    expect(screen.getByRole('img', { name: 'TofyGo' })).toBeOnTheScreen();
    await screen.update(<Logo decorative />);
    expect(screen.queryByRole('img')).toBeNull();
  });

  it('rengi yüzeye göre marka dosyasındaki sürümle aynıdır', async () => {
    const screen = await render(<Logo />);
    expect(fills(screen)).toEqual([0xff3a2462, 0xff8350da]);
    await screen.update(
      <Surface tone="dusk">
        <Logo />
      </Surface>,
    );
    expect(fills(screen)).toEqual([0xff3a2462, 0xff3a2462]);
    await screen.update(
      <Surface tone="night">
        <Logo />
      </Surface>,
    );
    expect(fills(screen)).toEqual([0xffffffff, 0xffb596e9]);
  });

  it('simge yalnızca istenince çizilir, tek renkte çizilmez', async () => {
    const screen = await render(<Logo kind="stacked" />);
    expect(nodes(screen, 'Image')).toHaveLength(1);
    await screen.update(<Logo kind="stacked" mono />);
    expect(nodes(screen, 'Image')).toHaveLength(0);
  });

  it('64 noktadan dar yerde kendiliğinden uygulama simgesine geçer, yer açılınca yazı döner', async () => {
    const screen = await render(<Logo testID="logo" />);
    const lay = (width: number) => fireEvent(screen.getByTestId('logo'), 'layout', { nativeEvent: { layout: { width, height: 32 } } });
    await lay(56);
    expect(nodes(screen, 'Image')).toHaveLength(1);
    expect(fills(screen)).toEqual([]);
    await lay(64);
    expect(nodes(screen, 'Image')).toHaveLength(0);
  });
});
