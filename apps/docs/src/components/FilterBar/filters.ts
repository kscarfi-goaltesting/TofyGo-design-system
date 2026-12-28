import type { FilterOption, FilterValue } from '@ds/core';
import { ListeningIcon, ReadingIcon, SpeakingIcon, WritingIcon } from '@ds/icons';

/** Örneklerin ortak süzgeçleri: öğretmenin rapor listesi. */
export const byClass: FilterOption = { id: 'class', label: 'Class', multiple: true, options: ['3A', '3B', '4A', '4B'].map((name) => ({ value: name, label: `Class ${name}` })) };
export const bySkill: FilterOption = {
  id: 'skill',
  label: 'Skill',
  multiple: true,
  options: [
    { value: 'reading', label: 'Reading', icon: ReadingIcon },
    { value: 'listening', label: 'Listening', icon: ListeningIcon },
    { value: 'speaking', label: 'Speaking', icon: SpeakingIcon },
    { value: 'writing', label: 'Writing', icon: WritingIcon },
  ],
};
export const byWeek: FilterOption = {
  id: 'week',
  label: 'Week',
  options: [
    { value: 'this', label: 'This week' },
    { value: 'last', label: 'Last week' },
    { value: 'before', label: 'Before that' },
  ],
};
export const filters = [byClass, bySkill, byWeek];
export const chosen: FilterValue = { skill: ['reading', 'writing'], week: ['last'] };
