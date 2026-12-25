import { AccessibilityInfo, StyleSheet } from 'react-native';
import { fireEvent, userEvent } from '@testing-library/react-native';
import { checkboxSizes } from '@ds/core';
import { getTokens } from '@ds/tokens/native';
import { render } from '../../test/render.tsx';
import { styleOf } from '../../test/style-of.ts';
import { Checkbox } from './Checkbox.tsx';

const user = userEvent.setup();

describe('Checkbox', () => {
  it('ekran okuyucu satırı tek öğe olarak okur: ad, durum, açıklama ve sonuç', async () => {
    const { getByRole } = await render(<Checkbox label="I agree to the terms" description="Two short pages." status="not-yet" message="Tick this box to go on." />);
    const box = getByRole('checkbox', { name: 'I agree to the terms' });
    expect(box).not.toBeChecked();
    expect(box.props.accessibilityHint).toBe('Two short pages. Tick this box to go on.');
  });

  it('klavye odağının halkası cümleyi de sarar, cümle yoksa yalnızca satırı', async () => {
    const { focus } = getTokens({ theme: 'light' }).lineWidth;
    const { container, getByRole, update } = await render(<Checkbox testID="row" label="I agree" />);
    const rings = () => container.queryAll((node) => styleOf(node).outlineWidth === focus);
    await fireEvent(getByRole('checkbox'), 'focus');
    expect(rings()).toEqual([getByRole('checkbox')]);
    // Cümle odaktayken gelir: halka yer değiştirir, kaybolmaz.
    await update(<Checkbox testID="row" label="I agree" status="not-yet" message="Tick this box to go on." />);
    expect(rings()).toHaveLength(1);
    expect(rings()[0]).not.toBe(getByRole('checkbox'));
    expect(styleOf(rings()[0]!)).toMatchObject({ position: 'absolute', pointerEvents: 'none' });
    await fireEvent(getByRole('checkbox'), 'blur');
    expect(rings()).toEqual([]);
  });

  it('dokunuş işaretler, ikinci dokunuş geri alır', async () => {
    const onChange = jest.fn();
    const { getByRole } = await render(<Checkbox label="Show the words too" onChange={onChange} />);
    await user.press(getByRole('checkbox'));
    expect(getByRole('checkbox')).toBeChecked();
    await user.press(getByRole('checkbox'));
    expect(getByRole('checkbox')).not.toBeChecked();
    expect(onChange.mock.calls).toEqual([[true], [false]]);
  });

  it('denetimli kullanımda değeri ekran belirler', async () => {
    const onChange = jest.fn();
    const { getByRole, update } = await render(<Checkbox label="Weekly report" checked={false} onChange={onChange} />);
    await user.press(getByRole('checkbox'));
    expect(onChange).toHaveBeenCalledWith(true);
    expect(getByRole('checkbox')).not.toBeChecked();
    await update(<Checkbox label="Weekly report" checked onChange={onChange} />);
    expect(getByRole('checkbox')).toBeChecked();
  });

  it('yarım işaret söylenir, dokunuş hepsini işaretlemek ister', async () => {
    const onChange = jest.fn();
    const { getByRole } = await render(<Checkbox label="Whole class" indeterminate checked={false} onChange={onChange} />);
    expect(getByRole('checkbox')).toBePartiallyChecked();
    await user.press(getByRole('checkbox'));
    expect(onChange).toHaveBeenCalledWith(true);
  });

  it('seçme sesi ve hafif titreşim ister', async () => {
    const { getByRole, play } = await render(<Checkbox label="Show the words too" />);
    await user.press(getByRole('checkbox'));
    expect(play.mock.calls).toEqual([['select']]);
  });

  it('kapalıyken işaretlenmez ve ses çıkarmaz', async () => {
    const onChange = jest.fn();
    const { getByRole, play } = await render(<Checkbox label="Show the words too" disabled onChange={onChange} />);
    await user.press(getByRole('checkbox'));
    expect(getByRole('checkbox')).toBeDisabled();
    expect(onChange).not.toHaveBeenCalled();
    expect(play).not.toHaveBeenCalled();
  });

  it('sonradan gelen sonuç söylenir, ilk çizimdeki söylenmez', async () => {
    const say = jest.spyOn(AccessibilityInfo, 'announceForAccessibilityWithOptions').mockClear();
    const { update } = await render(<Checkbox label="I agree to the terms" message="Two short pages." />);
    expect(say).not.toHaveBeenCalled();
    await update(<Checkbox label="I agree to the terms" status="not-yet" message="Tick this box to go on." />);
    expect(say).toHaveBeenCalledWith('Tick this box to go on.', { queue: true });
  });

  it('her boyda satır en az 48 px yüksektir', async () => {
    const { getAllByRole } = await render(
      <>
        {checkboxSizes.map((size) => (
          <Checkbox key={size} size={size} label={size} />
        ))}
      </>,
    );
    expect(getAllByRole('checkbox').map((row) => StyleSheet.flatten(row.props.style).minHeight)).toEqual([48, 48, 56]);
  });

  it('köşesi yuvarlak markada da kutu daireye dönmez', async () => {
    const { box } = getTokens({ theme: 'light' }).choice;
    for (const size of checkboxSizes) {
      const { container } = await render(<Checkbox size={size} label={size} />);
      const [frame] = container.queryAll((node) => styleOf(node).width === box[size] && styleOf(node).borderRadius !== undefined);
      expect((styleOf(frame!).borderRadius as number) / box[size]).toBeLessThan(0.35);
    }
  });
});

it('gizli ad çizilmez ama okunur', async () => {
  const { getByRole, queryByText } = await render(<Checkbox label="Select Deniz" hideLabel />);
  expect(getByRole('checkbox', { name: 'Select Deniz' })).toBeTruthy();
  expect(queryByText('Select Deniz')).toBeNull();
});
