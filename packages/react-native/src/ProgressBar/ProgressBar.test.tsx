import { StyleSheet } from 'react-native';
import { resetWarnings } from '@ds/core';
import { render } from '../../test/render.tsx';
import { ProgressBar } from './ProgressBar.tsx';

describe('ProgressBar', () => {
  it('adını ve sayısını söyler', async () => {
    const screen = await render(<ProgressBar label="Words this week" value={6} max={10} />);
    expect(screen.getByRole('progressbar', { name: 'Words this week' })).toHaveAccessibilityValue({ min: 0, max: 10, now: 6, text: '6 of 10' });
    expect(screen.getByText('6 / 10')).toBeOnTheScreen();
  });

  it('sınırın dışına taşmaz, süresi bilinmeyende sayı vermez', async () => {
    const screen = await render(<ProgressBar label="Words" value={14} max={10} />);
    expect(screen.getByRole('progressbar')).toHaveAccessibilityValue({ now: 10 });
    await screen.update(<ProgressBar label="Words" value={null} max={10} />);
    expect(screen.getByRole('progressbar')).toHaveAccessibilityValue({ text: 'In progress' });
    expect(screen.getByRole('progressbar')).not.toHaveProp('aria-valuenow');
  });

  it('ad gizliyse sayı çubuğun yanındadır, gelmemiş işaretin yeri ayrılmaz', async () => {
    const { getByText, update } = await render(<ProgressBar label="Words" hideLabel value={2} max={4} />);
    expect(getByText('2 / 4').parent!.children).toHaveLength(1);
    await update(<ProgressBar label="Words" value={2} max={4} />);
    expect(getByText('2 / 4').parent!.children).toHaveLength(2);
  });

  it('çocuk ekranında yüzde yazılınca geliştiriciyi uyarır', async () => {
    resetWarnings();
    const warn = jest.spyOn(console, 'warn').mockImplementation(() => {});
    await render(<ProgressBar label="Words" value={40} valueLabel="40%" />);
    expect(warn).toHaveBeenCalledTimes(1);
    warn.mockRestore();
  });

  it('duran işin nedeni yazılmazsa geliştiriciyi uyarır', async () => {
    resetWarnings();
    const warn = jest.spyOn(console, 'warn').mockImplementation(() => {});
    await render(<ProgressBar label="Class list" value={6} max={10} status="danger" message="The upload stopped. Try again." />, { audience: 'adult' });
    expect(warn).not.toHaveBeenCalled();
    await render(<ProgressBar label="Class list" value={6} max={10} status="danger" />, { audience: 'adult' });
    expect(warn.mock.calls).toEqual([[expect.stringContaining('message')]]);
    warn.mockRestore();
  });

  it('adın en uzun kelimesi sayının yanına sığmıyorsa sayı alta iner', async () => {
    const roomFor = async (label: string) => {
      const { getByText } = await render(<ProgressBar label={label} value={6} max={10} />);
      expect(getByText(label).parent).toHaveStyle({ flexDirection: 'row', flexWrap: 'wrap' });
      return Number(StyleSheet.flatten(getByText(label).props.style).flexBasis);
    };
    const drawing = await roomFor('drawing');
    expect(drawing).toBeGreaterThan(0);
    // Yer ayıran yalnızca en uzun kelimedir: cümle uzayınca sayı alta inmez.
    expect(await roomFor('Saving your drawing')).toBe(drawing);
    expect(await roomFor('Pasaportundaki')).toBeGreaterThan(drawing);
  });

  it('cümle iki satıra inince ikon ilk satırın yanında kalır', async () => {
    const { getByText } = await render(<ProgressBar label="Class list" value={6} max={10} status="danger" message="The upload stopped. Try again." />, { audience: 'adult' });
    expect(getByText('The upload stopped. Try again.').parent).toHaveStyle({ flexDirection: 'row', alignItems: 'flex-start' });
  });
});
