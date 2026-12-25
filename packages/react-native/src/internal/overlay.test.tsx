import { act, fireEvent, waitFor } from '@testing-library/react-native';
import { useRef } from 'react';
import { Dimensions, View, type HostInstance } from 'react-native';
import { getTokens } from '@ds/tokens/native';
import { escapeOf } from '../../test/escape-of.ts';
import { render } from '../../test/render.tsx';
import { styleOf } from '../../test/style-of.ts';
import { Dialog } from '../Dialog/Dialog.tsx';
import { Sheet } from '../Sheet/Sheet.tsx';
import { Text } from '../Text/Text.tsx';
import { rememberPress } from './opener.ts';
import { AnchoredLayer, placeBeside } from './overlay.tsx';

const { motion, overlay } = getTokens();
const hidden = { includeHiddenElements: true };
const small = [{ scale: overlay.scale }];
const full = [{ scale: 1 }];
const still = [{ translateX: 0 }, { translateY: 0 }];
const touch = { nativeEvent: { touches: [{}] } };

const forms = [
  ['Dialog', (open: boolean) => <Dialog open={open} onOpenChange={() => {}} title="Class 4B" testID="panel"><Text>Twelve children.</Text></Dialog>, [...still, ...small], [...still, ...full], motion.open],
  ['Sheet', (open: boolean) => <Sheet open={open} onOpenChange={() => {}} title="Class 4B" testID="panel"><Text>Twelve children.</Text></Sheet>, [{ translateY: '100%' }], [{ translateY: '0%' }], motion.sheet],
] as const;

describe('açılan katman', () => {
  describe.each(forms)('%s', (_name, layer, away, home, enter) => {
    it('gelişi de gidişi de aynı geçiştir: yarıda kapanınca bulunduğu yerden döner', async () => {
      const { getByTestId, queryByTestId, update } = await render(layer(true));
      const panel = getByTestId('panel', hidden);
      expect(styleOf(panel)).toMatchObject({ opacity: 1, transform: home, transitionProperty: ['transform', 'opacity'], transitionDuration: [enter.duration, motion.fade.duration] });
      await update(layer(false));
      expect(styleOf(panel)).toMatchObject({ opacity: 0, transform: away, transitionDuration: [motion.close.duration, motion.fade.duration] });
      // Kapanırken yeniden açılan panel aynı paneldir, baştan başlamaz.
      await update(layer(true));
      expect(getByTestId('panel', hidden)).toBe(panel);
      expect(styleOf(panel)).toMatchObject({ opacity: 1, transform: home, transitionDuration: [enter.duration, motion.fade.duration] });
      await update(layer(false));
      await waitFor(() => expect(queryByTestId('panel', hidden)).toBeNull());
    });

    it('içine dokunulan panel beklemeden yerine oturur, dışarıya dokunmak oturtmaz', async () => {
      const { getByTestId, update } = await render(layer(true));
      const panel = getByTestId('panel', hidden);
      expect(styleOf(panel).transitionDuration).toEqual([enter.duration, motion.fade.duration]);
      await act(() => {
        expect(panel.props.onStartShouldSetResponderCapture(touch)).toBe(false);
      });
      expect(styleOf(panel)).toMatchObject({ opacity: 1, transitionDuration: [0, 0] });
      await update(layer(false));
      expect(styleOf(panel)).toMatchObject({ opacity: 0, transitionDuration: [motion.close.duration, motion.fade.duration] });
    });

    it('azaltılmış harekette yol almaz, belirir ve silinir', async () => {
      const { getByTestId, update } = await render(layer(true), { motion: 'reduce' });
      const panel = getByTestId('panel', hidden);
      expect(styleOf(panel)).toMatchObject({ opacity: 1, transform: home });
      await update(layer(false));
      expect(styleOf(panel)).toMatchObject({ opacity: 0, transform: home, transitionDuration: [0, motion.reduced.duration] });
    });
  });

  it('pencere, onu açan basışın yönünden büyür ve oraya döner', async () => {
    const { width } = Dimensions.get('window');
    rememberPress({ isConnected: true, getBoundingClientRect: () => ({ x: width, y: 0, width: 0, height: 0 }) } as unknown as HostInstance, []);
    const { getByTestId, update } = await render(forms[0][1](true));
    await update(forms[0][1](false));
    const [across, down, size] = styleOf(getByTestId('panel', hidden)).transform as [{ translateX: number }, { translateY: number }, object];
    expect(across.translateX).toBeCloseTo((width / 2) * (1 - overlay.scale));
    expect(down.translateY).toBeLessThan(0);
    expect(size).toEqual(small[0]);
  });

  it('bağlı olduğu öğeye bakan kenarından büyür', () => {
    const room = { x: 0, y: 0, width: 400, height: 800 };
    const panel = { width: 200, height: 100 };
    const at = (x: number, y: number) => ({ x, y, width: 40, height: 40 });
    expect(placeBeside(at(180, 100), panel, room, 'bottom', 'center', 8)).toMatchObject({ side: 'bottom', left: 100, origin: [100, 0, 0] });
    // Ekranın kenarına itilen panel yine öğesinden büyür.
    expect(placeBeside(at(0, 100), panel, room, 'bottom', 'center', 8)).toMatchObject({ left: 0, origin: [20, 0, 0] });
    expect(placeBeside(at(180, 740), panel, room, 'bottom', 'center', 8)).toMatchObject({ side: 'top', origin: [100, '100%', 0] });
    expect(placeBeside(at(300, 200), panel, room, 'start', 'center', 8)).toMatchObject({ side: 'start', origin: ['100%', 50, 0] });
    // Bir uca hizalanan liste o uçtan büyür: yazıların başladığı kenar yerinde kalır.
    expect(placeBeside(at(180, 100), panel, room, 'bottom', 'start', 8)).toMatchObject({ left: 180, origin: [0, 0, 0] });
    expect(placeBeside(at(300, 100), panel, room, 'bottom', 'end', 8)).toMatchObject({ left: 140, origin: [200, 0, 0] });
  });

  it('yeri ölçülene kadar kapalı hâliyle bekler, geri hareketi yine kapatır', async () => {
    const onOpenChange = jest.fn();
    const Page = () => {
      const button = useRef<HostInstance>(null);
      return (
        <>
          <View ref={button} />
          <AnchoredLayer stay anchor={{ ref: button, isOpen: true, onOpenChange }} title="Suitcase" width={200} testID="panel">
            <Text>You put your clothes in it.</Text>
          </AnchoredLayer>
        </>
      );
    };
    const { getByTestId, getByText } = await render(<Page />);
    expect(styleOf(getByTestId('panel', hidden))).toMatchObject({ opacity: 0, transform: small });
    await fireEvent(escapeOf(getByText('You put your clothes in it.', hidden)), 'accessibilityEscape');
    expect(onOpenChange).toHaveBeenCalledWith(false);
  });
});
