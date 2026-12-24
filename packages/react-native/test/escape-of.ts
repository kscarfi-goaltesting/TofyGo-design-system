import type { TestInstance } from 'test-renderer';

/** VoiceOver'ın kapatma hareketini dinleyen en yakın öğe: iOS da imlecin durduğu yerden yukarı doğru arar. */
export function escapeOf(item: TestInstance): TestInstance {
  for (let node: TestInstance | null = item; node; node = node.parent) if (node.props.onAccessibilityEscape) return node;
  throw new Error('Kapatma hareketini dinleyen öğe yok: VoiceOver kullanan katmanda kalır.');
}
