import { hasCharacter } from '@ds/brand';
import { userEvent, waitFor } from '@testing-library/react-native';
import { characterMotions } from '@ds/motion';
import { getTokens } from '@ds/tokens/native';
import { AccessibilityInfo, Dimensions, StyleSheet } from 'react-native';
import { render } from '../../test/render.tsx';
import { SafeAreaScreen } from '../SafeAreaScreen/SafeAreaScreen.tsx';
import { FeedbackBar } from './FeedbackBar.tsx';

const user = userEvent.setup();
const noop = () => {};

describe('FeedbackBar', () => {
  let say: jest.SpyInstance;
  beforeEach(() => {
    say = jest.spyOn(AccessibilityInfo, 'announceForAccessibilityWithOptions').mockImplementation(noop);
  });
  afterEach(() => say.mockRestore());

  it('kapalıyken yer tutmaz; gelince sonucu bir kez söyler, sesini ve titreşimini ister', async () => {
    const { queryByRole, getByRole, play, update } = await render(<FeedbackBar kind={null} onAction={noop} />);
    expect(queryByRole('button')).toBeNull();
    await update(<FeedbackBar kind="not-yet" onAction={noop} />);
    expect(getByRole('button', { name: 'Listen' })).toBeOnTheScreen();
    expect(say.mock.calls).toEqual([['Not yet. Listen once more.', { queue: true }]]);
    // Tek vuruş işaretle aynı karededir, dokunuşla değil.
    expect(play).not.toHaveBeenCalled();
    await waitFor(() => expect(play.mock.calls).toEqual([['not-yet']]));
  });

  it('azaltılmış harekette ses beklemez: işaret ilk karede durur', async () => {
    const { play } = await render(<FeedbackBar kind="not-yet" onAction={noop} />, { motion: 'reduce' });
    // Bu sayaç çubuğunkinden sonra kurulur: sesin gecikmesi yoksa ses ondan önce gelmiştir.
    await new Promise((done) => setTimeout(done));
    expect(play.mock.calls.map(([moment]) => moment)).toEqual(['not-yet']);
  });

  it('cümlenin en dar yeri yazıyla birlikte büyür: büyük yazıda karakterin yanına sığmaz, altına iner', async () => {
    const window = jest.spyOn(Dimensions, 'get').mockReturnValue({ width: 390, height: 844, scale: 3, fontScale: 2 });
    const { getByLabelText } = await render(<FeedbackBar kind="not-yet" onAction={noop} />);
    // Cümleden dışa doğru: ikonlu satır, yazının sütunu. Yoga satırı ancak küçülmeyen genişliğe bakıp böler.
    expect(getByLabelText('Not yet. Listen once more.').parent!.parent!).toHaveStyle({ width: 2 * getTokens().feedbackBar.textWidth, maxWidth: '100%', flexGrow: 1, flexShrink: 0 });
    window.mockRestore();
  });

  it('yerini tutan çubuk kapalıyken de aynı boydadır', async () => {
    const { container, update } = await render(<FeedbackBar kind={null} onAction={noop} keepSpace />);
    type Box = { minHeight?: number; marginTop?: number };
    const box = () => container.queryAll((node) => typeof node.type === 'string').map((node) => StyleSheet.flatten(node.props.style) as Box | undefined).find((style) => (style?.minHeight ?? 0) > 100)!;
    const empty = box().minHeight!;
    await update(<FeedbackBar kind="correct" onAction={noop} keepSpace />);
    // Karakterin başı kadar yukarı uzanır, aynı kadar geri çekilir.
    const { minHeight = 0, marginTop = 0 } = box();
    expect(minHeight + marginTop).toBe(empty);
  });

  it('tuttuğu yer çubuğun kendi boyudur: dar telefonda butonun satırı da içindedir, yatay telefonda çubuk incedir', async () => {
    const { feedbackBar: bar, size, space, lineWidth } = getTokens();
    const window = jest.spyOn(Dimensions, 'get');
    const row = bar.character.room + lineWidth.divider;
    for (const [width, height, tall] of [[390, 844, row + bar.character.headroom.most + 2 * bar.padding + bar.gap + size.control.lg], [844, 390, row + space.md + 2 * bar.paddingShort]] as const) {
      window.mockReturnValue({ width, height, scale: 3, fontScale: 1 });
      const { container, unmount } = await render(<FeedbackBar kind={null} onAction={noop} keepSpace />);
      expect(StyleSheet.flatten(container.queryAll((node) => typeof node.type === 'string').at(-1)!.props.style)).toMatchObject({ minHeight: tall });
      await unmount();
    }
    window.mockRestore();
  });

  (hasCharacter ? it : it.skip)('karakter çubuğun arkasından çıkar: söz satırın tamamını alır, kısa ekranda karakter küçülür', async () => {
    const { feedbackBar: bar, characterStage, lineWidth } = getTokens();
    const { start } = characterMotions['not-yet'].trim;
    const window = jest.spyOn(Dimensions, 'get');
    const sides: number[] = [];
    for (const [width, height] of [[390, 844], [360, 640], [844, 390]] as const) {
      window.mockReturnValue({ width, height, scale: 3, fontScale: 1 });
      const { getByTestId, unmount } = await render(<FeedbackBar kind="not-yet" onAction={noop} />);
      const box = StyleSheet.flatten(getByTestId('feedback-character', { includeHiddenElements: true }).props.style) as { position: string; overflow: string; bottom: string; width: number; start: number; marginBottom: number };
      const padding = width > height ? bar.paddingShort : bar.padding;
      // Gövdenin altı çubuğun üst kenarında kesilir, sol yanı butonla aynı hizadadır.
      expect(box).toMatchObject({ position: 'absolute', overflow: 'hidden', bottom: '100%', marginBottom: padding + lineWidth.divider });
      if (width < height) expect(box.start + box.width * start).toBeCloseTo(0);
      expect(box.width).toBeGreaterThanOrEqual(characterStage.size.sm);
      sides.push(box.width);
      await unmount();
    }
    expect(sides[0]).toBe(bar.character.size.narrow);
    expect(sides[1]).toBeLessThan(sides[0]!);
    window.mockRestore();
  });

  it('karakterin başına yer bırakır: son şık arkasında kalmaz; ekranın altında bu yeri ekran bırakır', async () => {
    const { rise } = getTokens().feedbackBar.character;
    type Box = { marginTop?: number; paddingTop?: number };
    const bar = <FeedbackBar kind="correct" onAction={noop} />;
    for (const [ui, room] of [[bar, getTokens().feedbackBar.character.headroom.most], [<SafeAreaScreen key="screen" footer={bar}>{null}</SafeAreaScreen>, 0]] as const) {
      const { container, unmount } = await render(ui);
      const clip = container.queryAll((node) => typeof node.type === 'string').map((node) => StyleSheet.flatten(node.props.style) as Box | undefined).find((style) => style?.paddingTop === rise);
      expect(clip && clip.marginTop! + clip.paddingTop!).toBe(hasCharacter ? room : undefined);
      await unmount();
    }
  });

  it('satır cümlenin sonunda bölünür, okuyucu iki cümleyi birlikte söyler', async () => {
    const { getByText, getByLabelText } = await render(<FeedbackBar kind="not-yet" onAction={noop} />);
    expect(getByText('Not yet.')).toBeOnTheScreen();
    expect(getByText('Listen once more.')).toBeOnTheScreen();
    expect(getByLabelText('Not yet. Listen once more.')).toHaveStyle({ flexDirection: 'row', flexWrap: 'wrap' });
  });

  it('aynı sonuç ikinci kez gelince yeniden söyler', async () => {
    const { update } = await render(<FeedbackBar kind="not-yet" playKey={1} onAction={noop} />);
    await update(<FeedbackBar kind="not-yet" playKey={2} onAction={noop} />);
    expect(say).toHaveBeenCalledTimes(2);
  });

  it('kapanırken son yazısıyla kalır, sonra gider', async () => {
    const { queryByLabelText, update } = await render(<FeedbackBar kind="correct" onAction={noop} />);
    await update(<FeedbackBar kind={null} onAction={noop} />);
    expect(queryByLabelText('Yes! That’s the one.', { includeHiddenElements: true })).toBeTruthy();
    await waitFor(() => expect(queryByLabelText('Yes! That’s the one.', { includeHiddenElements: true })).toBeNull());
  });

  it('karakter yalnızca doğruda ve henüz değilde görünür', async () => {
    const { queryByTestId, update } = await render(<FeedbackBar kind="hint" message="It says “meow”." onAction={noop} />);
    expect(queryByTestId('lottie', { includeHiddenElements: true })).toBeNull();
    await update(<FeedbackBar kind="correct" onAction={noop} />);
    await waitFor(() => expect(queryByTestId('lottie', { includeHiddenElements: true }) !== null).toBe(hasCharacter));
  });

  it('işlem yalnızca uygulamanındır, buton ilk andan çalışır', async () => {
    const onAction = jest.fn();
    const { getByRole } = await render(<FeedbackBar kind="revealed" actionLabel="Go on" onAction={onAction} />);
    await user.press(getByRole('button', { name: 'Go on' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });

  it('yatay telefonda çubuk incelir ve tek satırda kalır', async () => {
    const size = jest.spyOn(Dimensions, 'get').mockReturnValue({ width: 844, height: 390, scale: 3, fontScale: 1 });
    const styles = async () => {
      const { toJSON, unmount } = await render(<FeedbackBar kind="not-yet" onAction={noop} />);
      const drawn = JSON.stringify(toJSON());
      await unmount();
      return drawn;
    };
    expect(await styles()).toContain('"paddingTop":16,"paddingBottom":16');
    size.mockReturnValue({ width: 390, height: 844, scale: 3, fontScale: 1 });
    expect(await styles()).toContain('"paddingTop":24,"paddingBottom":24');
    size.mockRestore();
  });
});
