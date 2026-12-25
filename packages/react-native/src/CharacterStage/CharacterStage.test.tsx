import { hasCharacter } from '@ds/brand';
import { enMessages } from '@ds/core';
import { act, fireEvent, userEvent, waitFor } from '@testing-library/react-native';
import { AppState, type AppStateStatus } from 'react-native';
import { render } from '../../test/render.tsx';
import { CharacterStage } from './CharacterStage.tsx';

const user = userEvent.setup();
const hidden = { includeHiddenElements: true };

// Maskotu olmayan markada sahne boştur; onu internal/bare-brand.test.tsx denetler.
(hasCharacter ? describe : describe.skip)('CharacterStage', () => {
  it('hareketi bir kez oynar, bitince haber verir', async () => {
    const onEnd = jest.fn();
    const { getByTestId } = await render(<CharacterStage motion="hello" onEnd={onEnd} />);
    expect(getByTestId('lottie', hidden).props.loop).toBe(false);
    await fireEvent(getByTestId('lottie', hidden), 'animationFinish', false);
    expect(onEnd.mock.calls).toEqual([['hello']]);
  });

  it('azaltılmış harekette oynamaz ama uygulamayı bekletmez', async () => {
    const onEnd = jest.fn();
    const { queryByTestId, onSound } = await render(<CharacterStage motion="jump" onEnd={onEnd} />, { motion: 'reduce' });
    expect(queryByTestId('lottie', hidden)).toBeNull();
    await waitFor(() => expect(onEnd.mock.calls).toEqual([['jump']]));
    expect(onSound).not.toHaveBeenCalled();
  });

  it('karaktere dokununca selam verir', async () => {
    const onEnd = jest.fn();
    const { getByRole, getByTestId } = await render(<CharacterStage motion="breathe" interactive onEnd={onEnd} />);
    await user.press(getByRole('button', { name: enMessages.CharacterStage.greet }));
    await fireEvent(getByTestId('lottie', hidden), 'animationFinish', false);
    expect(onEnd).toHaveBeenCalledWith('hello');
  });

  it('uygulama arkada kalınca durur, dönünce sürer', async () => {
    let send: (state: AppStateStatus) => void = () => {};
    jest.mocked(AppState.addEventListener).mockImplementationOnce((_name, handler) => {
      send = handler as typeof send;
      return { remove() {} } as never;
    });
    const { queryByTestId } = await render(<CharacterStage motion="listen" />);
    expect(queryByTestId('lottie', hidden)).toBeTruthy();
    await act(async () => send('background'));
    expect(queryByTestId('lottie', hidden)).toBeNull();
    await act(async () => send('active'));
    expect(queryByTestId('lottie', hidden)).toBeTruthy();
  });

  it('önce hareketi oynar, sonra pozunda kalır', async () => {
    const { getByTestId, queryByTestId, getByRole } = await render(<CharacterStage motion="hello" pose="passport" size="xl" />);
    expect(getByRole('img').props['aria-label']).toBe(enMessages.CharacterStage.passport);
    await fireEvent(getByTestId('lottie', hidden), 'animationFinish', false);
    expect(queryByTestId('lottie', hidden)).toBeNull();
  });

  it('hareketsiz verilen poz baştan durur', async () => {
    const { queryByTestId, getByRole } = await render(<CharacterStage pose="suitcase" />);
    expect(queryByTestId('lottie', hidden)).toBeNull();
    expect(getByRole('img').props['aria-label']).toBe(enMessages.CharacterStage.suitcase);
  });

  it('duruşunu anlatır; süs olunca okuyucu atlar', async () => {
    const { getByRole, getByTestId, update } = await render(<CharacterStage motion="rest" paused testID="character" />);
    expect(getByRole('img').props['aria-label']).toBe(enMessages.CharacterStage.rest);
    await update(<CharacterStage motion="rest" paused alt="" testID="character" />);
    expect(getByTestId('character', hidden)).toHaveProp('aria-hidden', true);
  });
});
