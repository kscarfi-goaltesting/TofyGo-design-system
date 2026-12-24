import { userEvent } from '@testing-library/react-native';
import { useAnswerFlow } from '@tofygo/core';
import { render } from '../../test/render.tsx';
import { FeedbackBar } from '../FeedbackBar/FeedbackBar.tsx';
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
  it('dokunuş cevaptır; doğru şık işaretlenir ve sonuç söylenir', async () => {
    const { getByRole, getByText, onSound } = await render(<Question />);
    await user.press(getByRole('radio', { name: 'a cat' }));
    expect(getByRole('radio', { name: /a cat/ })).toBeChecked();
    expect(getByText('Yes! That’s the one.')).toBeOnTheScreen();
    expect(onSound).toHaveBeenCalledWith('correct');
  });

  it('ilk yanlışta doğru şık açılmaz, denenmiş şık bir daha seçilmez', async () => {
    const { getByRole, getByText } = await render(<Question />);
    await user.press(getByRole('radio', { name: 'a dog' }));
    expect(getByText('Not yet. Listen once more.')).toBeOnTheScreen();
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
});
