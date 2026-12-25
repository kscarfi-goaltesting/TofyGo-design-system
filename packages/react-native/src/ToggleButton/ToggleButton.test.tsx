import { userEvent } from '@testing-library/react-native';
import { ControlGroupContext, controlSizes, resetWarnings } from '@ds/core';
import { SubtitlesIcon } from '@ds/icons';
import { StyleSheet, type ViewStyle } from 'react-native';
import { render } from '../../test/render.tsx';
import { JointContext } from '../internal/press.tsx';
import { ToggleButton } from './ToggleButton.tsx';

const user = userEvent.setup();
const styleOf = (view: { props: { style?: unknown } }): ViewStyle => StyleSheet.flatten(view.props.style as ViewStyle) ?? {};

describe('ToggleButton', () => {
  it('basınca açılır, yeniden basınca kapanır; durumunu söyler, sesi ister', async () => {
    const onChange = jest.fn();
    const { getByRole, play } = await render(
      <ToggleButton icon={SubtitlesIcon} onChange={onChange}>
        Captions
      </ToggleButton>,
    );
    expect(getByRole('button', { name: 'Captions' })).not.toBeSelected();
    await user.press(getByRole('button'));
    expect(getByRole('button', { name: 'Captions' })).toBeSelected();
    await user.press(getByRole('button'));
    expect(onChange.mock.calls).toEqual([[true], [false]]);
    expect(play.mock.calls).toEqual([['select'], ['select']]);
  });

  it('değeri uygulama veriyorsa kendi başına açılmaz', async () => {
    const onChange = jest.fn();
    const { getByRole } = await render(
      <ToggleButton icon={SubtitlesIcon} selected={false} onChange={onChange}>
        Captions
      </ToggleButton>,
    );
    await user.press(getByRole('button'));
    expect(onChange).toHaveBeenCalledWith(true);
    expect(getByRole('button')).not.toBeSelected();
  });

  it('kapalıyken basılmaz, açık olduğunu yine söyler', async () => {
    const onChange = jest.fn();
    const { getByRole } = await render(
      <ToggleButton icon={SubtitlesIcon} disabled defaultSelected onChange={onChange}>
        Captions
      </ToggleButton>,
    );
    expect(getByRole('button')).toBeDisabled();
    expect(getByRole('button')).toBeSelected();
    await user.press(getByRole('button'));
    expect(onChange).not.toHaveBeenCalled();
  });

  it('açılınca kenar gider ama iç boşluk onun yerini tutar: boy değişmez', async () => {
    const { getByRole } = await render(<ToggleButton icon={SubtitlesIcon}>Captions</ToggleButton>);
    const side = () => {
      const { borderWidth, paddingHorizontal } = styleOf(getByRole('button'));
      return (borderWidth as number) + (paddingHorizontal as number);
    };
    const before = side();
    expect(styleOf(getByRole('button')).borderWidth).toBe(2);
    await user.press(getByRole('button'));
    expect(styleOf(getByRole('button')).borderWidth).toBe(0);
    expect(side()).toBe(before);
  });

  it('boylar 32, 40, 48, 56 ve 64 px; dokunma alanı hep en az 48 px', async () => {
    const { getByTestId } = await render(
      <>
        {controlSizes.map((size) => (
          <ToggleButton key={size} size={size} testID={size} icon={SubtitlesIcon}>
            Captions
          </ToggleButton>
        ))}
      </>,
    );
    const heights = controlSizes.map((size) => {
      const button = getByTestId(size);
      const { minHeight } = styleOf(button) as { minHeight: number };
      const slop = button.props.hitSlop as { top: number; bottom: number };
      expect(minHeight + slop.top + slop.bottom).toBeGreaterThanOrEqual(48);
      return minHeight;
    });
    expect(heights).toEqual([32, 40, 48, 56, 64]);
  });

  it('grubun boyu ve biçimi butonun kendisinin önüne geçer', async () => {
    const { getByRole } = await render(
      <ControlGroupContext value={{ shape: 'pill', size: 'sm' }}>
        <ToggleButton size="xl" icon={SubtitlesIcon}>
          Captions
        </ToggleButton>
      </ControlGroupContext>,
    );
    expect(styleOf(getByRole('button'))).toMatchObject({ minHeight: 40, borderRadius: 20 });
  });

  it('bitişik grupta açık zeminin köşeleri butonunkiyle aynıdır', async () => {
    const corners = ['borderTopStartRadius', 'borderTopEndRadius', 'borderBottomStartRadius', 'borderBottomEndRadius'] as const;
    for (const joint of [
      { first: true, last: false, vertical: false, inner: 4 },
      { first: false, last: true, vertical: true, inner: 4 },
    ]) {
      const { getByRole, unmount } = await render(
        <JointContext value={joint}>
          <ToggleButton icon={SubtitlesIcon} defaultSelected>
            Captions
          </ToggleButton>
        </JointContext>,
      );
      const button = getByRole('button');
      const layer = button.children.find((child) => typeof child !== 'string' && styleOf(child).zIndex === -1);
      expect(layer).toBeDefined();
      for (const corner of corners) expect(styleOf(layer as never)[corner]).toBe(styleOf(button)[corner]);
      await unmount();
    }
  });

  it('adı görünen yazıdan uzun olabilir', async () => {
    const { getByRole } = await render(
      <ToggleButton icon={SubtitlesIcon} accessibilityLabel="Captions for the film">
        Captions
      </ToggleButton>,
    );
    expect(getByRole('button', { name: 'Captions for the film' })).toBeTruthy();
  });

  it('çocuk ekranında "xs" geliştiriciyi uyarır, yetişkin ekranında susar', async () => {
    resetWarnings();
    const warn = jest.spyOn(console, 'warn').mockImplementation(() => {});
    const small = (
      <ToggleButton size="xs" icon={SubtitlesIcon}>
        Captions
      </ToggleButton>
    );
    await render(small, { audience: 'adult' });
    expect(warn).not.toHaveBeenCalled();
    await render(small);
    expect(warn).toHaveBeenCalledTimes(1);
    warn.mockRestore();
  });
});
