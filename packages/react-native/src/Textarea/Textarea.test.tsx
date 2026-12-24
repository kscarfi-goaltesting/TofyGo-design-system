import { AccessibilityInfo, Dimensions, StyleSheet } from 'react-native';
import { fireEvent, userEvent } from '@testing-library/react-native';
import { render } from '../../test/render.tsx';
import { Textarea } from './Textarea.tsx';

const user = userEvent.setup();

describe('Textarea', () => {
  it('adı, açıklaması ve sonucu ekran okuyucuya bağlıdır', async () => {
    const { getByLabelText } = await render(<Textarea label="What did you see?" description="Two sentences are enough." status="not-yet" message="Add one more sentence." />);
    expect(getByLabelText('What did you see?').props.accessibilityHint).toBe('Two sentences are enough. Add one more sentence.');
  });

  it('birkaç satır alır ve yazılanı bildirir', async () => {
    const onChange = jest.fn();
    const { getByLabelText } = await render(<Textarea label="Story" onChange={onChange} />);
    expect(getByLabelText('Story').props.multiline).toBe(true);
    await user.type(getByLabelText('Story'), 'A cat.');
    expect(onChange).toHaveBeenLastCalledWith('A cat.');
  });

  it('en az ve en çok satır, telefonda büyütülmüş yazıyla birlikte uzar', async () => {
    const { getByLabelText } = await render(<Textarea label="Story" minRows={2} maxRows={4} />);
    const line = 27 * Dimensions.get('window').fontScale;
    expect(StyleSheet.flatten(getByLabelText('Story').props.style)).toMatchObject({ lineHeight: 27, minHeight: 2 * line + 16, maxHeight: 4 * line + 16 });
  });

  it('kalan harfi yazar, yalnızca alan dolunca söyler', async () => {
    const say = jest.spyOn(AccessibilityInfo, 'announceForAccessibilityWithOptions').mockClear();
    const { getByLabelText, getByText } = await render(<Textarea label="Note" maxLength={4} defaultValue="To" />);
    expect(getByText('2 characters left', { includeHiddenElements: true })).toBeOnTheScreen();
    await user.type(getByLabelText('Note'), 'f');
    expect(say).not.toHaveBeenCalled();
    await user.type(getByLabelText('Note'), 'y');
    expect(getByText('The field is full.', { includeHiddenElements: true })).toBeOnTheScreen();
    expect(say.mock.calls.map(([text]) => text)).toEqual(['The field is full.']);
  });

  it('kapalıyken yazılmaz', async () => {
    const onChange = jest.fn();
    const { getByLabelText } = await render(<Textarea label="Story" disabled defaultValue="A cat." onChange={onChange} />);
    await user.type(getByLabelText('Story'), 'x');
    expect(onChange).not.toHaveBeenCalled();
    expect(getByLabelText('Story').props['aria-disabled']).toBe(true);
  });

  it('alandan çıkınca yazılanla haber verir', async () => {
    const onBlur = jest.fn();
    const { getByLabelText } = await render(<Textarea label="Story" onBlur={onBlur} />);
    await fireEvent.changeText(getByLabelText('Story'), 'name');
    expect(onBlur).not.toHaveBeenCalled();
    await fireEvent(getByLabelText('Story'), 'blur');
    expect(onBlur.mock.calls).toEqual([['name']]);
  });
});
