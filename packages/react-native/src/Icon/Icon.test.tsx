import { iconSizes } from '@tofygo/core';
import { StarIcon } from '@tofygo/icons';
import { render } from '../../test/render.tsx';
import { Icon } from './Icon.tsx';

/** Hareketli çizimde ikonun altına kareleri taşıyan katmanlar girer. */
const moves = (tree: unknown) => JSON.stringify(tree).includes('animationName');

describe('Icon', () => {
  it('adı yoksa okuyucu atlar, varsa resim olarak okur', async () => {
    const { getByRole, getByTestId, queryAllByRole } = await render(
      <>
        <Icon icon={StarIcon} testID="plain" />
        <Icon icon={StarIcon} label="Favourite" />
      </>,
    );
    expect(getByRole('img', { name: 'Favourite' })).toBeOnTheScreen();
    expect(queryAllByRole('img')).toHaveLength(1);
    expect(getByTestId('plain', { includeHiddenElements: true })).toHaveProp('aria-hidden', true);
  });

  it('boylar 24, 32 ve 48 px', async () => {
    const { getByTestId } = await render(
      <>
        {iconSizes.map((size) => (
          <Icon key={size} icon={StarIcon} size={size} testID={size} label={size} />
        ))}
      </>,
    );
    iconSizes.forEach((size, index) => expect(getByTestId(size)).toHaveStyle({ width: [24, 32, 48][index], height: [24, 32, 48][index] }));
  });

  it('hareket yalnızca istenince oynar, azaltılmış harekette hiç oynamaz', async () => {
    const { toJSON, update } = await render(<Icon icon={StarIcon} playKey={1} />);
    expect(moves(toJSON())).toBe(false);
    await update(<Icon icon={StarIcon} playKey={2} />);
    expect(moves(toJSON())).toBe(true);
    // Tur bitince ikon kendi hâline döner: menünün oku yukarıda kalmaz.
    expect(JSON.stringify(toJSON())).toContain('"animationFillMode":"none"');
    const still = await render(<Icon icon={StarIcon} playing />, { motion: 'reduce' });
    expect(moves(still.toJSON())).toBe(false);
  });
});
