import { useState } from 'react';
import { useControllableState } from './controllable.ts';
import type { MachineSpec } from './machine.ts';
import { foldText } from './search.ts';

/** Duyurulacak olay: eklendi, kaldırıldı, zaten vardı, yer kalmadı. */
export interface TagNews {
  type: 'added' | 'removed' | 'duplicate' | 'full';
  tags: readonly string[];
}

/** Etiket alanının durumu. */
export interface TagInputState {
  tags: readonly string[];
  /** Yazılmakta olan etiket. */
  text: string;
  news: TagNews | null;
}

/** Etiket alanında olabilecekler. `back`: alan boşken geri tuşu. */
export type TagInputEvent = { type: 'write'; text: string } | { type: 'add'; text?: string | undefined } | { type: 'remove'; tag: string } | { type: 'back' };

/** Etiket yazma. Virgül, noktalı virgül ve yeni satır etiketi bitirir; yapıştırılan liste ayrılır. */
export function tagInput(config: { max?: number | undefined; tags?: readonly string[] | undefined } = {}): MachineSpec<TagInputState, TagInputEvent> {
  const { max = Number.POSITIVE_INFINITY, tags: start = [] } = config;

  const add = (state: TagInputState, parts: readonly string[], text: string): TagInputState => {
    const wanted = parts.map((part) => part.trim().replace(/\s+/g, ' ')).filter(Boolean);
    if (wanted.length === 0) return state.text === text ? state : { ...state, text };
    let tags = state.tags;
    const added: string[] = [];
    const repeated: string[] = [];
    const over: string[] = [];
    for (const tag of wanted) {
      if (tags.some((held) => foldText(held) === foldText(tag))) repeated.push(tag);
      else if (tags.length >= max) over.push(tag);
      else {
        tags = [...tags, tag];
        added.push(tag);
      }
    }
    const news: TagNews =
      added.length > 0 ? { type: 'added', tags: added } : over.length > 0 ? { type: 'full', tags: over } : { type: 'duplicate', tags: repeated };
    // Sığmayan etiketler, yarım kalan yazıyla birlikte alanda kalır; yazılan kaybolmaz.
    return { tags, text: over.length > 0 ? [...over, text.trimStart()].filter(Boolean).join(', ') : text, news };
  };
  const remove = (state: TagInputState, tag: string | undefined): TagInputState =>
    tag === undefined || !state.tags.includes(tag)
      ? state
      : { ...state, tags: state.tags.filter((held) => held !== tag), news: { type: 'removed', tags: [tag] } };

  return {
    initial: { tags: start, text: '', news: null },
    reduce(state, event) {
      switch (event.type) {
        case 'write': {
          const parts = event.text.split(/[,;\n]/);
          const rest = parts.pop() ?? '';
          return add(state, parts, rest);
        }
        case 'add':
          return add(state, (event.text ?? state.text).split(/[,;\n]/), '');
        case 'remove':
          return remove(state, event.tag);
        case 'back':
          return state.text === '' ? remove(state, state.tags[state.tags.length - 1]) : state;
      }
    },
  };
}

/** `useTagInput` ayarları. */
export interface TagInputOptions {
  tags?: readonly string[] | undefined;
  defaultTags?: readonly string[] | undefined;
  onChange?: ((tags: readonly string[]) => void) | undefined;
  max?: number | undefined;
}

/** Etiket alanı. `news` duyurulur: eklenen ve kaldırılan etiket sesle de söylenir. */
export function useTagInput(options: TagInputOptions = {}) {
  const { tags: given, defaultTags = [], onChange, max } = options;
  const [tags, setTags, resetTags] = useControllableState({ value: given, defaultValue: defaultTags, onChange });
  const [draft, setDraft] = useState<Omit<TagInputState, 'tags'>>({ text: '', news: null });
  const send = (event: TagInputEvent) => {
    const next = tagInput({ max }).reduce({ tags, ...draft }, event);
    setTags(next.tags);
    setDraft({ text: next.text, news: next.news });
  };
  return {
    tags,
    ...draft,
    isFull: max !== undefined && tags.length >= max,
    write: (text: string) => send({ type: 'write', text }),
    add: (text?: string) => send({ type: 'add', text }),
    remove: (tag: string) => send({ type: 'remove', tag }),
    back: () => send({ type: 'back' }),
    /** Etiketler ilk hâline döner, yarım kalan yazı silinir. */
    reset: () => {
      resetTags();
      setDraft({ text: '', news: null });
    },
  };
}
