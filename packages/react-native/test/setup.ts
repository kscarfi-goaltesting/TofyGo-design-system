import 'react-native-gesture-handler/jestSetup';
import { setUpTests } from 'react-native-reanimated';

setUpTests();
jest.mock('lottie-react-native', () => {
  const { View } = jest.requireActual<typeof import('react-native')>('react-native');
  // Testte hareket hemen yüklenir; bitişini test kendisi çağırır.
  const Lottie = ({ source: _source, autoPlay: _autoPlay, onAnimationLoaded, onAnimationFinish, loop, ...rest }: Record<string, unknown>) => {
    const React = jest.requireActual<typeof import('react')>('react');
    // eslint-disable-next-line react-hooks/exhaustive-deps -- gerçek Lottie de yalnızca ilk yüklemede haber verir
    React.useEffect(() => (onAnimationLoaded as (() => void) | undefined)?.(), []);
    return React.createElement(View, { ...rest, testID: 'lottie', loop, onAnimationFinish } as object);
  };
  return { __esModule: true, default: Lottie };
});
