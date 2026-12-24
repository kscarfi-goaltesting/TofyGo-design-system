/**
 * TofyGo'nun marka çizimleri. Hiçbir çizim ilk yüklemeye girmez: `load…` işlevleri istenen
 * çizimi ayrı parça olarak getirir. Ne nerede kullanılır: docs/cizimler.md
 */
export * from './shared.ts'
export {
  loadCityView,
  loadLockup,
  loadNeighbour,
  loadPattern,
  loadPawWindow,
  loadPose,
  loadPrintedStamp,
  loadScene,
  loadStamp,
  loadTeachingPicture,
  loadWord,
} from './load.ts'
