import { StyleSheet } from 'react-native';
import { enMessages, qrCode, qrCodeSizes, qrPath, resetWarnings } from '@ds/core';
import { render } from '../../test/render.tsx';
import { QRCode } from './QRCode.tsx';

const link = 'https://example.com/join/4A?code=RIVER27';
const label = 'Scan to join class 4A';
const adult = { audience: 'adult' } as const;
const drawn = (tree: unknown) => JSON.stringify(tree);

beforeEach(resetWarnings);
afterEach(() => jest.restoreAllMocks());

describe('QRCode', () => {
  it('ekran okuyucu ne işe yaradığını söyler, elle yazılacak kod seçilir', async () => {
    const { getByRole, getByText } = await render(<QRCode value={link} label={label} caption="RIVER 27" />, adult);
    expect(getByRole('img', { name: label })).toBeOnTheScreen();
    expect(getByText('RIVER 27')).toHaveProp('selectable', true);
  });

  it('çekirdeğin karelerini çizer, üç köşesi yerindedir, çevresinde dört karelik boşluk vardır', async () => {
    const { toJSON } = await render(<QRCode value={link} label={label} />, adult);
    const code = qrCode(link)!;
    const tree = drawn(toJSON());
    expect(tree).toContain(qrPath(code, { skipCorners: true }));
    for (const at of ['0 0', `${code.size - 7} 0`, `0 ${code.size - 7}`]) expect(tree).toContain(`M${at}m2 0h3`);
    expect(tree).toMatch(new RegExp(`"minX":-4,"minY":-4,"vbWidth":${code.size + 8},"vbHeight":${code.size + 8}|"viewBox":"-4 -4 ${code.size + 8} ${code.size + 8}"`));
  });

  it('baskı payı kodu sıklaştırır', async () => {
    const { toJSON } = await render(<QRCode value={link} label={label} level="Q" />, adult);
    expect(drawn(toJSON())).toContain(qrPath(qrCode(link, 'Q')!, { skipCorners: true }));
  });

  it('kartın ve karelerin rengi temayla değişmez', async () => {
    const ground = async (theme: 'light' | 'dark') => {
      const { getByTestId } = await render(<QRCode value={link} label={label} testID="join" />, { ...adult, theme });
      return StyleSheet.flatten(getByTestId('join').props.style).backgroundColor;
    };
    expect(await ground('light')).toBe('#ffffff');
    expect(await ground('dark')).toBe('#ffffff');
  });

  it('boylar büyür, kabını aşmaz', async () => {
    const sizes = [];
    for (const size of qrCodeSizes) {
      const { getByTestId } = await render(<QRCode value={link} label={label} size={size} testID="join" />, adult);
      const { width, maxWidth } = StyleSheet.flatten(getByTestId('join').props.style);
      expect([width, maxWidth]).toContain('100%');
      sizes.push([width, maxWidth].find((side) => typeof side === 'number') as number);
    }
    expect([...sizes].sort((a, b) => a - b)).toEqual(sizes);
    expect(new Set(sizes).size).toBe(3);
  });

  it('kod gelmeden okunacak resim yoktur, gelince çizilir', async () => {
    const { queryByRole, update } = await render(<QRCode value="" label={label} />, adult);
    expect(queryByRole('img', { name: label })).toBeNull();
    await update(<QRCode value={link} label={label} />);
    expect(queryByRole('img', { name: label })).toBeOnTheScreen();
  });

  it('sığmayan bağlantıda yanlış kod çizilmez, ne yapılacağı yazar', async () => {
    const warn = jest.spyOn(console, 'warn').mockImplementation(() => {});
    const { queryByRole, getByText } = await render(<QRCode value={'a'.repeat(700)} label={label} caption="RIVER 27" />, adult);
    expect(queryByRole('img', { name: label })).toBeNull();
    expect(getByText(enMessages.QRCode.tooLong)).toBeOnTheScreen();
    // Son satırda tek kelime kalmaz.
    expect(getByText(enMessages.QRCode.tooLong).props.textBreakStrategy).toBe('balanced');
    expect(getByText('RIVER 27')).toBeOnTheScreen();
    expect(warn).toHaveBeenCalledTimes(1);
  });
});
