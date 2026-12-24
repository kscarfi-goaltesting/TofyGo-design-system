import { userEvent } from '@testing-library/react-native';
import { StyleSheet } from 'react-native';
import { answerOptionStatuses } from '@tofygo/core';
import { getTokens } from '@tofygo/tokens/native';
import { render } from '../../test/render.tsx';
import { AnswerOption } from './AnswerOption.tsx';

const user = userEvent.setup();

describe('AnswerOption', () => {
  it('dokunuş cevaptır: kendi değerini haber verir', async () => {
    const onChoose = jest.fn();
    const { getByRole, onSound } = await render(<AnswerOption value="apple" label="an apple" onChoose={onChoose} />);
    await user.press(getByRole('radio', { name: 'an apple' }));
    expect(onChoose.mock.calls).toEqual([['apple']]);
    expect(onSound).toHaveBeenCalledWith('select');
  });

  it('koyu temada bekleyen şık koyudur, sonuçlanan şıkkın ışığı yanar', async () => {
    const [light, dark] = [getTokens(), getTokens({ theme: 'dark' })];
    const { getByText } = await render(
      <>
        {answerOptionStatuses.map((status) => (
          <AnswerOption key={status} value={status} label={status} status={status} />
        ))}
      </>,
      { theme: 'dark' },
    );
    const ink = (status: string) => (StyleSheet.flatten(getByText(status).props.style as never) as { color: string }).color;
    for (const status of ['correct', 'not-yet', 'revealed']) expect(ink(status)).toBe(light.text.default);
    for (const status of ['idle', 'selected']) expect(ink(status)).toBe(dark.text.default);
  });

  it('sonucu yalnızca renkle değil, kelimeyle de söyler', async () => {
    const words = { idle: null, selected: 'Checking…', correct: 'Yes', 'not-yet': 'Not yet', revealed: 'This one', disabled: 'Tried' } as const;
    for (const status of answerOptionStatuses) {
      const { queryByText, unmount } = await render(<AnswerOption value="a" label="an apple" status={status} />);
      const word = words[status];
      if (word) expect(queryByText(word)).toBeOnTheScreen();
      await unmount();
    }
  });

  it('sonuçlanmış şık bir daha seçilmez', async () => {
    const onChoose = jest.fn();
    const { getByRole } = await render(<AnswerOption value="a" label="an apple" status="not-yet" onChoose={onChoose} />);
    await user.press(getByRole('radio'));
    expect(onChoose).not.toHaveBeenCalled();
    expect(getByRole('radio')).toBeDisabled();
  });

  it('boylar 56 ve 64 px, yazı kendi dilinde okunur', async () => {
    const { getByTestId, getAllByText } = await render(
      <>
        <AnswerOption testID="lg" value="a" label="an apple" onChoose={() => {}} />
        <AnswerOption testID="xl" size="xl" value="b" label="an apple" onChoose={() => {}} />
      </>,
    );
    expect(getByTestId('lg')).toHaveStyle({ minHeight: 56 });
    expect(getByTestId('xl')).toHaveStyle({ minHeight: 64 });
    expect(getAllByText('an apple')[0]).toHaveProp('accessibilityLanguage', 'en');
  });

  it('sonuç uzun kelimeyi ortadan bölmez: yazının tabanı en uzun kelimesidir, sığmayan sonuç alta iner', async () => {
    const least = async (label: string) => {
      const { getByText, unmount } = await render(<AnswerOption value="a" label={label} status="selected" />);
      const { width, flexShrink } = StyleSheet.flatten(getByText(label).parent!.props.style) as { width: number; flexShrink: number };
      await unmount();
      return { width, flexShrink };
    };
    const [short, long] = [await least('a cat'), await least('two strawberries')];
    expect(short.flexShrink).toBe(0);
    expect(long.width).toBeGreaterThan(short.width * 1.5);
    expect((await least('a cat and a dog and a bird')).width).toBe(short.width);
  });

  it('uygulamanın açtığı cevap seçili sayılmaz, sözü iki dizilişte de okunur', async () => {
    for (const layout of ['list', 'grid'] as const) {
      const { getByRole, unmount } = await render(<AnswerOption value="apple" label="an apple" layout={layout} status="revealed" />);
      expect(getByRole('radio', { name: /an apple.*This one/ })).not.toBeChecked();
      await unmount();
    }
  });
});
