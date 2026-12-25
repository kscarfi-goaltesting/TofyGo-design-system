import { fireEvent } from '@testing-library/react-native';
import type { TestInstance } from 'test-renderer';
import { styleOf } from './style-of.ts';

/** Dizinin yerini ölçen kutu (`internal/room.tsx`): `within` içindeki ilk görünmez, ölçü bildiren kutu. */
export const roomIn = (within: TestInstance): TestInstance =>
  within.queryAll((node) => typeof node.props.onLayout === 'function' && styleOf(node).position === 'absolute' && styleOf(node).pointerEvents === 'none')[0]!;

/** Telefonun yaptığı: dizinin yerini bildirir. */
export const giveRoom = (within: TestInstance, width: number) => fireEvent(roomIn(within), 'layout', { nativeEvent: { layout: { x: 0, y: 0, width, height: 48 } } });

/** Görünmeyen cetveldeki yazının ölçüsünü verir (`useRuler`). */
export async function measureWord(container: TestInstance, text: string, width: number): Promise<void> {
  const word = container.queryAll((node) => node.type === 'Text' && node.children.join('') === text && typeof (node.props as { onLayout?: unknown }).onLayout === 'function')[0];
  if (!word) throw new Error(`Cetvelde yok: ${text}`);
  await fireEvent(word, 'layout', { nativeEvent: { layout: { x: 0, y: 0, width, height: 24 } } });
}
