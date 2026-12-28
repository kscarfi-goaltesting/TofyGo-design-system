import { Fragment } from 'react';
import { act, fireEvent, userEvent } from '@testing-library/react-native';
import { MinusIcon, PlusIcon, SlowIcon, SubtitlesIcon } from '@ds/icons';
import { getTokens } from '@ds/tokens/native';
import { Dimensions, StyleSheet, type ViewStyle } from 'react-native';
import { render } from '../../test/render.tsx';
import { Button } from '../Button/Button.tsx';
import { IconButton } from '../IconButton/IconButton.tsx';
import { ToggleButton } from '../ToggleButton/ToggleButton.tsx';
import { Tooltip } from '../Tooltip/Tooltip.tsx';
import { RowContext } from '../internal/container.tsx';
import { ButtonGroup } from './ButtonGroup.tsx';

type Screen = Awaited<ReturnType<typeof render>>;
type Node = Screen['container'];
const styleOf = (node: Node): ViewStyle => StyleSheet.flatten(node.props.style as ViewStyle) ?? {};
const buttonsIn = (screen: Screen) => screen.container.queryAll((node) => node.props.role === 'button');
const isProbe = (node: Node) => typeof node.props.onLayout === 'function' && styleOf(node).position === 'absolute';
/** Grubun yerini ölçen kutu. */
const roomIn = (screen: Screen) => screen.getByTestId('group').queryAll(isProbe).find((node) => node.parent === screen.getByTestId('group'))!;
/** Butonların yazısı kadar dururken ölçüldüğü kutular. */
const probesIn = (screen: Screen) => screen.container.queryAll((node) => isProbe(node) && node !== roomIn(screen));
const measure = (node: Node, width: number) => fireEvent(node, 'layout', { nativeEvent: { layout: { x: 0, y: 0, width, height: 56 } } });
/** Telefonun yaptığı: önce yerin eni, sonra her butonun kendi eni gelir. */
async function place(screen: Screen, room: number, widths: number[]) {
  await measure(roomIn(screen), room);
  for (const [index, probe] of probesIn(screen).entries()) await measure(probe, widths[index]!);
}
const corners = (node: Node) => {
  const { borderTopStartRadius, borderTopEndRadius, borderBottomEndRadius, borderBottomStartRadius } = styleOf(node);
  return [borderTopStartRadius, borderTopEndRadius, borderBottomEndRadius, borderBottomStartRadius];
};
const { button, buttonGroup } = getTokens({ theme: 'light', contrast: 'normal', audience: 'child' });
/** Köşenin sayısını marka verir. Aynı sırayla `O` butonun kendi köşesi, `i` komşuya bakan küçük köşedir. */
const expected = (order: string) => [...order].map((corner) => (corner === 'O' ? button.radius.default : buttonGroup.radius));

const two = [
  <Button key="smaller" variant="secondary" icon={MinusIcon}>
    Smaller
  </Button>,
  <Button key="bigger" variant="secondary" icon={PlusIcon}>
    Bigger
  </Button>,
];

describe('ButtonGroup', () => {
  it('adını söyler, boyunu ve biçimini içindeki bütün butonlara verir', async () => {
    const screen = await render(
      <ButtonGroup testID="group" label="Text size" size="sm" shape="pill" layout="spaced">
        <Button size="xl" shape="rounded">
          Smaller
        </Button>
        <ToggleButton icon={SlowIcon}>Slow</ToggleButton>
      </ButtonGroup>,
    );
    expect(screen.getByTestId('group').props).toMatchObject({ role: 'group', 'aria-label': 'Text size' });
    for (const button of buttonsIn(screen)) expect(styleOf(button)).toMatchObject({ minHeight: 40, borderRadius: 20 });
  });

  it('bitişik grupta yalnızca dıştaki köşeler büyüktür; fragment içindeki buton da sayılır', async () => {
    const screen = await render(
      <ButtonGroup testID="group" label="Text size" shape="rounded">
        <Button>One</Button>
        <Fragment>
          <Button>Two</Button>
          <Button>Three</Button>
        </Fragment>
      </ButtonGroup>,
    );
    expect(buttonsIn(screen).map(corners)).toEqual([
      expected('OiiO'),
      expected('iiii'),
      expected('iOOi'),
    ]);
  });

  it('satıra sığmayan bitişik grup bir bütün olarak alt alta iner, açık kalan buton açık kalır', async () => {
    const screen = await render(
      <ButtonGroup testID="group" label="Reading help" shape="rounded">
        <ToggleButton icon={SubtitlesIcon}>Captions</ToggleButton>
        <ToggleButton icon={SlowIcon}>Slow</ToggleButton>
      </ButtonGroup>,
    );
    await place(screen, 342, [170, 132]);
    expect(corners(buttonsIn(screen)[0]!)).toEqual(expected('OiiO'));
    await userEvent.setup().press(screen.getByRole('button', { name: 'Captions' }));
    await measure(roomIn(screen), 280);
    expect(buttonsIn(screen).map(corners)).toEqual([
      expected('OOii'),
      expected('iiOO'),
    ]);
    // Butonlar yeniden doğmaz: durumları ve odakları yerinde kalır.
    expect(screen.getByRole('button', { name: 'Captions' })).toBeSelected();
    await measure(roomIn(screen), 342);
    expect(corners(buttonsIn(screen)[0]!)).toEqual(expected('OiiO'));
  });

  it('dizilişi ilk ölçüyle belli olan grup o zamana kadar görünmez; dizilişi belli olan hemen görünür', async () => {
    const screen = await render(
      <ButtonGroup testID="group" label="Text size">
        {two}
      </ButtonGroup>,
    );
    for (const button of buttonsIn(screen)) expect(button).not.toBeVisible();
    await place(screen, 200, [150, 140]);
    for (const button of buttonsIn(screen)) expect(button).toBeVisible();
    for (const known of [{ orientation: 'vertical' }, { layout: 'spaced' }] as const) {
      const group = await render(
        <ButtonGroup label="Text size" {...known}>
          {two}
        </ButtonGroup>,
      );
      for (const button of buttonsIn(group)) expect(button).toBeVisible();
    }
  });

  it('pencerenin eni değişince yer yeniden ölçülür: sığmayan grup ikiye bölünmüş kalmaz', async () => {
    const [window, device] = [Dimensions.get('window'), Dimensions.get('screen')];
    const turn = (width: number) => act(async () => Dimensions.set({ window: { ...window, width }, screen: device }));
    try {
      await turn(844);
      const screen = await render(
        <RowContext value>
          <ButtonGroup testID="group" label="Reading help" shape="rounded">
            <ToggleButton icon={SubtitlesIcon}>Captions</ToggleButton>
            <ToggleButton icon={SlowIcon}>Slow</ToggleButton>
          </ButtonGroup>
        </RowContext>,
      );
      await place(screen, 304, [170, 132]);
      await userEvent.setup().press(screen.getByRole('button', { name: 'Captions' }));
      const before = roomIn(screen);
      // Telefon önce eski çizimi yeni pencereye yerleştirir. Yeni çizimin eni aynı kaldığı için onu bir daha bildirmez.
      await measure(before, 280);
      await turn(390);
      expect(roomIn(screen)).not.toBe(before);
      expect(buttonsIn(screen)[0]).toBeVisible();
      await measure(roomIn(screen), 280);
      expect(buttonsIn(screen).map(corners)).toEqual([
        expected('OOii'),
        expected('iiOO'),
      ]);
      expect(screen.getByRole('button', { name: 'Captions' })).toBeSelected();
    } finally {
      await turn(window.width);
    }
  });

  it('alt alta duran ikonlar bir sütunda başlar; yan yanayken ve ikonsuz grupta yazı ortadadır', async () => {
    const screen = await render(
      <ButtonGroup testID="group" label="Text size">
        {two}
      </ButtonGroup>,
    );
    const sides = () => buttonsIn(screen).map((node) => styleOf(node).alignItems);
    await place(screen, 400, [150, 140]);
    expect(sides()).toEqual(['center', 'center']);
    await measure(roomIn(screen), 200);
    expect(sides()).toEqual(['flex-start', 'flex-start']);
    await screen.update(
      <ButtonGroup testID="group" label="Story" orientation="vertical">
        <Button>Read</Button>
        <IconButton icon={PlusIcon} label="Bigger" />
      </ButtonGroup>,
    );
    expect(sides()).toEqual(['center', 'center']);
  });

  it('satır kadar geniş ölçülen buton yer genişleyince, yazısı değişen buton hemen yeniden ölçülür', async () => {
    const group = (words: string) => (
      <ButtonGroup testID="group" label="Report" fullWidth>
        <Button>{words}</Button>
        <Button>Send</Button>
      </ButtonGroup>
    );
    const screen = await render(group('Print the report and the word list'));
    await place(screen, 260, [260, 110]);
    // Ölçü henüz yerin eniyle birlikte gelmişti: kapalı kalan asıl en bir kez daha sorulur, sonra grup alt alta durur.
    await place(screen, 260, [260, 110]);
    expect(probesIn(screen)).toHaveLength(0);
    await measure(roomIn(screen), 600);
    expect(probesIn(screen)).toHaveLength(2);
    await place(screen, 600, [350, 110]);
    expect(probesIn(screen)).toHaveLength(0);
    await screen.update(group('Print'));
    expect(probesIn(screen)).toHaveLength(2);
  });

  it('bütün genişlikte butonlar eşittir; yazısı paya sığmayan kendi enini alır, yazılı butonun yanındaki ikon kare kalır', async () => {
    const wrap = (screen: Screen) => buttonsIn(screen).map((button) => styleOf(button.parent!));
    const screen = await render(
      <ButtonGroup testID="group" label="Text size" fullWidth>
        {two}
      </ButtonGroup>,
    );
    await place(screen, 342, [165, 154]);
    expect(wrap(screen)).toEqual([expect.objectContaining({ width: 0, flexGrow: 1 }), expect.objectContaining({ width: 0, flexGrow: 1 })]);
    await screen.update(
      <ButtonGroup testID="group" label="Story" fullWidth>
        <Button>Listen to the story</Button>
        <Button>Go</Button>
        <IconButton icon={PlusIcon} label="More" />
      </ButtonGroup>,
    );
    await place(screen, 342, [200, 60, 56]);
    // Bir piksel, yuvarlanan ölçünün payıdır.
    expect(wrap(screen)).toEqual([expect.objectContaining({ width: 201 }), expect.objectContaining({ width: 0, flexGrow: 1 }), expect.objectContaining({ width: 57 })]);
  });

  it('bitişik grupta küçük ikon en az 48 px geniştir, alt altayken 48 px yüksektir; açıklamalı ikon da öyledir', async () => {
    const map = (orientation: 'horizontal' | 'vertical') => (
      <ButtonGroup label="Map" size="xs" orientation={orientation}>
        <IconButton icon={MinusIcon} label="Smaller" />
        <Tooltip content="Bigger">
          <IconButton icon={PlusIcon} label="Bigger" />
        </Tooltip>
      </ButtonGroup>
    );
    const screen = await render(map('horizontal'), { audience: 'adult' });
    for (const button of buttonsIn(screen)) expect(styleOf(button)).toMatchObject({ width: 'auto', minWidth: 48, minHeight: 32 });
    await screen.update(map('vertical'));
    for (const button of buttonsIn(screen)) expect(styleOf(button)).toMatchObject({ height: 'auto', minWidth: 48, minHeight: 48 });
  });

  it('tek buton kalınca bütün köşeleri kendi köşesidir', async () => {
    const screen = await render(
      <ButtonGroup label="Text size" shape="rounded">
        {false}
        <Button>Bigger</Button>
      </ButtonGroup>,
    );
    expect(corners(buttonsIn(screen)[0]!)).toEqual(expected('OOOO'));
  });
});
