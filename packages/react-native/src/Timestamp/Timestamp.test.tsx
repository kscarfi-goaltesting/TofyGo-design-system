import { act } from '@testing-library/react-native';
import { AppState, StyleSheet, type AppStateStatus } from 'react-native';
import { resetWarnings } from '@ds/core';
import { getTokens } from '@ds/tokens/native';
import { render } from '../../test/render.tsx';
import { DescriptionList } from '../DescriptionList/DescriptionList.tsx';
import { Text } from '../Text/Text.tsx';
import { Timestamp } from './Timestamp.tsx';

const MINUTE = 60_000;
/** Okuyanın saati: 24 Aralık 2026 Perşembe, 17:40. */
const now = new Date(2026, 11, 24, 17, 40);
const ago = (minutes: number) => new Date(now.getTime() - minutes * MINUTE);
const t = getTokens({ audience: 'adult' });

beforeEach(() => {
  jest.useFakeTimers({ now });
});
afterEach(() => {
  jest.restoreAllMocks();
  jest.useRealTimers();
});

describe('Timestamp', () => {
  it.each([
    [ago(0.5), 'Just now', 'Az önce'],
    [ago(1), '1 minute ago', '1 dakika önce'],
    [new Date(2026, 11, 24, 9, 5), 'Today, 09:05', 'Bugün, 09:05'],
    [new Date(2026, 11, 23, 23, 59), 'Yesterday, 23:59', 'Dün, 23:59'],
    [new Date(2026, 11, 25, 0, 0), 'Tomorrow, 00:00', 'Yarın, 00:00'],
    [new Date(2026, 8, 3, 17, 40), 'Sep 3, 17:40', '3 Eyl, 17:40'],
    [new Date(2025, 11, 31, 17, 40), 'December 31, 2025', '31 Aralık 2025'],
  ])('göreli yazılış: %s', async (value, en, tr) => {
    const english = await render(<Timestamp value={value} />);
    expect(english.getByText(en)).toBeOnTheScreen();
    await english.unmount();
    const { getByText } = await render(<Timestamp value={value} />, { locale: 'tr' });
    expect(getByText(tr)).toBeOnTheScreen();
  });

  it('günü, saati ya da ikisini birden yazar; tam tarih ekran okuyucuya açıklamadır', async () => {
    const value = new Date(2026, 11, 3, 8, 5).toISOString();
    const { getByText, update } = await render(<Timestamp value={value} format="day" />);
    expect(getByText('December 3, 2026').props.accessibilityHint).toBe('December 3, 2026, 08:05');
    await update(<Timestamp value={value} format="time" />);
    expect(getByText('08:05').props.accessibilityHint).toBe('December 3, 2026, 08:05');
    await update(<Timestamp value={value} format="full" />);
    expect(getByText('December 3, 2026, 08:05').props.accessibilityHint).toBeUndefined();
  });

  it('dakikada bir tazelenir; uygulama arkadayken durur, dönünce beklemeden tazelenir', async () => {
    const listeners = new Set<(state: AppStateStatus) => void>();
    jest.spyOn(AppState, 'addEventListener').mockImplementation((_name, listener) => {
      listeners.add(listener);
      return { remove: () => listeners.delete(listener) } as never;
    });
    const send = (state: AppStateStatus) =>
      act(async () => {
        AppState.currentState = state;
        listeners.forEach((listener) => listener(state));
      });
    const { getByText } = await render(<Timestamp value={now} />);
    expect(getByText('Just now')).toBeOnTheScreen();
    await act(async () => jest.advanceTimersByTime(MINUTE));
    expect(getByText('1 minute ago')).toBeOnTheScreen();

    await send('background');
    await act(async () => jest.advanceTimersByTime(25 * MINUTE));
    expect(getByText('1 minute ago')).toBeOnTheScreen();
    await send('active');
    expect(getByText('26 minutes ago')).toBeOnTheScreen();
  });

  it('cümlenin içinde cümlenin boyunda ve rengindedir; dışında kendi boyunu alır', async () => {
    const { getByTestId, update } = await render(
      <Text size="helper" tone="soft">
        Report sent <Timestamp value={ago(12)} testID="when" />
      </Text>,
      { audience: 'adult' },
    );
    expect(StyleSheet.flatten(getByTestId('when').props.style)).toEqual({});
    await update(<Timestamp value={ago(12)} testID="when" />);
    expect(getByTestId('when')).toHaveStyle({ ...t.type.body, color: t.text.default });
    await update(<Timestamp value={ago(12)} testID="when" size="helper" tone="soft" />);
    expect(getByTestId('when')).toHaveStyle({ ...t.type.helper, color: t.text.soft });
  });

  it('küçük boy listenin içinde listenin yazısıyla çizilir; kendi boyu verilirse o geçerlidir', async () => {
    const { getByTestId } = await render(
      <DescriptionList
        size="sm"
        items={[
          { id: 'last', term: 'Last lesson', description: <Timestamp value={now} format="full" testID="around" /> },
          { id: 'next', term: 'Next lesson', description: <Timestamp value={now} format="full" size="body" testID="own" /> },
        ]}
      />,
    );
    const size = (id: string) => (StyleSheet.flatten(getByTestId(id).props.style) as { fontSize: number }).fontSize;
    expect(size('around')).toBe(t.descriptionList.type.sm.fontSize);
    expect(size('own')).toBe(t.type.body.fontSize);
  });

  it('cümlenin ortasında küçük harfle başlar, tam tarihi değişmez', async () => {
    const { getByTestId, update } = await render(<Timestamp value={ago(24 * 60)} testID="when" lowercase />);
    expect(getByTestId('when')).toHaveTextContent('yesterday, 17:40');
    const full = getByTestId('when').props.accessibilityHint;
    await update(<Timestamp value={ago(24 * 60)} testID="when" />);
    expect(getByTestId('when')).toHaveTextContent('Yesterday, 17:40');
    expect(getByTestId('when').props.accessibilityHint).toBe(full);
  });

  it('okunamayan değerin yeri boş kalır, geliştirici uyarılır', async () => {
    resetWarnings();
    const warn = jest.spyOn(console, 'warn').mockImplementation(() => {});
    const { getByTestId, update } = await render(<Timestamp value="yesterday" testID="when" />);
    expect(getByTestId('when')).toHaveTextContent('');
    await update(<Timestamp value="yesterday" testID="when" format="day" />);
    expect(getByTestId('when')).toHaveTextContent('');
    expect(warn).toHaveBeenCalledTimes(1);
  });

  it('ref ve dış stil alır', async () => {
    const ref = jest.fn();
    const { getByTestId } = await render(<Timestamp value={ago(12)} testID="when" ref={ref} style={{ alignSelf: 'center' }} />);
    expect(ref).toHaveBeenCalled();
    expect(getByTestId('when')).toHaveStyle({ alignSelf: 'center' });
  });
});
