import { useState } from 'react';
import { AccessibilityInfo, StyleSheet, type ViewStyle } from 'react-native';
import { userEvent, waitFor } from '@testing-library/react-native';
import { resetWarnings, type PickedFile, type UploadItem } from '@ds/core';
import { getTokens } from '@ds/tokens/native';
import { render } from '../../test/render.tsx';
import { FileUpload } from './FileUpload.tsx';

const user = userEvent.setup();
const adult = { audience: 'adult' } as const;
const hidden = { includeHiddenElements: true };
const file = (name: string, bytes = 2048): PickedFile => ({ name, bytes, uri: `file:///${name}` });
const items: UploadItem[] = [
  { id: 'a', name: 'grade-3.csv', bytes: 2048, state: 'done' },
  { id: 'b', name: 'grade-4.csv', bytes: 4096, state: 'loading', progress: 0.5 },
  { id: 'c', name: 'grade-5.csv', bytes: 4096, state: 'failed' },
];

describe('FileUpload', () => {
  it('uygulamanın seçicisini açar; uymayan dosya ne yapılacağını söyler', async () => {
    const onPick = jest.fn();
    const openPicker = jest.fn(() => Promise.resolve([file('class.csv'), file('photo.png')]));
    const { getByRole, getByText } = await render(<FileUpload label="Class list" multiple accept={['.csv']} onPick={onPick} openPicker={openPicker} />, adult);
    const zone = getByRole('button', { name: /^Class list: Choose/ });
    expect(zone).toHaveAccessibleName('Class list: Choose files, CSV');
    await user.press(zone);
    await waitFor(() => expect(onPick).toHaveBeenCalledWith([file('class.csv')]));
    expect(getByText('photo.png is another file type. Choose CSV.', hidden)).toBeTruthy();
  });

  it('seçici verilmediyse ya da alan kapalıysa buton çalışmaz', async () => {
    const { getByRole, update } = await render(<FileUpload label="Class list" onPick={() => {}} />, adult);
    expect(getByRole('button', { name: /^Class list: Choose/ })).toBeDisabled();
    await update(<FileUpload label="Class list" disabled onPick={() => {}} openPicker={() => Promise.resolve([])} />);
    expect(getByRole('button', { name: /^Class list: Choose/ })).toBeDisabled();
  });

  it.each(['light', 'dark'] as const)('dosya yerinin zemini öbür alanlarınkiyle aynıdır, kapalıyken de; içindeki buton basılınca da zeminden ayrılır (%s)', async (theme) => {
    const { field, fileUpload } = getTokens({ theme, audience: 'adult' });
    const drawn = (disabled: boolean) => <FileUpload label="Class list" disabled={disabled} onPick={() => {}} openPicker={async () => []} />;
    const { getByRole, update } = await render(drawn(false), { ...adult, theme });
    const ground = () => (StyleSheet.flatten(getByRole('button', { name: /^Class list: Choose/ }).props['style'] as ViewStyle) as ViewStyle).backgroundColor;
    expect(ground()).toBe(field.fill);
    await update(drawn(true));
    expect(ground()).toBe(field.disabledFill);
    expect([fileUpload.fill, fileUpload.pressed]).not.toContain(fileUpload.chooseFill);
  });

  it('her dosya bir satırdır: süren iş çubukla, yarıda kalan yeniden dene butonuyla', async () => {
    const onRetry = jest.fn();
    const onRemove = jest.fn();
    const { getByRole, getByText } = await render(<FileUpload label="Class list" multiple files={items} onPick={() => {}} onRetry={onRetry} onRemove={onRemove} />, adult);
    expect(getByRole('progressbar', { name: 'Uploading grade-4.csv' })).toBeTruthy();
    expect(getByText('2 / 4 KB', hidden)).toBeTruthy();
    expect(getByText('grade-5.csv stopped halfway. Try again.')).toBeTruthy();
    await user.press(getByRole('button', { name: 'Try again: grade-5.csv' }));
    expect(onRetry).toHaveBeenCalledWith('c');
    await user.press(getByRole('button', { name: 'Remove grade-3.csv' }));
    expect(onRemove).toHaveBeenCalledWith('a');
  });

  it('tek dosyalık alanda dosya varken yer kapanır', async () => {
    const { queryByRole, update } = await render(<FileUpload label="Class list" files={items.slice(0, 1)} onPick={() => {}} openPicker={() => Promise.resolve([])} />, adult);
    expect(queryByRole('button', { name: /^Class list: Choose/ })).toBeNull();
    await update(<FileUpload label="Class list" files={[]} onPick={() => {}} openPicker={() => Promise.resolve([])} />);
    expect(queryByRole('button', { name: /^Class list: Choose/ })).toBeTruthy();
  });

  it('kaldırma butonu satırıyla gidince okuyucunun imleci sıradaki satıra, satır kalmayınca dosya yerine geçer', async () => {
    const focus = jest.spyOn(AccessibilityInfo, 'sendAccessibilityEvent').mockImplementation(() => {});
    const focused = () => (focus.mock.lastCall![0] as unknown as { props: { accessibilityLabel?: string } }).props.accessibilityLabel;
    function Live() {
      const [files, setFiles] = useState(items);
      return <FileUpload label="Class list" multiple files={files} onPick={() => {}} openPicker={async () => []} onRemove={(id) => setFiles((held) => held.filter((file) => file.id !== id))} />;
    }
    const { getByRole } = await render(<Live />, adult);
    await user.press(getByRole('button', { name: 'Remove grade-4.csv' }));
    expect(focused()).toBe('Remove grade-5.csv');
    await user.press(getByRole('button', { name: 'Remove grade-5.csv' }));
    expect(focused()).toBe('Remove grade-3.csv');
    await user.press(getByRole('button', { name: 'Remove grade-3.csv' }));
    expect(focused()).toMatch(/^Class list: Choose files/);
    focus.mockRestore();
  });

  it('çocuk ekranında durmaz: geliştiriciyi bir kez uyarır, yetişkin ekranında susar', async () => {
    resetWarnings();
    const warn = jest.spyOn(console, 'warn').mockImplementation(() => {});
    const parts = (
      <>
        <FileUpload label="Word list" openPicker={async () => []} onPick={() => {}} />
        <FileUpload label="Class list" openPicker={async () => []} onPick={() => {}} />
      </>
    );
    await render(parts, { audience: 'adult' });
    expect(warn).not.toHaveBeenCalled();
    await render(parts);
    expect(warn).toHaveBeenCalledTimes(1);
    warn.mockRestore();
  });
});
