import { createRef } from 'react';
import type { HostInstance } from 'react-native';
import { render } from '../../test/render.tsx';
import { styleOf } from '../../test/style-of.ts';
import { TextField } from '../TextField/TextField.tsx';
import { Label } from './Label.tsx';

describe('Label', () => {
  it('hazır alanın etiketiyle aynı görünür', async () => {
    const { getByText } = await render(
      <>
        <TextField label="Class name" optional />
        <Label optional>Class badge</Label>
      </>,
    );
    // Hazır alanın etiketini girişin kendisi söyler, yazısı okuyucudan gizlidir.
    const [ready, own] = [getByText('Class name optional', { includeHiddenElements: true }), getByText('Class badge optional')];
    expect(styleOf(own)).toEqual(styleOf(ready));
  });

  it('ekran okuyucu yazıyı okur; `id` Android’de `aria-labelledby` ile gösterilir', async () => {
    const ref = createRef<HostInstance>();
    const { getByTestId } = await render(
      <Label ref={ref} id="badge-label" testID="label">
        Class {4}
      </Label>,
    );
    const label = getByTestId('label');
    expect(label).toHaveTextContent('Class 4');
    expect(label.props.nativeID ?? label.props.id).toBe('badge-label');
    expect(label.props['aria-hidden'] ?? label.props.accessibilityElementsHidden).toBeFalsy();
    expect(ref.current).not.toBeNull();
  });

  it('"optional" sözü ekranın dilindedir', async () => {
    const { getByText } = await render(<Label optional>Sınıfın rozeti</Label>, { locale: 'tr' });
    expect(getByText('Sınıfın rozeti isteğe bağlı')).toBeOnTheScreen();
  });

  it('dış kutunun yerini uygulama verir', async () => {
    const { getByText } = await render(<Label style={{ marginTop: 12 }}>Class badge</Label>);
    expect(styleOf(getByText('Class badge')).marginTop).toBe(12);
  });
});
