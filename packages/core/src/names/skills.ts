/** Dört beceri. Sıra parçaların sırasıdır ve hiç değişmez. */
export const skillNames = ['reading', 'listening', 'speaking', 'writing'] as const;

/** Bir parçanın anlattığı beceri. */
export type Skill = (typeof skillNames)[number];
