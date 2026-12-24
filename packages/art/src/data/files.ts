// build/generate.ts yazar, elle değiştirme.
// Her satır ayrı bir parçadır: çizim ancak istendiğinde iner.

export const stampFiles = {
  cairo: () => import('./stamp/cairo.ts'),
  istanbul: () => import('./stamp/istanbul.ts'),
  lisbon: () => import('./stamp/lisbon.ts'),
  london: () => import('./stamp/london.ts'),
  'new-york': () => import('./stamp/new-york.ts'),
  rio: () => import('./stamp/rio.ts'),
  seoul: () => import('./stamp/seoul.ts'),
  tokyo: () => import('./stamp/tokyo.ts'),
} as const

export const printedStampFiles = {
  cairo: () => import('./printed-stamp/cairo.ts'),
  istanbul: () => import('./printed-stamp/istanbul.ts'),
  lisbon: () => import('./printed-stamp/lisbon.ts'),
  london: () => import('./printed-stamp/london.ts'),
  'new-york': () => import('./printed-stamp/new-york.ts'),
  rio: () => import('./printed-stamp/rio.ts'),
  seoul: () => import('./printed-stamp/seoul.ts'),
  tokyo: () => import('./printed-stamp/tokyo.ts'),
} as const

export const sceneFiles = {
  cairo: () => import('./scene/cairo.ts'),
  istanbul: () => import('./scene/istanbul.ts'),
  lisbon: () => import('./scene/lisbon.ts'),
  london: () => import('./scene/london.ts'),
  'new-york': () => import('./scene/new-york.ts'),
  rio: () => import('./scene/rio.ts'),
  seoul: () => import('./scene/seoul.ts'),
  tokyo: () => import('./scene/tokyo.ts'),
  'night-train': () => import('./scene/night-train.ts'),
  'world-map': () => import('./scene/world-map.ts'),
} as const

export const cityViewFiles = {
  cairo: () => import('./city-view/cairo.ts'),
  istanbul: () => import('./city-view/istanbul.ts'),
  lisbon: () => import('./city-view/lisbon.ts'),
  london: () => import('./city-view/london.ts'),
  'new-york': () => import('./city-view/new-york.ts'),
  rio: () => import('./city-view/rio.ts'),
  seoul: () => import('./city-view/seoul.ts'),
  tokyo: () => import('./city-view/tokyo.ts'),
} as const

export const wordFiles = {
  apple: () => import('./word/apple.ts'),
  backpack: () => import('./word/backpack.ts'),
  ball: () => import('./word/ball.ts'),
  bench: () => import('./word/bench.ts'),
  bicycle: () => import('./word/bicycle.ts'),
  boots: () => import('./word/boots.ts'),
  bottle: () => import('./word/bottle.ts'),
  bread: () => import('./word/bread.ts'),
  bus: () => import('./word/bus.ts'),
  camera: () => import('./word/camera.ts'),
  cheese: () => import('./word/cheese.ts'),
  clock: () => import('./word/clock.ts'),
  flower: () => import('./word/flower.ts'),
  hat: () => import('./word/hat.ts'),
  'ice-cream': () => import('./word/ice-cream.ts'),
  key: () => import('./word/key.ts'),
  lamp: () => import('./word/lamp.ts'),
  letter: () => import('./word/letter.ts'),
  map: () => import('./word/map.ts'),
  orange: () => import('./word/orange.ts'),
  suitcase: () => import('./word/suitcase.ts'),
  tea: () => import('./word/tea.ts'),
  ticket: () => import('./word/ticket.ts'),
  umbrella: () => import('./word/umbrella.ts'),
} as const

export const lockupFiles = {
  horizontal: () => import('./lockup/horizontal.ts'),
  'horizontal-on-dark': () => import('./lockup/horizontal-on-dark.ts'),
  stacked: () => import('./lockup/stacked.ts'),
  'stacked-on-dark': () => import('./lockup/stacked-on-dark.ts'),
  'app-icon': () => import('./lockup/app-icon.ts'),
} as const

export const neighbourFiles = {
  'child-on-bicycle': () => import('./neighbour/child-on-bicycle.ts'),
  'father-and-child': () => import('./neighbour/father-and-child.ts'),
  'girl-with-umbrella': () => import('./neighbour/girl-with-umbrella.ts'),
  'grandfather-reading': () => import('./neighbour/grandfather-reading.ts'),
  'grandmother-with-flowers': () => import('./neighbour/grandmother-with-flowers.ts'),
  'teen-with-ball': () => import('./neighbour/teen-with-ball.ts'),
  'woman-at-market': () => import('./neighbour/woman-at-market.ts'),
  'woman-with-bread': () => import('./neighbour/woman-with-bread.ts'),
} as const

export const poseFiles = {
  passport: () => import('./pose/passport.ts'),
  suitcase: () => import('./pose/suitcase.ts'),
  map: () => import('./pose/map.ts'),
  waiting: () => import('./pose/waiting.ts'),
  reading: () => import('./pose/reading.ts'),
  writing: () => import('./pose/writing.ts'),
  sign: () => import('./pose/sign.ts'),
  istanbul: () => import('./pose/istanbul.ts'),
  london: () => import('./pose/london.ts'),
  'new-york': () => import('./pose/new-york.ts'),
  tokyo: () => import('./pose/tokyo.ts'),
} as const

export const patternFiles = {
  day: () => import('./pattern/day.ts'),
  night: () => import('./pattern/night.ts'),
} as const

export const pawWindowFiles = {
  empty: () => import('./paw-window/empty.ts'),
  tofy: () => import('./paw-window/tofy.ts'),
  'tofy-light-pad': () => import('./paw-window/tofy-light-pad.ts'),
} as const

export const teachingFiles = {
  'ant-nest': () => import('./teaching/ant-nest.ts'),
  greenhouse: () => import('./teaching/greenhouse.ts'),
  museum: () => import('./teaching/museum.ts'),
  station: () => import('./teaching/station.ts'),
  telescope: () => import('./teaching/telescope.ts'),
  'lake-van-1': () => import('./teaching/lake-van-1.ts'),
  'lake-van-2': () => import('./teaching/lake-van-2.ts'),
  'lake-van-3': () => import('./teaching/lake-van-3.ts'),
  'lake-van-4': () => import('./teaching/lake-van-4.ts'),
} as const
