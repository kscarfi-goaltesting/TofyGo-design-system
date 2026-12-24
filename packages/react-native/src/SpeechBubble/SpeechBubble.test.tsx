import { render } from '../../test/render.tsx';
import { SpeechBubble } from './SpeechBubble.tsx';

describe('SpeechBubble', () => {
  it('sözün sahibini okuyucu öğrenir, ekranda yazmaz', async () => {
    const { getByLabelText, getByText, queryByText } = await render(<SpeechBubble>Ready for Istanbul?</SpeechBubble>);
    expect(getByLabelText('Tofy says: Ready for Istanbul?')).toBeOnTheScreen();
    expect(getByText('Ready for Istanbul?')).toBeOnTheScreen();
    expect(queryByText(/Tofy says/)).toBeNull();
  });

  it('sözün dilini okuyucuya verir', async () => {
    const { getByTestId } = await render(
      <SpeechBubble testID="says" lang="tr">
        Haydi başlayalım.
      </SpeechBubble>,
    );
    expect(getByTestId('says').props.accessibilityLanguage).toBe('tr');
  });
});
