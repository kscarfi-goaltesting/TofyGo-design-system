import { enMessages } from '@ds/core';
import { render } from '../../test/render.tsx';
import { SpeechBubble } from './SpeechBubble.tsx';

const { says } = enMessages.SpeechBubble;

describe('SpeechBubble', () => {
  it('sözün sahibini okuyucu öğrenir, ekranda yazmaz', async () => {
    const { getByLabelText, getByText, queryByText } = await render(<SpeechBubble>Ready for Istanbul?</SpeechBubble>);
    expect(getByLabelText(`${says} Ready for Istanbul?`)).toBeOnTheScreen();
    expect(getByText('Ready for Istanbul?')).toBeOnTheScreen();
    expect(queryByText(says, { exact: false })).toBeNull();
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
