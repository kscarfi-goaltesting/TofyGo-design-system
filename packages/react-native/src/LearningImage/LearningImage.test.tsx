import { render } from '../../test/render.tsx';
import { LearningImage } from './LearningImage.tsx';

describe('LearningImage', () => {
  it('görselin anlatımı ve altındaki cümle ayrı ayrı okunur', async () => {
    const { getByRole, getByText } = await render(<LearningImage source="house.webp" alt="A glass house full of plants" caption="The sun warms the air inside." />);
    expect(getByRole('img', { name: 'A glass house full of plants' })).toBeOnTheScreen();
    expect(getByText('The sun warms the air inside.')).toBeOnTheScreen();
  });

  it('kelime ve sahne çizimi adını verilen anlatımdan alır', async () => {
    const { getByRole, queryByLabelText, update } = await render(<LearningImage word="umbrella" alt="Something for rainy days" />);
    expect(getByRole('img', { name: 'Something for rainy days' })).toBeOnTheScreen();
    expect(queryByLabelText(/umbrella/i)).toBeNull();
    await update(<LearningImage scene="london" alt="A rainy street" />);
    expect(getByRole('img', { name: 'A rainy street' })).toBeOnTheScreen();
  });

  it('görsel yoksa yerinde anlatımı yazar', async () => {
    const { getByText } = await render(<LearningImage source="" alt="Rooms under the ground" />);
    expect(getByText('Rooms under the ground')).toBeOnTheScreen();
  });
});
