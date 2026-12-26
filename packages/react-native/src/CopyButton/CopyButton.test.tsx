import { act, fireEvent, userEvent } from '@testing-library/react-native';
import { ControlGroupContext, controlSizes, resetWarnings, timing } from '@ds/core';
import { getTokens } from '@ds/tokens/native';
import { AccessibilityInfo, StyleSheet, type ViewStyle } from 'react-native';
import { render } from '../../test/render.tsx';
import { Stack } from '../Stack/Stack.tsx';
import { Text } from '../Text/Text.tsx';
import { CopyButton } from './CopyButton.tsx';

const code = 'RIVER 27';
const failed = 'It did not copy. Select the text and copy it.';
const adult = { audience: 'adult' } as const;
const hidden = { includeHiddenElements: true };
const styleOf = (view: { props: { style?: unknown } }): ViewStyle => StyleSheet.flatten(view.props.style as ViewStyle) ?? {};
const spoken = () => jest.spyOn(AccessibilityInfo, 'announceForAccessibilityWithOptions').mockClear();

beforeEach(() => {
  jest.useFakeTimers();
});
afterEach(() => {
  jest.useRealTimers();
  jest.restoreAllMocks();
});
const user = () => userEvent.setup({ advanceTimers: jest.advanceTimersByTime });

describe('CopyButton', () => {
  it('kopyalar, "Copied" sözünü gösterir ve söyler; 1,5 saniye sonra ilk hâline döner', async () => {
    const say = spoken();
    const clipboard = jest.fn();
    const onCopied = jest.fn();
    const { getByRole, getAllByText, play } = await render(<CopyButton value={code} label="Copy class code" onCopied={onCopied} />, { ...adult, clipboard });
    const shows = () => getAllByText('Copied', hidden).some((words) => styleOf(words.parent!).opacity === 1);
    expect(shows()).toBe(false);
    await user().press(getByRole('button', { name: 'Copy class code' }));
    expect(clipboard.mock.calls).toEqual([[code]]);
    expect(onCopied).toHaveBeenCalledTimes(1);
    expect(play.mock.calls).toEqual([['tap']]);
    expect(shows()).toBe(true);
    // Görünen söz değişir, butonun adı değişmez.
    expect(getByRole('button', { name: 'Copy class code' })).toBeOnTheScreen();
    expect(say.mock.calls.map(([text]) => text)).toEqual(['Copied']);
    await act(async () => jest.advanceTimersByTime(timing.copied));
    expect(shows()).toBe(false);
  });

  it('olmazsa cümle ve seçilebilen metin altta durur; yeniden denenince cümle kalkar, sonuç yeniden söylenir', async () => {
    const say = spoken();
    jest.spyOn(console, 'error').mockImplementation(() => {});
    // Telefonun panosu hemen cevap vermez.
    const answers = (result: () => Promise<void>) => () => new Promise<void>((done) => setTimeout(done, 20)).then(result);
    const clipboard = jest.fn(answers(() => Promise.reject(new Error('kapalı'))));
    const { getByRole, getByText, queryByText } = await render(<CopyButton value={code} label="Copy class code" />, { ...adult, clipboard });
    const press = async () => {
      await user().press(getByRole('button'));
      expect(queryByText(failed)).toBeNull();
      await act(async () => jest.advanceTimersByTime(20));
    };
    expect(queryByText(code)).toBeNull();
    await press();
    // Yetişkinin hatası kırmızıdır, sarı "henüz değil" çocuğundur.
    expect(getByText(failed)).toHaveStyle({ color: getTokens().text.danger });
    expect(getByText(code).props.selectable).toBe(true);
    await press();
    expect(getByText(failed)).toBeOnTheScreen();
    expect(say.mock.calls.map(([text]) => text)).toEqual([failed, failed]);
    clipboard.mockImplementation(answers(() => Promise.resolve()));
    await press();
    expect(queryByText(failed)).toBeNull();
    expect(queryByText(code)).toBeNull();
    expect(say.mock.calls.at(-1)?.[0]).toBe('Copied');
  });

  it('uygulama pano vermediyse ne kurulacağını söyler, basınca metni gösterir', async () => {
    resetWarnings();
    const warn = jest.spyOn(console, 'warn').mockImplementation(() => {});
    jest.spyOn(console, 'error').mockImplementation(() => {});
    const { getByRole, getByText } = await render(<CopyButton value={code} label="Copy class code" />, adult);
    expect(warn.mock.calls.flat().join()).toContain('expo-clipboard');
    await user().press(getByRole('button'));
    expect(getByText(code)).toBeOnTheScreen();
  });

  it('yazısız hâli karedir, adını okuyucuya söyler; olmazsa yalnızca cümle gelir', async () => {
    jest.spyOn(console, 'error').mockImplementation(() => {});
    const { getByRole, getByText, queryByText } = await render(<CopyButton iconOnly value={code} label="Copy class code" />, { ...adult, clipboard: () => Promise.reject(new Error('kapalı')) });
    const button = getByRole('button', { name: 'Copy class code' });
    expect(styleOf(button)).toMatchObject({ minWidth: 48, minHeight: 48, backgroundColor: 'transparent', borderWidth: 0 });
    await user().press(button);
    expect(getByText(failed)).toBeOnTheScreen();
    expect(queryByText(code)).toBeNull();
  });

  it('yazısız butonun cümlesi yanına gelir; yanına sığmazsa alta iner, yeniden denenince yine yanına gelir', async () => {
    jest.spyOn(console, 'error').mockImplementation(() => {});
    const clipboard = () => new Promise<void>((_, reject) => setTimeout(() => reject(new Error('kapalı')), 20));
    const { getByRole, findByText } = await render(<CopyButton iconOnly value={code} label="Copy class code" />, { ...adult, clipboard });
    const button = getByRole('button');
    const root = button.parent!;
    const way = () => styleOf(root).flexDirection ?? 'column';
    const measured = (width: number) => fireEvent(root, 'layout', { nativeEvent: { layout: { x: 0, y: 0, width, height: 48 } } });
    await measured(48);
    await user().press(button);
    await findByText(failed);
    expect(way()).toBe('row');
    await measured(175);
    expect(way()).toBe('column');
    await measured(176);
    expect(way()).toBe('row');
    await measured(120);
    await user().press(button);
    await findByText(failed);
    expect(way()).toBe('row');
  });

  it('kapalıyken kopyalamaz', async () => {
    const clipboard = jest.fn();
    const { getByRole } = await render(<CopyButton value={code} label="Copy class code" disabled />, { ...adult, clipboard });
    expect(getByRole('button')).toBeDisabled();
    await user().press(getByRole('button'));
    expect(clipboard).not.toHaveBeenCalled();
  });

  it('boylar 32, 40, 48, 56 ve 64 px; dokunma alanı hep en az 48 px, grubun boyu ve biçimi öne geçer', async () => {
    const { getByTestId } = await render(
      <>
        {controlSizes.map((size) => (
          <CopyButton key={size} size={size} testID={size} value={code} label="Copy" />
        ))}
        <ControlGroupContext value={{ shape: 'pill', size: 'sm' }}>
          <CopyButton size="xl" testID="grouped" value={code} label="Copy" />
        </ControlGroupContext>
      </>,
      { ...adult, clipboard: () => {} },
    );
    const heights = controlSizes.map((size) => {
      const button = getByTestId(size);
      const { minHeight } = styleOf(button) as { minHeight: number };
      const slop = button.props.hitSlop as { top: number; bottom: number };
      expect(minHeight + slop.top + slop.bottom).toBeGreaterThanOrEqual(48);
      return minHeight;
    });
    expect(heights).toEqual([32, 40, 48, 56, 64]);
    expect(styleOf(getByTestId('grouped'))).toMatchObject({ minHeight: 40, borderRadius: 20 });
  });

  it('`style` dıştaki kutuya, `testID` ve `ref` butona iner', async () => {
    const ref = jest.fn();
    const { getByTestId } = await render(<CopyButton ref={ref} testID="kopyala" style={{ marginTop: 7 }} value={code} label="Copy class code" />, { ...adult, clipboard: () => {} });
    const button = getByTestId('kopyala');
    expect(button.props.role).toBe('button');
    expect(styleOf(button).marginTop).toBeUndefined();
    expect(styleOf(button.parent!).marginTop).toBe(7);
    expect(ref).toHaveBeenCalled();
  });

  it('çocuk ekranında geliştiriciyi uyarır', async () => {
    resetWarnings();
    const warn = jest.spyOn(console, 'warn').mockImplementation(() => {});
    await render(<CopyButton value={code} label="Copy class code" />, { audience: 'child', clipboard: () => {} });
    expect(warn.mock.calls.flat().join()).toContain('CopyButton yetişkin içindir');
  });

  it('yazısız buton kodun yanında kopyalayamayınca önce cümle daralır, kod harf harf bölünmez', async () => {
    jest.spyOn(console, 'error').mockImplementation(() => {});
    const clipboard = () => Promise.reject(new Error('kapalı'));
    const { getByRole, getByText, getByTestId } = await render(
      <Stack direction="horizontal">
        <Text>{code}</Text>
        <CopyButton value={code} label="Copy class code" iconOnly testID="copy" />
      </Stack>,
      { ...adult, clipboard },
    );
    await user().press(getByRole('button'));
    getByText(failed);
    expect(styleOf(getByTestId('copy').parent!).flexShrink).toBeGreaterThan(1000 * Number(styleOf(getByText(code)).flexShrink));
  });
});
