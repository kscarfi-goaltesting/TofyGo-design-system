// build/generate.ts yazar, elle değiştirme.
import stampCairo from '../assets/native/stamp/cairo.webp'
import stampIstanbul from '../assets/native/stamp/istanbul.webp'
import stampLisbon from '../assets/native/stamp/lisbon.webp'
import stampLondon from '../assets/native/stamp/london.webp'
import stampNewYork from '../assets/native/stamp/new-york.webp'
import stampRio from '../assets/native/stamp/rio.webp'
import stampSeoul from '../assets/native/stamp/seoul.webp'
import stampTokyo from '../assets/native/stamp/tokyo.webp'
import printedStampCairo from '../assets/native/printed-stamp/cairo.webp'
import printedStampIstanbul from '../assets/native/printed-stamp/istanbul.webp'
import printedStampLisbon from '../assets/native/printed-stamp/lisbon.webp'
import printedStampLondon from '../assets/native/printed-stamp/london.webp'
import printedStampNewYork from '../assets/native/printed-stamp/new-york.webp'
import printedStampRio from '../assets/native/printed-stamp/rio.webp'
import printedStampSeoul from '../assets/native/printed-stamp/seoul.webp'
import printedStampTokyo from '../assets/native/printed-stamp/tokyo.webp'
import sceneCairo from '../assets/native/scene/cairo.webp'
import sceneIstanbul from '../assets/native/scene/istanbul.webp'
import sceneLisbon from '../assets/native/scene/lisbon.webp'
import sceneLondon from '../assets/native/scene/london.webp'
import sceneNewYork from '../assets/native/scene/new-york.webp'
import sceneRio from '../assets/native/scene/rio.webp'
import sceneSeoul from '../assets/native/scene/seoul.webp'
import sceneTokyo from '../assets/native/scene/tokyo.webp'
import sceneNightTrain from '../assets/native/scene/night-train.webp'
import sceneWorldMap from '../assets/native/scene/world-map.webp'
import cityViewCairo from '../assets/native/city-view/cairo.webp'
import cityViewIstanbul from '../assets/native/city-view/istanbul.webp'
import cityViewLisbon from '../assets/native/city-view/lisbon.webp'
import cityViewLondon from '../assets/native/city-view/london.webp'
import cityViewNewYork from '../assets/native/city-view/new-york.webp'
import cityViewRio from '../assets/native/city-view/rio.webp'
import cityViewSeoul from '../assets/native/city-view/seoul.webp'
import cityViewTokyo from '../assets/native/city-view/tokyo.webp'
import wordApple from '../assets/native/word/apple.webp'
import wordBackpack from '../assets/native/word/backpack.webp'
import wordBall from '../assets/native/word/ball.webp'
import wordBench from '../assets/native/word/bench.webp'
import wordBicycle from '../assets/native/word/bicycle.webp'
import wordBoots from '../assets/native/word/boots.webp'
import wordBottle from '../assets/native/word/bottle.webp'
import wordBread from '../assets/native/word/bread.webp'
import wordBus from '../assets/native/word/bus.webp'
import wordCamera from '../assets/native/word/camera.webp'
import wordCheese from '../assets/native/word/cheese.webp'
import wordClock from '../assets/native/word/clock.webp'
import wordFlower from '../assets/native/word/flower.webp'
import wordHat from '../assets/native/word/hat.webp'
import wordIceCream from '../assets/native/word/ice-cream.webp'
import wordKey from '../assets/native/word/key.webp'
import wordLamp from '../assets/native/word/lamp.webp'
import wordLetter from '../assets/native/word/letter.webp'
import wordMap from '../assets/native/word/map.webp'
import wordOrange from '../assets/native/word/orange.webp'
import wordSuitcase from '../assets/native/word/suitcase.webp'
import wordTea from '../assets/native/word/tea.webp'
import wordTicket from '../assets/native/word/ticket.webp'
import wordUmbrella from '../assets/native/word/umbrella.webp'
import logoPrimary from '../assets/native/logo/primary.webp'
import logoOnDark from '../assets/native/logo/on-dark.webp'
import logoMonoLight from '../assets/native/logo/mono-light.webp'
import logoMonoDark from '../assets/native/logo/mono-dark.webp'
import lockupHorizontal from '../assets/native/lockup/horizontal.webp'
import lockupHorizontalOnDark from '../assets/native/lockup/horizontal-on-dark.webp'
import lockupStacked from '../assets/native/lockup/stacked.webp'
import lockupStackedOnDark from '../assets/native/lockup/stacked-on-dark.webp'
import lockupAppIcon from '../assets/native/lockup/app-icon.webp'
import neighbourChildOnBicycle from '../assets/native/neighbour/child-on-bicycle.webp'
import neighbourFatherAndChild from '../assets/native/neighbour/father-and-child.webp'
import neighbourGirlWithUmbrella from '../assets/native/neighbour/girl-with-umbrella.webp'
import neighbourGrandfatherReading from '../assets/native/neighbour/grandfather-reading.webp'
import neighbourGrandmotherWithFlowers from '../assets/native/neighbour/grandmother-with-flowers.webp'
import neighbourTeenWithBall from '../assets/native/neighbour/teen-with-ball.webp'
import neighbourWomanAtMarket from '../assets/native/neighbour/woman-at-market.webp'
import neighbourWomanWithBread from '../assets/native/neighbour/woman-with-bread.webp'
import posePassport from '../assets/native/pose/passport.webp'
import poseSuitcase from '../assets/native/pose/suitcase.webp'
import poseMap from '../assets/native/pose/map.webp'
import poseWaiting from '../assets/native/pose/waiting.webp'
import poseReading from '../assets/native/pose/reading.webp'
import poseWriting from '../assets/native/pose/writing.webp'
import poseSign from '../assets/native/pose/sign.webp'
import poseIstanbul from '../assets/native/pose/istanbul.webp'
import poseLondon from '../assets/native/pose/london.webp'
import poseNewYork from '../assets/native/pose/new-york.webp'
import poseTokyo from '../assets/native/pose/tokyo.webp'
import patternDay from '../assets/native/pattern/day.webp'
import patternNight from '../assets/native/pattern/night.webp'
import fontBaloo2Bold from '../assets/font/native/Baloo2-Bold.ttf'
import fontAtkinsonNextRegular from '../assets/font/native/AtkinsonNext-Regular.ttf'
import fontAtkinsonNextBold from '../assets/font/native/AtkinsonNext-Bold.ttf'

// Expo'nun web derlemesi sayı verir, Vite adres verir. İkisi de `<Image source>` içine konur.
const image = (source, width, height) => (typeof source === 'string' ? { uri: source, width, height } : source)

export const stampSources = /* @__PURE__ */ (() => ({
  cairo: image(stampCairo, 720, 720),
  istanbul: image(stampIstanbul, 720, 720),
  lisbon: image(stampLisbon, 720, 720),
  london: image(stampLondon, 720, 720),
  'new-york': image(stampNewYork, 720, 720),
  rio: image(stampRio, 720, 720),
  seoul: image(stampSeoul, 720, 720),
  tokyo: image(stampTokyo, 720, 720),
}))()

export const printedStampSources = /* @__PURE__ */ (() => ({
  cairo: image(printedStampCairo, 720, 720),
  istanbul: image(printedStampIstanbul, 720, 720),
  lisbon: image(printedStampLisbon, 720, 720),
  london: image(printedStampLondon, 720, 720),
  'new-york': image(printedStampNewYork, 720, 720),
  rio: image(printedStampRio, 720, 720),
  seoul: image(printedStampSeoul, 720, 720),
  tokyo: image(printedStampTokyo, 720, 720),
}))()

export const sceneSources = /* @__PURE__ */ (() => ({
  cairo: image(sceneCairo, 1674, 942),
  istanbul: image(sceneIstanbul, 1674, 942),
  lisbon: image(sceneLisbon, 1674, 942),
  london: image(sceneLondon, 1674, 942),
  'new-york': image(sceneNewYork, 1674, 942),
  rio: image(sceneRio, 1674, 942),
  seoul: image(sceneSeoul, 1674, 942),
  tokyo: image(sceneTokyo, 1674, 942),
  'night-train': image(sceneNightTrain, 1674, 942),
  'world-map': image(sceneWorldMap, 1674, 942),
}))()

export const cityViewSources = /* @__PURE__ */ (() => ({
  cairo: image(cityViewCairo, 510, 600),
  istanbul: image(cityViewIstanbul, 510, 600),
  lisbon: image(cityViewLisbon, 510, 600),
  london: image(cityViewLondon, 510, 600),
  'new-york': image(cityViewNewYork, 510, 600),
  rio: image(cityViewRio, 510, 600),
  seoul: image(cityViewSeoul, 510, 600),
  tokyo: image(cityViewTokyo, 510, 600),
}))()

export const wordSources = /* @__PURE__ */ (() => ({
  apple: image(wordApple, 696, 720),
  backpack: image(wordBackpack, 681, 720),
  ball: image(wordBall, 693, 690),
  bench: image(wordBench, 717, 465),
  bicycle: image(wordBicycle, 723, 507),
  boots: image(wordBoots, 720, 537),
  bottle: image(wordBottle, 459, 723),
  bread: image(wordBread, 720, 387),
  bus: image(wordBus, 720, 465),
  camera: image(wordCamera, 720, 570),
  cheese: image(wordCheese, 720, 630),
  clock: image(wordClock, 663, 717),
  flower: image(wordFlower, 522, 726),
  hat: image(wordHat, 720, 462),
  'ice-cream': image(wordIceCream, 540, 720),
  key: image(wordKey, 678, 720),
  lamp: image(wordLamp, 312, 726),
  letter: image(wordLetter, 726, 705),
  map: image(wordMap, 720, 600),
  orange: image(wordOrange, 720, 657),
  suitcase: image(wordSuitcase, 735, 723),
  tea: image(wordTea, 708, 726),
  ticket: image(wordTicket, 723, 537),
  umbrella: image(wordUmbrella, 684, 714),
}))()

export const logoSources = /* @__PURE__ */ (() => ({
  primary: image(logoPrimary, 960, 312),
  'on-dark': image(logoOnDark, 960, 312),
  'mono-light': image(logoMonoLight, 960, 312),
  'mono-dark': image(logoMonoDark, 960, 312),
}))()

export const lockupSources = /* @__PURE__ */ (() => ({
  horizontal: image(lockupHorizontal, 963, 222),
  'horizontal-on-dark': image(lockupHorizontalOnDark, 963, 222),
  stacked: image(lockupStacked, 960, 873),
  'stacked-on-dark': image(lockupStackedOnDark, 960, 873),
  'app-icon': image(lockupAppIcon, 384, 384),
}))()

export const neighbourSources = /* @__PURE__ */ (() => ({
  'child-on-bicycle': image(neighbourChildOnBicycle, 810, 960),
  'father-and-child': image(neighbourFatherAndChild, 426, 960),
  'girl-with-umbrella': image(neighbourGirlWithUmbrella, 669, 960),
  'grandfather-reading': image(neighbourGrandfatherReading, 816, 960),
  'grandmother-with-flowers': image(neighbourGrandmotherWithFlowers, 702, 963),
  'teen-with-ball': image(neighbourTeenWithBall, 474, 963),
  'woman-at-market': image(neighbourWomanAtMarket, 498, 957),
  'woman-with-bread': image(neighbourWomanWithBread, 492, 960),
}))()

export const poseSources = /* @__PURE__ */ (() => ({
  passport: image(posePassport, 819, 1197),
  suitcase: image(poseSuitcase, 1200, 1188),
  map: image(poseMap, 855, 1197),
  waiting: image(poseWaiting, 849, 1200),
  reading: image(poseReading, 876, 1197),
  writing: image(poseWriting, 816, 1197),
  sign: image(poseSign, 780, 1200),
  istanbul: image(poseIstanbul, 999, 1200),
  london: image(poseLondon, 813, 1200),
  'new-york': image(poseNewYork, 822, 1200),
  tokyo: image(poseTokyo, 690, 1200),
}))()

export const patternSources = /* @__PURE__ */ (() => ({
  day: image(patternDay, 1056, 828),
  night: image(patternNight, 1056, 828),
}))()

export const fontSources = /* @__PURE__ */ (() => ({
  'Baloo2-Bold': fontBaloo2Bold,
  'AtkinsonNext-Regular': fontAtkinsonNextRegular,
  'AtkinsonNext-Bold': fontAtkinsonNextBold,
}))()
