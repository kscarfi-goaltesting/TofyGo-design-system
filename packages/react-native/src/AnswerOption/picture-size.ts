import type { Tokens } from '@ds/tokens/native';

/** Karttaki çizimin eni: kart genişledikçe büyür. `room` kartın iç genişliğidir, ölçülmeden önce sıfırdır. */
export const pictureSizeIn = (room: number, { pictureSize, pictureWide, pictureShare }: Tokens['answerOption']): number =>
  Math.min(pictureWide, Math.max(pictureSize, Math.round(room * pictureShare)));
