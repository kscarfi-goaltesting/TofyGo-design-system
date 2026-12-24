import { useControllableState } from './controllable.ts';

/** `useSections` ayarları. */
export interface SectionsOptions {
  value?: readonly string[] | undefined;
  defaultValue?: readonly string[] | undefined;
  onChange?: ((ids: string[]) => void) | undefined;
  /** Aynı anda birden çok bölüm açık kalabilir. */
  multiple?: boolean | undefined;
}

/** Bölüme basılınca açık kalanlar. */
export function toggleSection(open: readonly string[], id: string, multiple = false): string[] {
  if (open.includes(id)) return open.filter((other) => other !== id);
  return multiple ? [...open, id] : [id];
}

/** Açılıp kapanan bölümler: Accordion. */
export function useSections({ value, defaultValue = [], onChange, multiple }: SectionsOptions) {
  const [open, setOpen] = useControllableState<readonly string[]>({ value, defaultValue, onChange: onChange && ((ids) => onChange([...ids])) });
  return { isOpen: (id: string) => open.includes(id), toggle: (id: string) => setOpen(toggleSection(open, id, multiple)) };
}
