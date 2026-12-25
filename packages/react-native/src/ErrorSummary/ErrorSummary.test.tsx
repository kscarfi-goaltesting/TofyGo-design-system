import { createRef } from 'react';
import { AccessibilityInfo, StyleSheet, type HostInstance, type ViewStyle } from 'react-native';
import { fireEvent } from '@testing-library/react-native';
import { resetWarnings } from '@ds/core';
import { getTokens } from '@ds/tokens/native';
import { render } from '../../test/render.tsx';
import { Form } from '../Form/Form.tsx';
import { ErrorSummary } from './ErrorSummary.tsx';

const adult = { audience: 'adult' } as const;
const { errorSummary, fill, size } = getTokens({ audience: 'adult' });
const errors = [
  { name: 'name', label: 'Class name', message: 'Write a name.' },
  { name: 'level', message: 'Pick a level.' },
];
const flat = (node: { props: Record<string, unknown> }) => StyleSheet.flatten(node.props['style'] as ViewStyle) as ViewStyle;

describe('ErrorSummary', () => {
  it('kaç şeyin düzeltileceğini söyler: başlık görünür, kutunun adı odur, tek başınaysa duyurulur', async () => {
    const say = jest.spyOn(AccessibilityInfo, 'announceForAccessibilityWithOptions').mockClear();
    const { getByText, getByTestId, update } = await render(<ErrorSummary errors={errors} testID="list" />, adult);
    getByText('2 things to fix');
    expect(getByTestId('list').props['aria-label']).toBe('2 things to fix');
    expect(say.mock.calls).toEqual([['2 things to fix', { queue: true }]]);
    await update(<ErrorSummary errors={errors.slice(0, 1)} title="Look at this once more" testID="list" />);
    getByText('Look at this once more');
  });

  it('satır alanın adını ve cümlesini taşır, basınca alanın adını verir', async () => {
    const onSelect = jest.fn();
    const { getByRole, play } = await render(<ErrorSummary errors={errors} onSelect={onSelect} />, adult);
    await fireEvent.press(getByRole('button', { name: /Class name.*Write a name\./ }));
    await fireEvent.press(getByRole('button', { name: /Pick a level\./ }));
    expect(onSelect.mock.calls).toEqual([['name'], ['level']]);
    expect(play.mock.calls).toEqual([['tap'], ['tap']]);
  });

  it('götüreceği yer yoksa satır basılmaz, yalnızca okunur', async () => {
    const { getAllByRole, getByText } = await render(<ErrorSummary errors={[...errors, { name: 'seats', message: 'The class is full.', hasField: false }]} onSelect={() => {}} />, adult);
    expect(getAllByRole('button')).toHaveLength(2);
    getByText('The class is full.');
  });

  it('düzelen satır yerinde kalır ve tik alır; hepsi düzelince kutu yeşile döner ve bunu söyler', async () => {
    const say = jest.spyOn(AccessibilityInfo, 'announceForAccessibilityWithOptions').mockClear();
    const { getByRole, getByText, getByTestId, update } = await render(<ErrorSummary errors={errors} onSelect={() => {}} testID="list" />, adult);
    await update(<ErrorSummary errors={[{ ...errors[0]!, fixed: true }, errors[1]!]} onSelect={() => {}} testID="list" />);
    getByText('1 thing to fix');
    const row = getByRole('button', { name: /Class name.*Write a name\..*Fixed/ });
    expect(flat(row).backgroundColor).toBe(fill.correct.subtle);
    expect(flat(getByTestId('list')).backgroundColor).toBe(fill.danger.subtle);
    await update(<ErrorSummary errors={errors.map((each) => ({ ...each, fixed: true }))} onSelect={() => {}} testID="list" />);
    getByText('All fixed');
    expect(flat(getByTestId('list')).backgroundColor).toBe(fill.correct.subtle);
    expect(say.mock.calls.map(([text]) => text)).toEqual(['2 things to fix', '1 thing to fix', 'All fixed']);
  });

  it('hata kalmayınca kutu da kalmaz; geldiği yoldan gider', async () => {
    const ref = createRef<HostInstance>();
    const { getByTestId, queryByTestId, update } = await render(<ErrorSummary ref={ref} errors={errors} testID="list" />, adult);
    expect(ref.current).not.toBeNull();
    expect(getByTestId('list').props['exiting']).toBeDefined();
    await update(<ErrorSummary errors={[]} testID="list" />);
    expect(queryByTestId('list')).toBeNull();
  });

  it('dokunma satırı 48 px, komşusuna 8 px, basılı köşe kutunun köşesiyle eş merkezlidir', async () => {
    const { getByRole } = await render(<ErrorSummary errors={errors} onSelect={() => {}} />, adult);
    const button = getByRole('button', { name: /Pick a level/ });
    const row = flat(button);
    expect(row.minHeight).toBe(size.touch);
    expect(flat(button.parent!.parent!).gap).toBeGreaterThanOrEqual(8);
    expect(row.borderRadius).toBe(Math.max(0, errorSummary.radius - errorSummary.padding + errorSummary.bleed));
  });

  it('cümle her satırda adın altındadır; formda kutu alanlar kadar geniştir', async () => {
    const list = <ErrorSummary errors={errors} testID="list" />;
    const { getByText, getByTestId, update } = await render(list, adult);
    expect(getByText('Write a name.').parent).toBe(getByText('Class name').parent);
    expect(flat(getByText('Class name').parent!).flexDirection).toBeUndefined();
    expect(flat(getByTestId('list')).maxWidth).toBe(errorSummary.maxWidth);
    await update(
      <Form label="New class" onSubmit={() => {}}>
        {list}
      </Form>,
    );
    expect(flat(getByTestId('list')).maxWidth).toBeUndefined();
  });

  it('çocuk ekranında geliştiriciyi uyarır', async () => {
    resetWarnings();
    const warn = jest.spyOn(console, 'warn').mockImplementation(() => {});
    await render(<ErrorSummary errors={errors} />, { audience: 'child' });
    expect(warn.mock.calls.flat().join('\n')).toContain('ErrorSummary yetişkin içindir');
    warn.mockRestore();
  });
});
