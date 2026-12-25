import { act, fireEvent, type RenderResult } from '@testing-library/react-native';
import { Dimensions, StyleSheet, type ViewStyle } from 'react-native';
import { letterWidth, longestWord } from '@ds/core';
import { getTokens } from '@ds/tokens/native';
import { render } from '../../test/render.tsx';
import { giveRoom, roomIn } from '../../test/room.ts';
import { styleOf } from '../../test/style-of.ts';
import { Alert } from '../Alert/Alert.tsx';
import { HintButton } from '../HintButton/HintButton.tsx';
import { Table } from '../Table/Table.tsx';

type Host = RenderResult['container'];
const up = (node: Host | null, steps: number): Host => (steps === 0 ? node! : up(node!.parent, steps - 1));
/** Sahte pencerede yazı iki kattır. */
const wide = (word: string, fontSize: number) => Math.ceil(longestWord(word) * letterWidth * fontSize * 2);
const { notice, speechBubble, type } = getTokens({ theme: 'light' });

describe('en uzun kelime yanına sığmıyorsa alta iner', () => {
  it('Alert: ikonlu satır bölünür, yazının tabanı en uzun kelimesidir', async () => {
    const { getByText } = await render(<Alert title="Your microphone is off">You can still listen.</Alert>);
    const text = up(getByText('Your microphone is off'), 1);
    expect(styleOf(text)).toMatchObject({ flexGrow: 1, flexShrink: 1, width: wide('microphone', notice.type.title.fontSize) });
    expect(styleOf(up(text, 1)).flexWrap).toBe('wrap');
  });

  it('HintButton: balon doğal eninde başlar, dar kalırsa karakterin altına iner', async () => {
    const { getByLabelText } = await render(<HintButton hint="He says it after because" defaultOpen />);
    const holder = () => up(getByLabelText(/He says it after because/), 1);
    const least = wide('because', speechBubble.type.md.fontSize) + 2 * speechBubble.paddingInline.md;
    await giveRoom(holder(), least + 1);
    expect(styleOf(holder())).toEqual({ flexShrink: 1 });
    await giveRoom(holder(), least - 20);
    expect(styleOf(holder()).width).toBe(least);
    expect(styleOf(up(holder(), 1))).toMatchObject({ flexWrap: 'wrap', alignSelf: 'stretch' });
  });

  it('HintButton: telefon dönünce balon yeniden karakterin yanına çıkar', async () => {
    const [window, screen] = [Dimensions.get('window'), Dimensions.get('screen')];
    const { getByLabelText } = await render(<HintButton hint="He says it after because" defaultOpen />);
    const holder = () => up(getByLabelText(/He says it after because/), 1);
    await giveRoom(holder(), 60);
    expect(styleOf(holder()).width).toBeGreaterThan(60);
    await act(async () => Dimensions.set({ window: { ...window, width: 844 }, screen }));
    expect(styleOf(holder())).toEqual({ flexShrink: 1 });
    await act(async () => Dimensions.set({ window, screen }));
  });

  it('HintButton: kutu yeni enini pencereden önce bildirse de ölçü kaybolmaz, ölçen kutu yeniden doğar', async () => {
    const [window, screen] = [Dimensions.get('window'), Dimensions.get('screen')];
    const { getByLabelText } = await render(<HintButton hint="He says it after because" defaultOpen />);
    const holder = () => up(getByLabelText(/He says it after because/), 1);
    await giveRoom(holder(), 60);
    // Dar olduğu eski pencerenin adına yazıldı. Pencere sonra değişir: aynı boydaki kutu bir daha bildirmez, yenisi bildirir.
    expect(roomIn(holder())).toBeUndefined();
    await act(async () => Dimensions.set({ window: { ...window, width: 360 }, screen }));
    expect(roomIn(holder())).toBeDefined();
    await giveRoom(holder(), 60);
    expect(styleOf(holder()).width).toBeGreaterThan(60);
    await act(async () => Dimensions.set({ window, screen }));
  });

  it('Table: dar kapta değer adın yanına sığmazsa alta iner, sağda kalır', async () => {
    const { getByText, getByTestId } = await render(
      <Table testID="table" caption="Children" rowId={(row) => row.name} rowLabel={(row) => row.name} rows={[{ name: 'Ada', words: 'museum, map' }]} columns={[{ id: 'name', header: 'Child', cell: (row) => row.name }, { id: 'words', header: 'Words to look at again', cell: (row) => row.words }]} />,
    );
    await fireEvent(getByTestId('table'), 'layout', { nativeEvent: { layout: { x: 0, y: 0, width: 312, height: 400 } } });
    const name = getByText('Words to look at again');
    expect((StyleSheet.flatten(name.props.style) as ViewStyle).width).toBe(wide('Words', type.helper.fontSize));
    expect(styleOf(up(name, 1)).flexWrap).toBe('wrap');
    expect(styleOf(up(getByText('museum, map'), 1))).toMatchObject({ marginStart: 'auto', maxWidth: '100%' });
  });
});
