import { brand, logoShape } from '@ds/brand';
import { fireEvent } from '@testing-library/react-native';
import { processColor } from 'react-native';
import { brandFolder } from '../../test/brand-folder.ts';
import { render } from '../../test/render.tsx';
import { Surface } from '../Surface/Surface.tsx';
import { Logo } from './Logo.tsx';

/** Markanın logo dosyası: hangi zeminde hangi sürüm durur, sürümün renkleri ne. */
const file = jest.requireActual<{ colors: Record<string, string[]>; forSurface: Record<string, string>; fillRule?: string }>(`${brandFolder}/logo/logo.json`);
/** Yüzeydeki sürümün renkleri. Tek parçalı logoda ikinci renk kullanılmaz. */
const colorsOn = (surface: string) => file.colors[file.forSurface[surface]!]!.slice(0, logoShape.letters.second ? 2 : 1).map((color) => Number(processColor(color)) >>> 0);

const nodes = (screen: Awaited<ReturnType<typeof render>>, type: string) => screen.container.queryAll((node) => node.type === type);
const fills = (screen: Awaited<ReturnType<typeof render>>) => nodes(screen, 'RNSVGPath').map((node) => (node.props.fill as { payload: number }).payload >>> 0);

describe('Logo', () => {
  it('adıyla okunur, yanında ad yazıyorsa susar', async () => {
    const screen = await render(<Logo />);
    expect(screen.getByRole('img', { name: brand.name })).toBeOnTheScreen();
    await screen.update(<Logo decorative />);
    expect(screen.queryByRole('img')).toBeNull();
  });

  it('rengi yüzeye göre marka dosyasındaki sürümle aynıdır', async () => {
    const screen = await render(<Logo />);
    expect(fills(screen)).toEqual(colorsOn('default'));
    for (const tone of ['page', 'record', 'welcome', 'accent', 'success', 'play', 'finale'] as const) {
      await screen.update(
        <Surface tone={tone}>
          <Logo />
        </Surface>,
      );
      expect([tone, fills(screen)]).toEqual([tone, colorsOn(tone)]);
    }
  });

  it('harflerin içi marka dosyasının dediği gibi boş kalır', async () => {
    const screen = await render(<Logo />);
    // react-native-svg kuralı sayıyla yazar: 0 `evenodd`, 1 `nonzero`. Verilmeyen kural `nonzero` sayılır.
    expect(new Set(nodes(screen, 'RNSVGPath').map((node) => node.props.fillRule ?? 1))).toEqual(new Set([file.fillRule === 'evenodd' ? 0 : 1]));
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
