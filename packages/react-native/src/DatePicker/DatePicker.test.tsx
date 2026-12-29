import { fireEvent, userEvent, waitFor } from '@testing-library/react-native';
import { Dimensions, ScrollView, StyleSheet } from 'react-native';
import { render } from '../../test/render.tsx';
import { styleOf } from '../../test/style-of.ts';
import { ContainerScope } from '../internal/container.tsx';
import { DatePicker } from './DatePicker.tsx';

const user = userEvent.setup();
const adult = { audience: 'adult' } as const;
const hidden = { includeHiddenElements: true };

describe('DatePicker', () => {
  it('yazılan tarihi alandan çıkınca okur', async () => {
    const onChange = jest.fn();
    const { getByLabelText } = await render(<DatePicker label="Report day" onChange={onChange} />, adult);
    const input = getByLabelText('Report day');
    await fireEvent.changeText(input, '12/23/2026');
    expect(onChange).not.toHaveBeenCalled();
    await fireEvent(input, 'blur');
    expect(onChange).toHaveBeenCalledWith('2026-12-23');
    expect(input).toHaveProp('value', '12/23/2026');
  });

  it('okunamayan yazı silinmez, ne yazılacağı söylenir', async () => {
    const onChange = jest.fn();
    const { getByLabelText, getByText } = await render(<DatePicker label="Report day" defaultValue="2026-12-17" onChange={onChange} />, adult);
    const input = getByLabelText('Report day');
    await fireEvent.changeText(input, 'soon');
    await fireEvent(input, 'submitEditing');
    expect(input).toHaveProp('value', 'soon');
    expect(input).toHaveProp('accessibilityHint', 'Enter the date as MM/DD/YYYY.');
    expect(getByText('Enter the date as MM/DD/YYYY.', hidden)).toBeTruthy();
    expect(onChange).toHaveBeenLastCalledWith(null);
  });

  it('takvimden seçilen gün alana yazılır ve panel kapanır', async () => {
    const onChange = jest.fn();
    const { getByLabelText, getByRole, queryByRole } = await render(<DatePicker label="Report day" defaultValue="2026-12-17" onChange={onChange} />, adult);
    await user.press(getByRole('button', { name: 'Open the calendar: Report day' }));
    await waitFor(() => expect(getByRole('button', { name: 'Monday, December 21, 2026', ...hidden })).toBeTruthy());
    await user.press(getByRole('button', { name: 'Monday, December 21, 2026', ...hidden }));
    expect(onChange).toHaveBeenCalledWith('2026-12-21');
    await waitFor(() => expect(queryByRole('button', { name: 'Month: December', ...hidden })).toBeNull());
    expect(getByLabelText('Report day')).toHaveProp('value', '12/21/2026');
  });

  it.each([
    [1, 280],
    [2, 560],
  ])('%s kat yazıda alan %s px ister, kabını aşmaz: tarih kesilmez', async (fontScale, wanted) => {
    jest.spyOn(Dimensions, 'get').mockReturnValue({ width: 390, height: 844, scale: 3, fontScale });
    const { root } = await render(<DatePicker label="Report day" />, adult);
    const [box] = root!.queryAll(({ props }) => StyleSheet.flatten(props.style)?.maxWidth === '100%');
    expect(StyleSheet.flatten(box!.props.style).width).toBe(wanted);
    jest.restoreAllMocks();
  });

  it('boş bırakılabilen alan panelden silinir, kapalı alan açılmaz', async () => {
    const onChange = jest.fn();
    const { getByRole, update, queryByRole } = await render(<DatePicker label="Report day" optional defaultValue="2026-12-17" onChange={onChange} />, adult);
    await user.press(getByRole('button', { name: 'Open the calendar: Report day' }));
    await user.press(getByRole('button', { name: 'Clear the date', ...hidden }));
    expect(onChange).toHaveBeenCalledWith(null);
    await waitFor(() => expect(queryByRole('button', { name: 'Month: December', ...hidden })).toBeNull());
    await update(<DatePicker label="Report day" disabled />);
    expect(getByRole('button', { name: 'Open the calendar: Report day' })).toBeDisabled();
  });

  it('dar kapta öbür alanlarla aynı yerde biter, genişte tarih kadar yer tutar', async () => {
    const box = (screen: Awaited<ReturnType<typeof render>>) => styleOf(screen.getByLabelText('First day').parent!.parent!);
    const narrow = await render(
      <ContainerScope reached={[]}>
        <DatePicker label="First day" />
      </ContainerScope>,
    );
    expect(box(narrow)).toMatchObject({ minWidth: '100%', maxWidth: '100%' });
    await narrow.unmount();
    const wide = await render(
      <ContainerScope reached={['sm']}>
        <DatePicker label="First day" />
      </ContainerScope>,
    );
    expect(box(wide)).toMatchObject({ minWidth: 0, maxWidth: '100%' });
  });

  it('alçak ekranda takvim seçili günü göstererek açılır', async () => {
    type Box = { scrollTo: (to: object) => void; measureInWindow: (done: (x: number, y: number, width: number, height: number) => void) => void };
    const scrollTo = jest.spyOn(ScrollView.prototype as unknown as Box, 'scrollTo').mockImplementation(() => {});
    // Sahte ölçü bütün kutularda ortaktır: kayan kutu ile gün, kaydırma işlevinden ayrılır.
    const measure = jest.spyOn(ScrollView.prototype as unknown as Box, 'measureInWindow').mockImplementation(function (this: object, done) {
      if ('scrollTo' in this) done(0, 100, 375, 200);
      else done(0, 500, 48, 48);
    });
    const { container, getByRole } = await render(<DatePicker label="Report day" defaultValue="2026-12-28" />, adult);
    await user.press(getByRole('button', { name: 'Open the calendar: Report day' }));
    await fireEvent(container.queryAll((node) => node.type === 'RCTScrollView')[0]!, 'layout', { nativeEvent: { layout: { x: 0, y: 0, width: 375, height: 200 } } });
    // Panelin 100-300 arası görünür, gün 500-548 arasındadır: ortaya gelir.
    expect(scrollTo).toHaveBeenLastCalledWith({ y: 324, animated: false });
    scrollTo.mockRestore();
    measure.mockRestore();
  });
});
