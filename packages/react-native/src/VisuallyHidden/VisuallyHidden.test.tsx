import { AccessibilityInfo, Platform } from 'react-native';
import { render } from '../../test/render.tsx';
import { Heading } from '../Heading/Heading.tsx';
import { VisuallyHidden } from './VisuallyHidden.tsx';

describe('VisuallyHidden', () => {
  it('ekran okuyucu okur, ekranda 1 px yer tutar', async () => {
    const { getByText } = await render(<VisuallyHidden>3 of 5 questions</VisuallyHidden>);
    expect(getByText('3 of 5 questions')).toHaveStyle({ width: 1, height: 1, position: 'absolute' });
  });

  it('başlık kendi rolüyle kalır', async () => {
    const { getByRole } = await render(
      <VisuallyHidden>
        <Heading level={2}>Words for today</Heading>
      </VisuallyHidden>,
    );
    expect(getByRole('heading', { name: 'Words for today' })).toBeTruthy();
  });

  it('iOS’ta değişen yazı söylenir, ilk çizimde susar', async () => {
    const say = jest.spyOn(AccessibilityInfo, 'announceForAccessibilityWithOptions').mockImplementation(() => {});
    const { update } = await render(<VisuallyHidden live="polite">One word found</VisuallyHidden>);
    expect(Platform.OS).toBe('ios');
    expect(say).not.toHaveBeenCalled();
    await update(<VisuallyHidden live="polite">Two words found</VisuallyHidden>);
    expect(say).toHaveBeenCalledWith('Two words found', { queue: true });
    say.mockRestore();
  });
});
