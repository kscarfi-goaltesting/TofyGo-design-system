import { Dimensions, StyleSheet } from 'react-native';
import { fireEvent, userEvent } from '@testing-library/react-native';
import { wordNames } from '@ds/art';
import { useAnswerFlow } from '@ds/core';
import { getTokens } from '@ds/tokens/native';
import { render } from '../../test/render.tsx';
import { FeedbackBar } from '../FeedbackBar/FeedbackBar.tsx';
import { Grid } from '../Grid/Grid.tsx';
import { AnswerGroup } from './AnswerGroup.tsx';

const user = userEvent.setup();
const options = [
  { value: 'cat', label: 'a cat' },
  { value: 'dog', label: 'a dog' },
  { value: 'bird', label: 'a bird' },
];

function Question({ onNext }: { onNext?: () => void }) {
  const flow = useAnswerFlow({ answer: 'cat', hasHint: true });
  return (
    <>
      <AnswerGroup label="Which one says meow?" options={options} flow={flow} answer="cat" />
      <FeedbackBar
        kind={flow.feedback}
        playKey={flow.attempts}
        onAction={() => {
          flow.proceed();
          onNext?.();
        }}
      />
    </>
  );
}

describe('AnswerGroup', () => {
  (wordNames.length ? it : it.skip)('kalan yeri dolduran çizimli şıklarda çizim kutusu kadardır, 48 pikselin altına inmez; yatay telefonda kelimenin yanına geçer', async () => {
    const { pictureLeast, pictureWide } = getTokens().answerOption;
    const window = jest.spyOn(Dimensions, 'get').mockReturnValue({ width: 390, height: 844, scale: 3, fontScale: 1 });
    const things = [{ value: 'hat', label: 'hat', word: 'hat' }] as const;
    const group = <AnswerGroup label="What do you need?" layout="grid" size="fill" options={things} answer="hat" testID="group" />;
    const { getByRole, getByTestId, unmount } = await render(group);
    const parts = () => getByRole('radio').queryAll((node) => typeof node.type === 'string');
    const picture = () => StyleSheet.flatten(parts().find(({ props }) => props.source)!.props.style) as { width: number; height: number };
    const place = () => parts().find(({ props }) => (StyleSheet.flatten(props.style) as { minHeight?: number } | undefined)?.minHeight === pictureLeast)!;
    expect(getByTestId('group')).toHaveStyle({ flexGrow: 1 });
    for (const [width, height, size] of [[131, 48, pictureLeast], [131, 97, 97], [131, 180, 131], [400, 400, pictureWide]] as const) {
      await fireEvent(place(), 'layout', { nativeEvent: { layout: { x: 0, y: 0, width, height } } });
      expect(picture()).toMatchObject({ width: size, height: size });
    }
    // Dikey dizilişte çizim üstte, yatay telefonda solda.
    expect(getByRole('radio')).toHaveStyle({ flexDirection: 'column' });
    await unmount();
    window.mockReturnValue({ width: 844, height: 390, scale: 3, fontScale: 1 });
    const landscape = await render(group);
    expect(landscape.getByRole('radio')).toHaveStyle({ flexDirection: 'row' });
    expect(landscape.container.queryAll(({ props }) => props.source)[0]).toHaveStyle({ width: pictureLeast, height: pictureLeast });
    window.mockRestore();
  });

  it('ızgaranın gözünde bütün eni kaplar: şıklar yazıları kadar daralmaz', async () => {
    const { getByLabelText, getByRole } = await render(
      <Grid maxColumns={2} itemWidth="sm">
        <AnswerGroup label="Which one says meow?" options={options} answer="cat" />
      </Grid>,
    );
    expect(getByLabelText('Which one says meow?')).toHaveStyle({ flex: 1, minWidth: 0 });
    // Gözün kuralı şıklara geçmez: geçerse alt alta boyları eşitlenir, uzun yazılı şık sıkışır.
    expect(getByRole('radio', { name: 'a cat' })).not.toHaveStyle({ flex: 1 });
  });

  it('dokunuş cevaptır; doğru şık işaretlenir ve sonuç söylenir', async () => {
    const { getByRole, getByLabelText, play } = await render(<Question />);
    await user.press(getByRole('radio', { name: 'a cat' }));
    expect(getByRole('radio', { name: /a cat/ })).toBeChecked();
    expect(getByLabelText('Yes! That’s the one.')).toBeOnTheScreen();
    expect(play).toHaveBeenCalledWith('correct');
  });

  it('ilk yanlışta doğru şık açılmaz, denenmiş şık bir daha seçilmez', async () => {
    const { getByRole, getByLabelText } = await render(<Question />);
    await user.press(getByRole('radio', { name: 'a dog' }));
    expect(getByLabelText('Not yet. Listen once more.')).toBeOnTheScreen();
    expect(getByRole('radio', { name: 'a cat' })).not.toBeChecked();
    expect(getByRole('radio', { name: /a dog/ })).toBeDisabled();
    expect(getByRole('radio', { name: 'a bird' })).toBeEnabled();
  });

  it('buton ilk andan çalışır, hareket beklenmez', async () => {
    const onNext = jest.fn();
    const { getByRole } = await render(<Question onNext={onNext} />);
    await user.press(getByRole('radio', { name: 'a cat' }));
    await user.press(getByRole('button', { name: 'Next' }));
    expect(onNext).toHaveBeenCalledTimes(1);
  });

  it('soru kendi dilini taşır; büyük yazıda ızgara tek sütuna iner', async () => {
    const size = jest.spyOn(Dimensions, 'get');
    const widths: unknown[] = [];
    for (const fontScale of [1, 2]) {
      size.mockReturnValue({ width: 390, height: 844, scale: 3, fontScale });
      const { getByRole, getByLabelText, unmount } = await render(<AnswerGroup label="Which one says meow?" options={options} answer="cat" layout="grid" />);
      const group = getByLabelText('Which one says meow?');
      expect(group.props.accessibilityLanguage).toBe('en');
      await fireEvent(group, 'layout', { nativeEvent: { layout: { x: 0, y: 0, width: 342, height: 400 } } });
      widths.push(StyleSheet.flatten(getByRole('radio', { name: 'a cat' }).props.style).width);
      await unmount();
    }
    expect(widths).toEqual([163, 342]);
    size.mockRestore();
  });

  (wordNames.length ? it : it.skip)('dört kart ikişer durur, geniş kapta tek sıra olur; çizim kartla birlikte büyür', async () => {
    const window = jest.spyOn(Dimensions, 'get').mockReturnValue({ width: 1280, height: 800, scale: 2, fontScale: 1 });
    const four = (['apple', 'ball', 'bus', 'hat'] as const).map((word) => ({ value: word, label: word, word }));
    const seen: unknown[] = [];
    for (const [width, choices] of [[342, four], [680, four], [680, four.slice(0, 3)], [1232, four]] as const) {
      const { getByRole, getByLabelText, unmount } = await render(<AnswerGroup label="Which one can you eat?" options={choices} answer="apple" layout="grid" />);
      await fireEvent(getByLabelText('Which one can you eat?'), 'layout', { nativeEvent: { layout: { x: 0, y: 0, width, height: 400 } } });
      const card = getByRole('radio', { name: 'apple' });
      const art = JSON.stringify(card.toJSON()).match(/"maxWidth":"100%"[^}]*"height":(\d+)|"height":(\d+),"maxWidth":"100%"/);
      seen.push([Math.round(width / (StyleSheet.flatten(card.props.style).width as number)), Number(art?.[1] ?? art?.[2])]);
      await unmount();
    }
    expect(seen).toEqual([
      [2, 96],
      [2, 160],
      [3, 110],
      [4, 158],
    ]);
    window.mockRestore();
  });
});
