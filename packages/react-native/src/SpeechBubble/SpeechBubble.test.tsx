import { fireEvent } from '@testing-library/react-native';
import type { TextStyle } from 'react-native';
import { enMessages } from '@ds/core';
import { render } from '../../test/render.tsx';
import { styleOf } from '../../test/style-of.ts';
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

  it('kelimenin ortasında biten satırda yazı küçülür, kelime bölünmez', async () => {
    const lines = (...parts: [string, number][]) => ({ nativeEvent: { lines: parts.map(([text, width]) => ({ text, width })) } });
    const { getByText } = await render(<SpeechBubble size="lg">Ready for Istanbul?</SpeechBubble>);
    const says = () => getByText('Ready for Istanbul?');
    const size = () => (styleOf(says()) as TextStyle).fontSize!;
    const whole = size();
    await fireEvent(says(), 'textLayout', lines(['Ready for ', 90], ['Istanbul?', 90]));
    expect(size()).toBe(whole);
    await fireEvent(says(), 'textLayout', lines(['Ready for ', 80], ['Istanb', 80], ['ul?', 30]));
    expect(size()).toBeLessThan(whole);
  });
});
