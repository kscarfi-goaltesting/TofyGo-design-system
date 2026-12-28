import { createRef } from 'react';
import type { HostInstance } from 'react-native';
import { render } from '../../test/render.tsx';
import { styleOf } from '../../test/style-of.ts';
import { TextField } from '../TextField/TextField.tsx';
import { HintText } from './HintText.tsx';

describe('HintText', () => {
  it('hazır alanın açıklamasıyla aynı görünür', async () => {
    const { getByText } = await render(
      <>
        <TextField label="Class name" description="Everyone in the class sees it." />
        <HintText>It stands next to the class name.</HintText>
      </>,
    );
    // Hazır alanın açıklamasını girişin kendisi söyler, yazısı okuyucudan gizlidir.
    const [ready, own] = [getByText('Everyone in the class sees it.', { includeHiddenElements: true }), getByText('It stands next to the class name.')];
    expect(styleOf(own)).toEqual(styleOf(ready));
  });

  it('kök prop’larını alır', async () => {
    const ref = createRef<HostInstance>();
    const { getByTestId } = await render(
      <HintText ref={ref} id="hint" testID="hint" style={{ marginTop: 12 }}>
        At most {12} letters.
      </HintText>,
    );
    const hint = getByTestId('hint');
    expect(hint).toHaveTextContent('At most 12 letters.');
    expect(hint.props.nativeID ?? hint.props.id).toBe('hint');
    expect(styleOf(hint).marginTop).toBe(12);
    expect(ref.current).not.toBeNull();
  });
});
