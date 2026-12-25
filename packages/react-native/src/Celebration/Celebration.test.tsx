import { enMessages } from '@ds/core';
import { act, fireEvent, userEvent } from '@testing-library/react-native';
import { AccessibilityInfo } from 'react-native';
import { render } from '../../test/render.tsx';
import { Celebration } from './Celebration.tsx';

/** Ekranın bir yerine dokunur: sahne son karesine gider. */
const skip = (element: Parameters<typeof fireEvent>[0]) => fireEvent(element, 'startShouldSetResponderCapture');
const wait = (ms: number) => act(async () => new Promise((done) => setTimeout(done, ms)));

describe('Celebration', () => {
  it('buton ilk andan çalışır, her şey baştan okunur', async () => {
    const onAction = jest.fn();
    const { getByRole, getByText, getByLabelText } = await render(<Celebration kind="task" title="Task done!" stars={3} ink={2} onAction={onAction} />);
    expect(getByRole('heading', { name: 'Task done!' })).toBeOnTheScreen();
    expect(getByText('2 more ink drops')).toBeOnTheScreen();
    expect(getByLabelText(/^3 .*star/i)).toBeOnTheScreen();
    await userEvent.press(getByRole('button', { name: 'Continue' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });

  it('anlar sırayla gelir, sonunda hepsi görünür', async () => {
    const { getByText } = await render(<Celebration kind="task" title="Task done!" stars={1} ink={2} onAction={() => {}} />);
    expect(getByText('Task done!')).not.toBeVisible();
    await wait(1000);
    expect(getByText('Task done!')).toBeVisible();
    expect(getByText('2 more ink drops')).toBeVisible();
  });

  it('okuyucunun imleci başlığa ancak başlık görününce geçer', async () => {
    const focus = jest.spyOn(AccessibilityInfo, 'sendAccessibilityEvent').mockImplementation(() => {});
    const { getByText } = await render(<Celebration kind="task" title="Task done!" stars={3} onAction={() => {}} />);
    await wait(200);
    expect(getByText('Task done!')).not.toBeVisible();
    expect(focus).not.toHaveBeenCalled();
    await wait(1500);
    expect(getByText('Task done!')).toBeVisible();
    await wait(250);
    expect(focus.mock.calls.map(([, event]) => event)).toEqual(['focus']);
    focus.mockRestore();
  });

  it('sonunda karakter şehrin eşyasıyla durur; eşyası çizilmemiş şehirde sevinen karesiyle', async () => {
    const { getByLabelText, queryByLabelText, getByText, update } = await render(<Celebration kind="city" city="tokyo" title="We were here!" onAction={() => {}} />);
    const { tokyo, correct } = enMessages.CharacterStage;
    expect(queryByLabelText(tokyo)).toBeNull();
    await skip(getByText('We were here!'));
    expect(getByLabelText(tokyo)).toBeOnTheScreen();
    await update(<Celebration kind="city" city="cairo" title="We were here!" onAction={() => {}} />);
    await skip(getByText('We were here!'));
    expect(getByLabelText(correct)).toBeOnTheScreen();
  });

  it('şehirde damga vardır, yıldız yoktur', async () => {
    const { getByLabelText, queryByLabelText, getByRole } = await render(<Celebration kind="city" city="london" title="We were here!" actionLabel="Next city" onAction={() => {}} />);
    expect(getByLabelText(/London/)).toBeOnTheScreen();
    expect(queryByLabelText(/star/i)).toBeNull();
    expect(getByRole('button', { name: 'Next city' })).toBeOnTheScreen();
  });
});
