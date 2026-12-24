import { StyleSheet } from 'react-native';
import { render } from '../../test/render.tsx';
import { Stack } from '../Stack/Stack.tsx';
import { Text } from '../Text/Text.tsx';
import { Divider } from './Divider.tsx';

describe('Divider', () => {
  it('ekran okuyucu çizgiyi atlar', async () => {
    const { getByTestId, queryByTestId } = await render(
      <Stack>
        <Text>Reading</Text>
        <Divider testID="line" />
        <Text>Listening</Text>
      </Stack>,
    );
    expect(queryByTestId('line')).toBeNull();
    expect(getByTestId('line', { includeHiddenElements: true })).toBeOnTheScreen();
  });

  it('kalınlığı ölçekten gelir, boyu dizinin öbür yönüdür', async () => {
    const { getByTestId } = await render(
      <Stack align="center">
        <Divider testID="across" />
        <Stack direction="horizontal">
          <Divider testID="down" orientation="vertical" />
        </Stack>
      </Stack>,
    );
    const style = (id: string) => StyleSheet.flatten(getByTestId(id, { includeHiddenElements: true }).props.style) as Record<string, unknown>;
    expect(style('across')).toMatchObject({ height: 2, alignSelf: 'stretch' });
    expect(style('across').width).toBeUndefined();
    expect(style('down')).toMatchObject({ width: 2, alignSelf: 'stretch' });
    expect(style('down').height).toBeUndefined();
  });
});
