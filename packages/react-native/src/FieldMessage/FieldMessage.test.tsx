import { createRef } from 'react';
import { AccessibilityInfo, View, type HostInstance } from 'react-native';
import type { TestInstance } from 'test-renderer';
import { resetWarnings } from '@ds/core';
import { getTokens } from '@ds/tokens/native';
import { render } from '../../test/render.tsx';
import { styleOf } from '../../test/style-of.ts';
import { Label } from '../Label/Label.tsx';
import { Stack } from '../Stack/Stack.tsx';
import { TextField } from '../TextField/TextField.tsx';
import { FieldMessage, type FieldMessageProps } from './FieldMessage.tsx';

const { field, motion } = getTokens();

/** Kendi kontrolü olan alan: kutu bileşenin değil, uygulamanındır. */
const own = (message?: FieldMessageProps['children'], status: FieldMessageProps['status'] = 'danger') => (
  <Stack gap="xs" align="stretch">
    <Label>Class badge</Label>
    <View testID="own-control" />
    <FieldMessage status={status} testID="own-message">
      {message}
    </FieldMessage>
  </Stack>
);
const exits = (container: TestInstance) => container.queryAll((node) => Boolean(node.props.exiting)).map((node) => (node.props.exiting as { durationV: number }).durationV);
const comes = (container: TestInstance) => container.queryAll((node) => Array.isArray(styleOf(node).animationName));

describe('FieldMessage', () => {
  it('boşken yer tutmaz, sonra gelen cümleyi söyler; ekranla birlikte geleni söylemez', async () => {
    const say = jest.spyOn(AccessibilityInfo, 'announceForAccessibilityWithOptions').mockClear();
    const { queryByTestId, getByText, update, unmount } = await render(own(), { audience: 'adult' });
    expect(queryByTestId('own-message')).toBeNull();
    await update(own('Pick one badge.'));
    getByText('Pick one badge.');
    expect(say.mock.calls).toEqual([['Pick one badge.', { queue: true }]]);
    await update(own());
    expect(queryByTestId('own-message')).toBeNull();
    await unmount();
    say.mockClear();
    await render(own('Pick one badge.'), { audience: 'adult' });
    expect(say).not.toHaveBeenCalled();
  });

  it('hazır alanın cümlesiyle aynı görünür: ikonu, yazısı ve rengi', async () => {
    for (const [status, audience] of [['danger', 'adult'], ['correct', 'adult'], ['not-yet', 'child'], ['default', 'adult']] as const) {
      const { getByText, unmount } = await render(
        <>
          <TextField label="Class name" status={status} message="Write one name." />
          <FieldMessage status={status}>Pick one badge.</FieldMessage>
        </>,
        { audience },
      );
      const [ready, mine] = [getByText('Write one name.', { includeHiddenElements: true }), getByText('Pick one badge.')];
      expect(styleOf(mine)).toEqual(styleOf(ready));
      expect(styleOf(mine.parent!).gap).toBe(styleOf(ready.parent!).gap);
      expect(mine.parent!.children).toHaveLength(status === 'default' ? 1 : 2);
      await unmount();
    }
  });

  it('kontrolle arasını dizi verir, parçanın kendi dış boşluğu yoktur', async () => {
    const { getByTestId } = await render(own('Pick one badge.'), { audience: 'adult' });
    expect(Object.keys(styleOf(getByTestId('own-message'))).filter((name) => /^(margin|padding|top)/.test(name))).toEqual([]);
  });

  it('gelirken kutunun altından iner, giderken döner; ekranla birlikte gelen durur', async () => {
    const { container, update } = await render(own('Pick one badge.'), { audience: 'adult' });
    expect(comes(container)).toEqual([]);
    await update(own());
    await update(own('Write one name.'));
    const [row] = comes(container);
    expect(styleOf(row!)).toMatchObject({ animationName: expect.arrayContaining([{ from: { transform: [{ translateY: -field.gap }] }, to: { transform: [{ translateY: 0 }] } }]) });
    expect(exits(container)).toEqual([motion.close.duration]);
  });

  it('kök prop’larını alır, dizi hâlinde gelen yazı tek cümledir', async () => {
    const ref = createRef<HostInstance>();
    const { getByTestId, getByText } = await render(
      <FieldMessage ref={ref} id="message" testID="message" style={{ marginTop: 12 }}>
        At least {2} words.
      </FieldMessage>,
    );
    const root = getByTestId('message');
    expect(getByText('At least 2 words.')).toBeOnTheScreen();
    expect(root.props.nativeID ?? root.props.id).toBe('message');
    expect(styleOf(root).marginTop).toBe(12);
    expect(ref.current).not.toBeNull();
  });

  it('sonucu hep verilen boş parça susar, yanlış kitlede cümle gelince uyarır', async () => {
    const warn = jest.spyOn(console, 'warn').mockImplementation(() => {});
    resetWarnings();
    const { update } = await render(<FieldMessage status="danger" />, { audience: 'child' });
    expect(warn).not.toHaveBeenCalled();
    await update(<FieldMessage status="danger">Pick one badge.</FieldMessage>);
    expect(warn.mock.calls.flat().join('\n')).toContain('Çocuk ekranında kırmızı durmaz');
    warn.mockRestore();
  });
});
