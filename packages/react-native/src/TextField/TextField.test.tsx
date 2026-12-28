import { AccessibilityInfo, StyleSheet } from 'react-native';
import { fireEvent, userEvent } from '@testing-library/react-native';
import type { TestInstance } from 'test-renderer';
import { render } from '../../test/render.tsx';
import { TextField } from './TextField.tsx';

const user = userEvent.setup();

describe('TextField', () => {
  it('alan dolunca neden yazılmadığını bir kez söyler', async () => {
    const say = jest.spyOn(AccessibilityInfo, 'announceForAccessibilityWithOptions').mockClear();
    const { getByLabelText } = await render(<TextField label="Class" maxLength={4} defaultValue="To" />);
    await user.type(getByLabelText('Class'), 'f');
    expect(say).not.toHaveBeenCalled();
    await user.type(getByLabelText('Class'), 'y');
    expect(say.mock.calls.map(([text]) => text)).toEqual(['The field is full.']);
  });

  it('adı, açıklaması ve sonucu ekran okuyucuya bağlıdır', async () => {
    const { getByLabelText } = await render(<TextField label="Email" description="One report a week." status="not-yet" message="Add the part after the @ sign." />, { audience: 'adult' });
    expect(getByLabelText('Email').props.accessibilityHint).toBe('One report a week. Add the part after the @ sign.');
  });

  it('salt okunur alan bunu ekran okuyucuya söyler', async () => {
    const { getByLabelText } = await render(<TextField label="School code" defaultValue="4A-RIVER" readOnly />);
    expect(getByLabelText('School code').props.accessibilityHint).toBe('Read-only.');
  });

  it('yazılanı bildirir ve kalan harfi söyler', async () => {
    const onChange = jest.fn();
    const { getByLabelText, getByText } = await render(<TextField label="Class" maxLength={12} onChange={onChange} />);
    await user.type(getByLabelText('Class'), 'Blue');
    expect(onChange).toHaveBeenLastCalledWith('Blue');
    expect(getByText('8 characters left', { includeHiddenElements: true })).toBeOnTheScreen();
  });

  it('klavyede "Bitti" formu gönderir', async () => {
    const onSubmit = jest.fn();
    const { getByLabelText } = await render(<TextField label="Class" defaultValue="Blue" onSubmit={onSubmit} />);
    await user.type(getByLabelText('Class'), '', { submitEditing: true });
    expect(onSubmit).toHaveBeenCalledWith('Blue');
  });

  it('doğru klavyeyi açar, çocukta eski yanıt önermez', async () => {
    const { getByLabelText } = await render(<TextField label="Email" kind="email" />);
    expect(getByLabelText('Email').props).toMatchObject({ inputMode: 'email', autoCapitalize: 'none', autoComplete: 'off' });
  });

  it('kapalıyken birim yazıyla birlikte solar', async () => {
    const { getByLabelText, getByText } = await render(<TextField label="Goal" suffix="words" defaultValue="20" disabled />, { theme: 'dark' });
    const inkOf = (part: TestInstance) => StyleSheet.flatten(part.props.style).color;
    expect(inkOf(getByText('words', { includeHiddenElements: true }))).toBe(inkOf(getByLabelText('Goal')));
  });

  it('girişin kendi eni vardır, dar kutuda daralır', async () => {
    const { getByLabelText } = await render(<TextField label="City" />);
    const { flex, flexBasis, flexShrink } = StyleSheet.flatten(getByLabelText('City').props.style);
    expect(flex).toBeUndefined();
    expect(flexBasis).toBeGreaterThan(0);
    expect(flexShrink).toBe(1);
  });

  it('alandan çıkınca yazılanla haber verir', async () => {
    const onBlur = jest.fn();
    const { getByLabelText } = await render(<TextField label="Email" onBlur={onBlur} />);
    await fireEvent.changeText(getByLabelText('Email'), 'name');
    expect(onBlur).not.toHaveBeenCalled();
    await fireEvent(getByLabelText('Email'), 'blur');
    expect(onBlur.mock.calls).toEqual([['name']]);
  });

  it('sınırı aşan ilk değerde kalan harf eksiye düşmez', async () => {
    const { getByText } = await render(<TextField label="Class" defaultValue="Blue Class" maxLength={4} />);
    expect(getByText('The field is full.', { includeHiddenElements: true })).toBeOnTheScreen();
  });
});
