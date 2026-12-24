import { act, fireEvent, userEvent, waitFor } from '@testing-library/react-native';
import { AppState, type AppStateStatus } from 'react-native';
import { render } from '../../test/render.tsx';
import { TofyStage } from './TofyStage.tsx';

const user = userEvent.setup();
const hidden = { includeHiddenElements: true };

describe('TofyStage', () => {
  it('hareketi bir kez oynar, bitince haber verir', async () => {
    const onEnd = jest.fn();
    const { getByTestId } = await render(<TofyStage motion="hello" onEnd={onEnd} />);
    expect(getByTestId('lottie', hidden).props.loop).toBe(false);
    await fireEvent(getByTestId('lottie', hidden), 'animationFinish', false);
    expect(onEnd.mock.calls).toEqual([['hello']]);
  });

  it('azaltılmış harekette oynamaz ama uygulamayı bekletmez', async () => {
    const onEnd = jest.fn();
    const { queryByTestId, onSound } = await render(<TofyStage motion="jump" onEnd={onEnd} />, { motion: 'reduce' });
    expect(queryByTestId('lottie', hidden)).toBeNull();
    await waitFor(() => expect(onEnd.mock.calls).toEqual([['jump']]));
    expect(onSound).not.toHaveBeenCalled();
  });

  it('Tofy’ye dokununca selam verir', async () => {
    const onEnd = jest.fn();
    const { getByRole, getByTestId } = await render(<TofyStage motion="breathe" interactive onEnd={onEnd} />);
    await user.press(getByRole('button', { name: 'Say hi to Tofy' }));
    await fireEvent(getByTestId('lottie', hidden), 'animationFinish', false);
    expect(onEnd).toHaveBeenCalledWith('hello');
  });

  it('uygulama arkada kalınca durur, dönünce sürer', async () => {
    let send: (state: AppStateStatus) => void = () => {};
    jest.mocked(AppState.addEventListener).mockImplementationOnce((_name, handler) => {
      send = handler as typeof send;
      return { remove() {} } as never;
    });
    const { queryByTestId } = await render(<TofyStage motion="listen" />);
    expect(queryByTestId('lottie', hidden)).toBeTruthy();
    await act(async () => send('background'));
    expect(queryByTestId('lottie', hidden)).toBeNull();
    await act(async () => send('active'));
    expect(queryByTestId('lottie', hidden)).toBeTruthy();
  });

  it('önce hareketi oynar, sonra pozunda kalır', async () => {
    const { getByTestId, queryByTestId, getByRole } = await render(<TofyStage motion="hello" pose="passport" size="xl" />);
    expect(getByRole('img').props['aria-label']).toBe('Tofy holds out a purple passport.');
    await fireEvent(getByTestId('lottie', hidden), 'animationFinish', false);
    expect(queryByTestId('lottie', hidden)).toBeNull();
  });

  it('hareketsiz verilen poz baştan durur', async () => {
    const { queryByTestId, getByRole } = await render(<TofyStage pose="map" />);
    expect(queryByTestId('lottie', hidden)).toBeNull();
    expect(getByRole('img').props['aria-label']).toBe('Tofy looks at a map.');
  });

  it('duruşunu anlatır; süs olunca okuyucu atlar', async () => {
    const { getByRole, getByTestId, update } = await render(<TofyStage motion="rest" paused testID="tofy" />);
    expect(getByRole('img').props['aria-label']).toMatch(/Tofy/);
    await update(<TofyStage motion="rest" paused alt="" testID="tofy" />);
    expect(getByTestId('tofy', hidden)).toHaveProp('aria-hidden', true);
  });
});
