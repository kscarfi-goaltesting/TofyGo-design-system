import { Dimensions, StyleSheet } from 'react-native';
import { fireEvent, userEvent } from '@testing-library/react-native';
import { wordNames } from '@ds/art';
import { useAnswerFlow } from '@ds/core';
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
