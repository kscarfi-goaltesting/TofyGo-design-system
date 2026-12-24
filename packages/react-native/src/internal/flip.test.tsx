import { getTokens } from '@tofygo/tokens/native';
import { StyleSheet, Text } from 'react-native';
import { render } from '../../test/render.tsx';
import { Flip } from './flip.tsx';

describe('Flip', () => {
  it('ikinci yüz konumla kayar, kenar payıyla değil: pay verilirse kap daralınca eski eninde kalır', async () => {
    const { getByText } = await render(<Flip front={<Text>front</Text>} back={<Text>back</Text>} open turning={false} motion={getTokens().motion.flipSmall} />);
    const face = StyleSheet.flatten(getByText('back').parent!.props.style) as object;
    expect(face).toMatchObject({ width: '100%', start: '-100%' });
    expect(Object.keys(face).filter((name) => name.startsWith('margin'))).toEqual([]);
  });
});
