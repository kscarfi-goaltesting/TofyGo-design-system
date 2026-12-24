import { userEvent } from '@testing-library/react-native';
import { messageTones } from '@tofygo/core';
import { AccessibilityInfo, Text } from 'react-native';
import { render } from '../../test/render.tsx';
import { Button } from '../Button/Button.tsx';
import { Alert } from './Alert.tsx';

const user = userEvent.setup();
const said = () => [...jest.mocked(AccessibilityInfo.announceForAccessibilityWithOptions).mock.calls, ...jest.mocked(AccessibilityInfo.announceForAccessibility).mock.calls].map(([text]) => text);

beforeEach(() => {
  jest.spyOn(AccessibilityInfo, 'announceForAccessibilityWithOptions').mockClear();
  jest.spyOn(AccessibilityInfo, 'announceForAccessibility').mockClear();
});

describe('Alert', () => {
  it('ne tür bir haber olduğunu renkle değil kelimeyle de söyler', async () => {
    const words = { info: 'Note', correct: 'Done', 'not-yet': 'Not yet', critical: 'Important' };
    const { getByLabelText } = await render(
      <>
        {messageTones.map((tone) => (
          <Alert key={tone} tone={tone} title="Report saved" />
        ))}
      </>,
    );
    for (const tone of messageTones) expect(getByLabelText(`${words[tone]}: Report saved`)).toBeOnTheScreen();
  });

  it('sayfayla birlikte gelen bilgi ayrıca duyurulmaz', async () => {
    await render(<Alert title="New words are ready">Open your notebook to see them.</Alert>);
    expect(said()).toEqual([]);
  });

  it('sonradan gelen bilgi başlığı ve açıklamasıyla bir kez duyurulur', async () => {
    const alert = (
      <Alert live tone="correct" title="Saved to your notebook">
        You have {12} words.
      </Alert>
    );
    const { update } = await render(alert);
    await update(alert);
    expect(said()).toEqual(['Done: Saved to your notebook. You have 12 words.']);
  });

  it('açıklama düz yazı da olabilir, hazır parça da', async () => {
    const { getByText } = await render(
      <>
        <Alert title="First">Plain words</Alert>
        <Alert title="Second">
          <Text>Ready part</Text>
        </Alert>
      </>,
    );
    expect(getByText('Plain words')).toBeOnTheScreen();
    expect(getByText('Ready part')).toBeOnTheScreen();
  });

  it('içindeki eylem basılır', async () => {
    const onPress = jest.fn();
    const { getByRole } = await render(<Alert title="Your microphone is off" action={<Button onPress={onPress}>Try again</Button>} />);
    await user.press(getByRole('button', { name: 'Try again' }));
    expect(onPress).toHaveBeenCalledTimes(1);
  });
});
