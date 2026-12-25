import { useEffect, useState } from 'react';
import { warnOnce } from './dev.ts';
import { timing } from './timing.ts';

/** Dört beceri. Sıra parçaların sırasıdır ve hiç değişmez. */
export const skillNames = ['reading', 'listening', 'speaking', 'writing'] as const;

/** Bir parçanın anlattığı beceri. */
export type Skill = (typeof skillNames)[number];

/** Biten beceriler. Yazılmayan beceri bitmemiş sayılır. */
export type SkillSet = Partial<Record<Skill, boolean>>;

/** Dolacak bir parça ve başlayacağı an. */
export interface EmblemFill {
  skill: Skill;
  delay: number;
}

/** Amblemin durumu. */
export interface SkillProgressState {
  /** Dolu parçalar, soldan sağa. */
  done: readonly Skill[];
  /** Son gelen veriyle dolan parçalar, arayla. İlk çizimde boştur. */
  filling: readonly EmblemFill[];
  /** Son dolumun toplam süresi. */
  duration: number;
}

/** Biten becerileri parça sırasına dizer. */
export function orderSkills(skills: SkillSet): Skill[] {
  return skillNames.filter((skill) => skills[skill] === true);
}

/** İlk durum. Gelen veri canlandırılmadan gösterilir. */
export function skillProgress(skills: SkillSet): SkillProgressState {
  return { done: orderSkills(skills), filling: [], duration: 0 };
}

/** Yeni veriyi ekler. Dolu parça boşalmaz; veri aynıysa durum aynı kalır. */
export function fillEmblem(state: SkillProgressState, skills: SkillSet): SkillProgressState {
  const added = orderSkills(skills).filter((skill) => !state.done.includes(skill));
  if (added.length === 0) return state;
  const filling = added.map((skill, index) => ({ skill, delay: index * timing.emblemStagger }));
  const done = skillNames.filter((skill) => state.done.includes(skill) || added.includes(skill));
  return { done, filling, duration: (added.length - 1) * timing.emblemStagger + timing.emblemFill };
}

/** Dört parça da dolu mu? Gövde ancak o zaman dolar. */
export function isEmblemDone(state: Pick<SkillProgressState, 'done'>): boolean {
  return state.done.length === skillNames.length;
}

/** `useSkillProgress` sonucu. */
export interface SkillProgress extends SkillProgressState {
  isDone: boolean;
  /** Sıradaki beceriler, parça sırasıyla. */
  next: readonly Skill[];
  has(skill: Skill): boolean;
}

/** Şehrin dört parçası. `cityId` değişince yeni şehir sayılır. */
export function useSkillProgress(options: { skills: SkillSet; cityId?: string | number | undefined }): SkillProgress {
  const { skills, cityId } = options;
  const [held, setHeld] = useState({ cityId, emblem: skillProgress(skills) });
  let emblem = held.emblem;
  if (!Object.is(held.cityId, cityId)) emblem = skillProgress(skills);
  else emblem = fillEmblem(held.emblem, skills);
  if (emblem !== held.emblem) setHeld({ cityId, emblem });

  const dropped = emblem.done.filter((skill) => skills[skill] !== true).join(', ');
  useEffect(() => {
    if (dropped) warnOnce(`emblem:${dropped}`, `SkillProgress geri gitmez: ${dropped} dolu kaldı, gelen veride yoktu.`);
  }, [dropped]);

  return {
    ...emblem,
    isDone: isEmblemDone(emblem),
    next: skillNames.filter((skill) => !emblem.done.includes(skill)),
    has: (skill) => emblem.done.includes(skill),
  };
}
