import { cityNames, type CityName } from '@ds/art';
import { hasCharacter } from '@ds/brand';
import { celebrationMotion, celebrationTimeline, enMessages, isCharacterPose } from '@ds/core';
import { characterMotions } from '@ds/motion';
import { getTokens } from '@ds/tokens/native';
import { act, fireEvent, userEvent } from '@testing-library/react-native';
import { AccessibilityInfo, Dimensions, StyleSheet } from 'react-native';
import { render } from '../../test/render.tsx';
import { Text } from '../Text/Text.tsx';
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
    // Karakterin vuruş anı markanındır: damganın geldiği yer ona göre kayar.
    const motion = celebrationMotion('task');
    await wait(celebrationTimeline(motion, hasCharacter ? characterMotions[motion].cues[0] : undefined, 1).ink + 250);
    expect(getByText('Task done!')).toBeVisible();
    expect(getByText('2 more ink drops')).toBeVisible();
  });

  it('ezgi bir kez istenir, içindeki damga ve karakter ayrıca ses istemez; atlanınca kesilir', async () => {
    const { getByText, play, stop } = await render(<Celebration kind="city" city="london" title="We were here!" onAction={() => {}} />);
    await wait(1200);
    expect(play.mock.calls).toEqual([['city-done']]);
    expect(stop).not.toHaveBeenCalled();
    await skip(getByText('We were here!'));
    expect(stop).toHaveBeenCalledTimes(1);
    expect(play).toHaveBeenCalledTimes(1);
  });

  it('azaltılmış harekette ezgi hemen başlar; kutlama ekrandan kalkınca susar', async () => {
    const { play, stop, update } = await render(<Celebration kind="task" title="Task done!" stars={3} onAction={() => {}} />, { motion: 'reduce' });
    expect(play.mock.calls).toEqual([['task-done', true]]);
    expect(stop).not.toHaveBeenCalled();
    await update(<Text>Next</Text>);
    expect(stop).toHaveBeenCalledTimes(1);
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
    // Hangi şehrin eşyası çizili, marka söyler.
    const [drawn, plain] = [cityNames.find((city) => isCharacterPose(city)), cityNames.find((city) => !isCharacterPose(city))];
    const at = (city: CityName) => <Celebration kind="city" city={city} title="We were here!" onAction={() => {}} />;
    const { queryByLabelText, getByText, update } = await render(at(drawn ?? plain!));
    const stands = (as: keyof typeof enMessages.CharacterStage) => queryByLabelText(enMessages.CharacterStage[as]) !== null;
    if (drawn) expect(stands(drawn)).toBe(false);
    await skip(getByText('We were here!'));
    if (drawn) expect(stands(drawn)).toBe(true);
    if (!plain) return;
    await update(at(plain));
    await skip(getByText('We were here!'));
    expect(stands('correct')).toBe(hasCharacter);
  });

  it('damgadan sonra iz silinmez, beşlikten sonra sevinen kare kalır', async () => {
    const task = (taskNumber: number) => <Celebration key={taskNumber} kind="task" taskNumber={taskNumber} title="Task done!" onAction={() => {}} />;
    const { queryByLabelText, getByText, update } = await render(task(1));
    const stands = (as: keyof typeof enMessages.CharacterStage) => queryByLabelText(enMessages.CharacterStage[as]) !== null;
    await skip(getByText('Task done!'));
    expect(stands('stamp')).toBe(hasCharacter);
    await update(task(2));
    await skip(getByText('Task done!'));
    expect(stands('correct')).toBe(hasCharacter);
  });

  (hasCharacter ? it : it.skip)('şehirde karakterin boyunu damga verir, sahnenin kendi boyu onu küçültmez', async () => {
    const window = jest.spyOn(Dimensions, 'get').mockReturnValue({ width: 1280, height: 800, scale: 2, fontScale: 1 });
    const { getByRole } = await render(<Celebration kind="city" city="london" title="We were here!" onAction={() => {}} />, { motion: 'reduce' });
    const styleOf = (node: ReturnType<typeof getByRole>) => StyleSheet.flatten(node.props.style);
    const stage = getByRole('img', { name: enMessages.CharacterStage[isCharacterPose('london') ? 'london' : celebrationMotion('city')] });
    const share = (width: unknown, of: number) => (typeof width === 'number' ? width : (parseFloat(String(width)) / 100) * of);
    const room = share(styleOf(stage.parent!).width, Number(styleOf(stage.parent!.parent!).maxWidth));
    const { stamp, tallest, character } = getTokens().celebration;
    expect(Math.min(room, share(styleOf(stage).width, room))).toBeCloseTo(character.wide * Math.min(stamp.wide, tallest.wide * 800));
    window.mockRestore();
  });

  it('şehirde damga vardır, yıldız yoktur', async () => {
    const { getByLabelText, queryByLabelText, getByRole } = await render(<Celebration kind="city" city="london" title="We were here!" actionLabel="Next city" onAction={() => {}} />);
    expect(getByLabelText(/London/)).toBeOnTheScreen();
    expect(queryByLabelText(/star/i)).toBeNull();
    expect(getByRole('button', { name: 'Next city' })).toBeOnTheScreen();
  });
});
