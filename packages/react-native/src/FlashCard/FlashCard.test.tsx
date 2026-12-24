import { userEvent } from '@testing-library/react-native';
import type { CreateAudio } from '@tofygo/core';
import { render } from '../../test/render.tsx';
import { FlashCard } from './FlashCard.tsx';

const user = userEvent.setup();

describe('FlashCard', () => {
  it('hangi yüzün açık olduğunu söyler ve döner', async () => {
    const onFlip = jest.fn();
    const { getByRole, onSound } = await render(<FlashCard text="umbrella" word="umbrella" back="It keeps you dry." onFlip={onFlip} />);
    const button = getByRole('button', { name: 'Front side. umbrella' });
    expect(button.props.accessibilityHint).toBe('Turn the card');
    await user.press(button);
    expect(getByRole('button', { name: 'Back side. It keeps you dry.' })).toBeTruthy();
    await user.press(getByRole('button'));
    expect(onFlip.mock.calls).toEqual([[true], [false]]);
    expect(onSound).toHaveBeenCalledWith('card-flip');
  });

  it('uygulama yönetiyorsa kart kendiliğinden dönmez', async () => {
    const { getByRole } = await render(<FlashCard text="key" back="It opens a door." flipped={false} />);
    await user.press(getByRole('button'));
    expect(getByRole('button', { name: 'Front side. key' })).toBeTruthy();
  });

  it('dinlemek kartı çevirmez', async () => {
    const play = jest.fn();
    const createAudio: CreateAudio = () => ({ play, pause: jest.fn(), seek: jest.fn(), setRate: jest.fn(), dispose: jest.fn() });
    const { getByRole } = await render(<FlashCard text="key" back="It opens a door." audio="key.mp3" />, { createAudio });
    await user.press(getByRole('button', { name: 'Listen: key' }));
    expect(play).toHaveBeenCalledTimes(1);
    expect(getByRole('button', { name: 'Front side. key' })).toBeTruthy();
  });

  it('Türkçe arka yüz Türkçe okunur', async () => {
    const { getByRole } = await render(<FlashCard text="key" back="anahtar" backLang="tr" defaultFlipped />);
    expect(getByRole('button').props.accessibilityLanguage).toBe('tr');
  });
});
