import type { MenuEntry } from '../components/shared.ts';
import { warnOnce } from './dev.ts';

/** Menüde basılan satır. */
export type MenuAction = Extract<MenuEntry, { onPress: () => void }>;

/** Menünün bir bölümü. Bölümler ince bir çizgiyle ayrılır. */
export interface MenuGroup {
  id: string;
  /** Bölümün başlığı. */
  heading?: string | undefined;
  /** Satırlar açılıp kapanan seçimler mi? Seçim satırına basınca menü kapanmaz. */
  isChoice: boolean;
  items: MenuAction[];
}

/**
 * Menü satırlarını bölümlere ayırır. Ayırıcı ve başlık yeni bir bölüm açar; açılıp kapanan seçimler ve silme maddesi
 * kendiliğinden kendi bölümüne geçer. Böylece silme, öbür satırlarla yanlışlıkla karışmaz.
 */
export function menuGroups(entries: readonly MenuEntry[]): MenuGroup[] {
  const groups: MenuGroup[] = [];
  let open: MenuGroup | null = null;
  for (const entry of entries) {
    if (entry.type === 'separator') {
      open = null;
      continue;
    }
    if (entry.type === 'heading') {
      open = { id: entry.id, heading: entry.label, isChoice: false, items: [] };
      groups.push(open);
      continue;
    }
    const isChoice = entry.selected !== undefined;
    const isCritical = entry.tone === 'critical';
    const last = open?.items.at(-1);
    if (!open || (last && (open.isChoice !== isChoice || (last.tone === 'critical') !== isCritical))) {
      if (last?.tone === 'critical' && !isCritical) warnOnce(`menu:${last.id}`, `Silme maddesi menünün sonunda durur: "${last.label}" satırından sonra "${entry.label}" geliyor.`);
      open = { id: `${entry.id}-group`, isChoice, items: [] };
      groups.push(open);
    }
    if (!open.items.length) open.isChoice = isChoice;
    open.items.push(entry);
  }
  return groups.filter((group) => group.items.length > 0);
}
