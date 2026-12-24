import { AccessibilityInfo } from 'react-native';
import { act, userEvent } from '@testing-library/react-native';
import { render } from '../../test/render.tsx';
import { SearchField } from './SearchField.tsx';

const user = userEvent.setup();

describe('SearchField', () => {
  it('arama alanıdır; klavyedeki "Ara" aratır', async () => {
    const onSubmit = jest.fn();
    const { getByRole } = await render(<SearchField label="Search words" defaultValue="cat" onSubmit={onSubmit} />);
    const field = getByRole('searchbox', { name: 'Search words' });
    expect(field.props).toMatchObject({ enterKeyHint: 'search', autoComplete: 'off', autoCorrect: false });
    await user.type(field, '', { submitEditing: true });
    expect(onSubmit).toHaveBeenCalledWith('cat');
  });

  it('silme butonu yalnızca yazı varken durur ve yazıyı siler', async () => {
    const onChange = jest.fn();
    const { getByRole, queryByRole, onSound } = await render(<SearchField label="Search words" onChange={onChange} />);
    expect(queryByRole('button')).toBeNull();
    await user.type(getByRole('searchbox'), 'cat');
    await user.press(getByRole('button', { name: 'Clear search' }));
    expect(onChange).toHaveBeenLastCalledWith('');
    expect(onSound).toHaveBeenCalledWith('tap');
    expect(queryByRole('button')).toBeNull();
  });

  it('sonuç sayısı değişince söylenir; sonuç yoksa ne yapılacağı yazar ve söylenir', async () => {
    const say = jest.spyOn(AccessibilityInfo, 'announceForAccessibilityWithOptions').mockClear();
    const said = () => say.mock.calls.map(([text]) => text);
    const { getByText, update } = await render(<SearchField label="Search words" value="c" resultCount={5} />);
    expect(said()).toEqual([]);
    await update(<SearchField label="Search words" value="ca" resultCount={2} />);
    expect(said()).toEqual(['2 results']);
    await update(<SearchField label="Search words" value="cax" resultCount={0} />);
    expect(getByText('No match. Try a shorter word.', { includeHiddenElements: true })).toBeOnTheScreen();
    expect(said()).toEqual(['2 results', 'No match. Try a shorter word.']);
  });

  it('kısa aramada büyüteç kalır, uzun aramada durum söylenir', async () => {
    jest.useFakeTimers();
    const say = jest.spyOn(AccessibilityInfo, 'announceForAccessibilityWithOptions').mockClear();
    await render(<SearchField label="Search words" value="cat" loading />);
    await act(async () => jest.advanceTimersByTime(900));
    expect(say).not.toHaveBeenCalled();
    await act(async () => jest.advanceTimersByTime(200));
    expect(say.mock.calls.map(([text]) => text)).toEqual(['Searching…']);
    jest.useRealTimers();
  });

  it('kapalıyken yazılmaz ve silinmez', async () => {
    const { getByRole, queryByRole } = await render(<SearchField label="Search words" disabled defaultValue="cat" />);
    expect(getByRole('searchbox').props.readOnly).toBe(true);
    expect(queryByRole('button')).toBeNull();
  });
});
