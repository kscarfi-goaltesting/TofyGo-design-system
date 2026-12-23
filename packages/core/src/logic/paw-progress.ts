import { useEffect, useState } from 'react';
import { warnOnce } from './dev.ts';
import { timing } from './timing.ts';

/** Dört beceri. Sıra parmakların sırasıdır ve hiç değişmez. */
export const pawSkills = ['reading', 'listening', 'speaking', 'writing'] as const;

/** Bir parmağın anlattığı beceri. */
export type PawSkill = (typeof pawSkills)[number];

/** Biten beceriler. Yazılmayan beceri bitmemiş sayılır. */
export type PawSkillSet = Partial<Record<PawSkill, boolean>>;

/** Dolacak bir parmak ve başlayacağı an. */
export interface PawFill {
  skill: PawSkill;
  delay: number;
}

/** Patinin durumu. */
export interface PawProgressState {
  /** Dolu parmaklar, soldan sağa. */
  done: readonly PawSkill[];
  /** Son gelen veriyle dolan parmaklar, arayla. İlk çizimde boştur. */
  filling: readonly PawFill[];
  /** Son dolumun toplam süresi. */
  duration: number;
}

/** Biten becerileri parmak sırasına dizer. */
export function orderSkills(skills: PawSkillSet): PawSkill[] {
  return pawSkills.filter((skill) => skills[skill] === true);
}

/** İlk durum. Gelen veri canlandırılmadan gösterilir. */
export function pawProgress(skills: PawSkillSet): PawProgressState {
  return { done: orderSkills(skills), filling: [], duration: 0 };
}

/** Yeni veriyi ekler. Dolu parmak boşalmaz; veri aynıysa durum aynı kalır. */
export function fillPaw(state: PawProgressState, skills: PawSkillSet): PawProgressState {
  const added = orderSkills(skills).filter((skill) => !state.done.includes(skill));
  if (added.length === 0) return state;
  const filling = added.map((skill, index) => ({ skill, delay: index * timing.pawStagger }));
  const done = pawSkills.filter((skill) => state.done.includes(skill) || added.includes(skill));
  return { done, filling, duration: (added.length - 1) * timing.pawStagger + timing.pawFill };
}

/** Dört parmak da dolu mu? Yastık ancak o zaman dolar. */
export function isPawDone(state: Pick<PawProgressState, 'done'>): boolean {
  return state.done.length === pawSkills.length;
}

/** `usePawProgress` sonucu. */
export interface PawProgress extends PawProgressState {
  isDone: boolean;
  /** Sıradaki beceriler, parmak sırasıyla. */
  next: readonly PawSkill[];
  has(skill: PawSkill): boolean;
}

/** Şehrin dört parmağı. `cityId` değişince yeni şehir sayılır. */
export function usePawProgress(options: { skills: PawSkillSet; cityId?: string | number | undefined }): PawProgress {
  const { skills, cityId } = options;
  const [held, setHeld] = useState({ cityId, paw: pawProgress(skills) });
  let paw = held.paw;
  if (!Object.is(held.cityId, cityId)) paw = pawProgress(skills);
  else paw = fillPaw(held.paw, skills);
  if (paw !== held.paw) setHeld({ cityId, paw });

  const dropped = paw.done.filter((skill) => skills[skill] !== true).join(', ');
  useEffect(() => {
    if (dropped) warnOnce(`paw:${dropped}`, `PawProgress geri gitmez: ${dropped} dolu kaldı, gelen veride yoktu.`);
  }, [dropped]);

  return {
    ...paw,
    isDone: isPawDone(paw),
    next: pawSkills.filter((skill) => !paw.done.includes(skill)),
    has: (skill) => paw.done.includes(skill),
  };
}
