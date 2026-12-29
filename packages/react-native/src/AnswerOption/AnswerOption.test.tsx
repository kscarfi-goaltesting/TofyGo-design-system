import { fireEvent, userEvent } from '@testing-library/react-native';
import { Dimensions, StyleSheet } from 'react-native';
import { wordNames } from '@ds/art';
import { answerOptionStatuses } from '@ds/core';
import { getTokens } from '@ds/tokens/native';
import { render } from '../../test/render.tsx';
import { Grid } from '../Grid/Grid.tsx';
import { AnswerOption } from './AnswerOption.tsx';

const user = userEvent.setup();

describe('AnswerOption', () => {
  it('dokunuş cevaptır: kendi değerini haber verir', async () => {
    const onChoose = jest.fn();
    const { getByRole, play } = await render(<AnswerOption value="apple" label="an apple" onChoose={onChoose} />);
    await user.press(getByRole('radio', { name: 'an apple' }));
    expect(onChoose.mock.calls).toEqual([['apple']]);
    expect(play).toHaveBeenCalledWith('select');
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

  it('boylar 64 ve 72 px, yazı kendi dilinde okunur', async () => {
    const { getByTestId, getAllByText } = await render(
      <>
        <AnswerOption testID="lg" value="a" label="an apple" onChoose={() => {}} />
        <AnswerOption testID="xl" size="xl" value="b" label="an apple" onChoose={() => {}} />
      </>,
    );
    expect(getByTestId('lg')).toHaveStyle({ minHeight: 64 });
    expect(getByTestId('xl')).toHaveStyle({ minHeight: 72 });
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

  (wordNames.length ? it : it.skip)('ızgaranın gözünü doldurur, çizimi kart genişledikçe büyür', async () => {
    const screen = await render(
      <Grid itemWidth="xs" maxColumns={2}>
        <AnswerOption value="apple" label="an apple" word="apple" layout="grid" onChoose={() => {}} />
      </Grid>,
    );
    expect(screen.getByRole('radio')).toHaveStyle({ flex: 1, minWidth: 0 });
    const caption = screen.getByText('an apple').parent!;
    const picture = () => (StyleSheet.flatten(screen.container.queryAll((node) => node.type === 'Image')[0]!.props.style) as { width: number }).width;
    const seen: number[] = [];
    for (const width of [127, 232, 400]) {
      await fireEvent(caption, 'layout', { nativeEvent: { layout: { x: 0, y: 0, width, height: 26 } } });
      seen.push(picture());
    }
    expect(seen).toEqual([96, 139, 160]);
  });

  (wordNames.length ? it : it.skip)('aynı sıradaki çizimler hizalı dursun diye resimli kart üstten başlar, resimsiz kart ortalanır', async () => {
    for (const [word, place] of [['apple', 'flex-start'], [undefined, 'center']] as const) {
      const { getByRole, unmount } = await render(<AnswerOption value="apple" label="an apple" word={word} layout="grid" />);
      expect(getByRole('radio')).toHaveStyle({ justifyContent: place });
      await unmount();
    }
  });

  it('uygulamanın açtığı cevap seçili sayılmaz, sözü iki dizilişte de okunur', async () => {
    for (const layout of ['list', 'grid'] as const) {
      const { getByRole, unmount } = await render(<AnswerOption value="apple" label="an apple" layout={layout} status="revealed" />);
      expect(getByRole('radio', { name: /an apple.*This one/ })).not.toBeChecked();
      await unmount();
    }
  });

  it('kısa ekranda bütün şıklar sığsın diye alçalır; parmak şıkkın biraz dışına da basabilir', async () => {
    const window = jest.spyOn(Dimensions, 'get').mockReturnValue({ width: 360, height: 640, scale: 3, fontScale: 1 });
    const { getByTestId } = await render(<AnswerOption testID="lg" value="a" label="an apple" onChoose={() => {}} />);
    expect(getByTestId('lg')).toHaveStyle({ minHeight: 56 });
    expect(getByTestId('lg').props.hitSlop).toEqual({ top: 4, bottom: 4, left: 4, right: 4 });
    window.mockRestore();
  });
});
