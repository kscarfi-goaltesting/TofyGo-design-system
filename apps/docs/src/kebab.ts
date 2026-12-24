/** `MemoryTile` → `memory-tile`: hikâyenin ve sayfanın kimliği. */
export const kebab = (name: string): string => name.replace(/(?<=[a-z])(?=[A-Z])/g, '-').toLowerCase();
