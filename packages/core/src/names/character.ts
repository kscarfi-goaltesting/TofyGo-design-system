import { poseNames, type PoseName } from '@ds/art';

export { characterMotionNames, type CharacterMotion } from './motions.ts';

/** Karakterin elinde bir eşyayla ya da oturarak durduğu pozlar. Hareketsizdir, listeyi marka verir. */
export const characterPoseNames = poseNames;
export type CharacterPose = PoseName;

/** Verilen ad bir poz mu? Hareketin ve karakterin eşyası çizilmemiş şehrin adı poz değildir. */
export const isCharacterPose = (name: string): name is CharacterPose => (characterPoseNames as readonly string[]).includes(name);
