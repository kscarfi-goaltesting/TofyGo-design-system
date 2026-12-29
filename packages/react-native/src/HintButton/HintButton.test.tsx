import { AccessibilityInfo, Dimensions, StyleSheet } from 'react-native';
import { fireEvent, userEvent, waitFor } from '@testing-library/react-native';
import { hasCharacter } from '@ds/brand';
import { enMessages } from '@ds/core';
import { getTokens } from '@ds/tokens/native';
import { render } from '../../test/render.tsx';
import { RevealContext } from '../internal/screen.ts';
import { HintButton } from './HintButton.tsx';

const hint = 'Look at the sky in the picture.';
const label = `${enMessages.SpeechBubble.says} ${hint}`;

describe('HintButton', () => {
  (hasCharacter ? it : it.skip)('yatay telefonda karakter en küçük boyundadır, ipucu ekrana sığar', async () => {
    const { md, sm } = getTokens().characterStage.size;
    const window = jest.spyOn(Dimensions, 'get');
    for (const [width, height, side] of [[390, 844, md], [844, 390, sm]] as const) {
      window.mockReturnValue({ width, height, scale: 3, fontScale: 1 });
      const { container, unmount } = await render(<HintButton hint={hint} defaultOpen />);
      expect(container.queryAll(({ props }) => (StyleSheet.flatten(props.style) as { width?: number } | undefined)?.width === side).length).toBeGreaterThan(0);
      await unmount();
    }
    window.mockRestore();
  });

  it('basınca ipucu gelir ve duyurulur, yeniden basınca gider', async () => {
    const say = jest.spyOn(AccessibilityInfo, 'announceForAccessibilityWithOptions').mockImplementation(() => {});
    const onOpenChange = jest.fn();
    const { getByRole, getByLabelText, queryByLabelText } = await render(<HintButton hint={hint} onOpenChange={onOpenChange} />);
    expect(queryByLabelText(label)).toBeNull();
    await userEvent.press(getByRole('button', { name: 'Show a hint' }));
    expect(getByLabelText(label)).toBeOnTheScreen();
    expect(say).toHaveBeenCalledWith(label, { queue: true });
    await userEvent.press(getByRole('button', { name: 'Hide the hint' }));
    await waitFor(() => expect(queryByLabelText(label, { includeHiddenElements: true })).toBeNull());
    expect(onOpenChange.mock.calls).toEqual([[true], [false]]);
    say.mockRestore();
  });

  it('kapalıyken açılmaz', async () => {
    const { getByRole, queryByLabelText } = await render(<HintButton hint={hint} disabled />);
    await userEvent.press(getByRole('button'));
    expect(queryByLabelText(label)).toBeNull();
  });

  it('dışarıdan yönetilince uygulamanın dediğini gösterir', async () => {
    const { getByRole, queryByLabelText, update } = await render(<HintButton hint={hint} open={false} />);
    await userEvent.press(getByRole('button'));
    expect(queryByLabelText(label)).toBeNull();
    await update(<HintButton hint={hint} open />);
    expect(queryByLabelText(label)).not.toBeNull();
  });

  it('çubuktan açık gelen ipucu da duyurulur, kayan ekran ona iner', async () => {
    const say = jest.spyOn(AccessibilityInfo, 'announceForAccessibilityWithOptions').mockImplementation(() => {});
    const reveal = jest.fn();
    const { getByLabelText } = await render(
      <RevealContext value={reveal}>
        <HintButton hint={hint} defaultOpen />
      </RevealContext>,
    );
    expect(say).toHaveBeenCalledWith(label, { queue: true });
    // Balonun kutusu ve onu karakterle yan yana tutan satır.
    await fireEvent(getByLabelText(label).parent!.parent!, 'layout', { nativeEvent: { layout: { x: 0, y: 0, width: 300, height: 120 } } });
    expect(reveal).toHaveBeenCalledTimes(1);
    say.mockRestore();
  });
});
