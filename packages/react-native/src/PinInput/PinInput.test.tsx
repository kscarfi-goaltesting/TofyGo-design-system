import { fireEvent } from '@testing-library/react-native';
import { render } from '../../test/render.tsx';
import { PinInput } from './PinInput.tsx';

describe('PinInput', () => {
  it('tek alandır, kaç karakter istediğini söyler', async () => {
    const { getByLabelText } = await render(<PinInput label="Class code" description="Your teacher has it." />);
    const input = getByLabelText('Class code');
    expect(input.props.accessibilityHint).toBe('Your teacher has it. 4 digits');
    expect(input).toHaveProp('autoComplete', 'off');
  });

  it('yapıştırılan kod ayıklanır, dolunca bir kez haber verir', async () => {
    const onComplete = jest.fn();
    const { getByLabelText, getByText } = await render(<PinInput label="Class code" length={6} onComplete={onComplete} />);
    await fireEvent.changeText(getByLabelText('Class code'), '12-34 56');
    expect(getByText('6', { includeHiddenElements: true })).toBeOnTheScreen();
    expect(onComplete.mock.calls).toEqual([['123456']]);
  });

  it('gizli kod yazıda görünmez, yetişkine mesajdaki kod önerilir', async () => {
    const { getByLabelText, queryByText } = await render(<PinInput label="Parent code" secret defaultValue="24" />, { audience: 'adult' });
    expect(queryByText('2', { includeHiddenElements: true })).toBeNull();
    expect(getByLabelText('Parent code')).toHaveProp('secureTextEntry', true);
    expect(getByLabelText('Parent code')).toHaveProp('autoComplete', 'one-time-code');
  });
});
