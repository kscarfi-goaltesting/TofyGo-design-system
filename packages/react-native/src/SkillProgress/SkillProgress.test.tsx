import { act, fireEvent } from '@testing-library/react-native';
import { resetWarnings } from '@ds/core';
import { getTokens } from '@ds/tokens/native';
import { Dimensions, StyleSheet } from 'react-native';
import { render } from '../../test/render.tsx';
import { SkillProgress } from './SkillProgress.tsx';

const all = { reading: true, listening: true, speaking: true, writing: true };
const flat = (node: { props: { style?: unknown } }) => (StyleSheet.flatten(node.props.style as never) ?? {}) as { width?: unknown };

describe('SkillProgress', () => {
  afterEach(() => jest.useRealTimers());

  it('dört parçayı tek cümlede okur, adlar ayrıca okunmaz', async () => {
    const { getByRole, getByText } = await render(<SkillProgress city="London" skills={{ writing: true, reading: true }} showLabels />);
    expect(getByRole('img', { name: 'London. Reading and writing done, listening and speaking next.' })).toBeOnTheScreen();
    expect(getByText('Reading')).toBeOnTheScreen();
  });

  it('yeni parçalar sırayla kendi notasını çalar, ilk çizim sessizdir', async () => {
    jest.useFakeTimers();
    const { play, update } = await render(<SkillProgress skills={{ reading: true }} />);
    await update(<SkillProgress skills={all} />);
    await act(() => jest.advanceTimersByTimeAsync(1500));
    expect(play.mock.calls.flat()).toEqual(['skill-listening', 'skill-speaking', 'skill-writing']);
  });

  it('dokunuş dolumu bitirir, kalan notalar susar', async () => {
    jest.useFakeTimers();
    const { play, update, getByTestId, getByRole } = await render(<SkillProgress skills={{}} testID="emblem" />);
    await update(<SkillProgress skills={all} testID="emblem" />);
    await fireEvent(getByTestId('emblem'), 'startShouldSetResponderCapture');
    await act(() => jest.advanceTimersByTimeAsync(1500));
    expect(play).not.toHaveBeenCalled();
    expect(getByRole('img', { name: 'Reading, listening, speaking and writing done.' })).toBeOnTheScreen();
  });

  it('dolu parça boşalmaz; yeni şehirde amblem baştan başlar', async () => {
    resetWarnings();
    const warn = jest.spyOn(console, 'warn').mockImplementation(() => {});
    const { getByRole, update } = await render(<SkillProgress skills={{ reading: true }} cityId="london" />);
    await update(<SkillProgress skills={{}} cityId="london" />);
    expect(getByRole('img', { name: /^Reading done/ })).toBeOnTheScreen();
    await update(<SkillProgress skills={{}} cityId="tokyo" />);
    expect(getByRole('img', { name: /^Reading, listening, speaking and writing next/ })).toBeOnTheScreen();
    warn.mockRestore();
  });

  it('adı kalınlaşan beceri yanındakileri kaydırmaz: kalın hâlinin eni baştan ayrılır', async () => {
    const { getAllByText } = await render(<SkillProgress skills={{ reading: true }} current="listening" showLabels />);
    for (const name of ['Reading', 'Listening', 'Speaking', 'Writing']) {
      const [room, word] = getAllByText(name, { includeHiddenElements: true }).map((part) => StyleSheet.flatten(part.props.style as never) as { fontFamily: string; position?: string; opacity?: number });
      expect(room).toMatchObject({ fontFamily: getTokens().type.helperStrong.fontFamily, opacity: 0 });
      expect(room!.position).toBeUndefined();
      // Görünen ad ayrılan yerin üstünde durur, eni o belirlemez.
      expect(word!.position).toBe('absolute');
    }
  });

  it('en büyüğü ekran boyunun üçte biridir, 160 ile 400 px arasında kalır', async () => {
    const window = jest.spyOn(Dimensions, 'get');
    const widths: unknown[] = [];
    for (const height of [390, 1000, 1400]) {
      window.mockReturnValue({ width: 820, height, scale: 2, fontScale: 1 });
      const { container, unmount } = await render(<SkillProgress skills={{}} size="xl" />);
      widths.push(container.queryAll((node) => typeof flat(node).width === 'number').map((node) => flat(node).width)[0]);
      await unmount();
    }
    window.mockRestore();
    expect(widths).toEqual([160, 330, 400]);
  });

  it('sıradaki becerinin adı kalın ve tam renktir, dolan beceri sıradaki değildir', async () => {
    const weight = (view: { getByText: (text: string) => { props: { style?: unknown } } }, text: string) => (StyleSheet.flatten(view.getByText(text).props.style as never) as { fontFamily: string; color: string });
    const view = await render(<SkillProgress skills={{ reading: true }} current="writing" showLabels />);
    expect(weight(view, 'Writing').fontFamily).not.toBe(weight(view, 'Reading').fontFamily);
    expect(weight(view, 'Writing').color).toBe(getTokens().text.default);
    expect(weight(view, 'Speaking').color).toBe(getTokens().text.soft);
    expect(JSON.stringify(view.toJSON())).toContain('strokeDasharray');
    await view.update(<SkillProgress skills={all} current="writing" showLabels />);
    expect(JSON.stringify(view.toJSON())).not.toContain('strokeDasharray');
  });
});
