// build/generate.ts yazar, elle değiştirme.
import stampCairo from '../../assets/native/stamp/cairo@3x.webp'
import stampIstanbul from '../../assets/native/stamp/istanbul@3x.webp'
import stampLisbon from '../../assets/native/stamp/lisbon@3x.webp'
import stampLondon from '../../assets/native/stamp/london@3x.webp'
import stampNewYork from '../../assets/native/stamp/new-york@3x.webp'
import stampRio from '../../assets/native/stamp/rio@3x.webp'
import stampSeoul from '../../assets/native/stamp/seoul@3x.webp'
import stampTokyo from '../../assets/native/stamp/tokyo@3x.webp'
import printedStampCairo from '../../assets/native/printed-stamp/cairo@3x.webp'
import printedStampIstanbul from '../../assets/native/printed-stamp/istanbul@3x.webp'
import printedStampLisbon from '../../assets/native/printed-stamp/lisbon@3x.webp'
import printedStampLondon from '../../assets/native/printed-stamp/london@3x.webp'
import printedStampNewYork from '../../assets/native/printed-stamp/new-york@3x.webp'
import printedStampRio from '../../assets/native/printed-stamp/rio@3x.webp'
import printedStampSeoul from '../../assets/native/printed-stamp/seoul@3x.webp'
import printedStampTokyo from '../../assets/native/printed-stamp/tokyo@3x.webp'
import sceneCairo from '../../assets/native/scene/cairo@3x.webp'
import sceneIstanbul from '../../assets/native/scene/istanbul@3x.webp'
import sceneLisbon from '../../assets/native/scene/lisbon@3x.webp'
import sceneLondon from '../../assets/native/scene/london@3x.webp'
import sceneNewYork from '../../assets/native/scene/new-york@3x.webp'
import sceneRio from '../../assets/native/scene/rio@3x.webp'
import sceneSeoul from '../../assets/native/scene/seoul@3x.webp'
import sceneTokyo from '../../assets/native/scene/tokyo@3x.webp'
import sceneNightTrain from '../../assets/native/scene/night-train@3x.webp'
import sceneWorldMap from '../../assets/native/scene/world-map@3x.webp'
import cityViewCairo from '../../assets/native/city-view/cairo@3x.webp'
import cityViewIstanbul from '../../assets/native/city-view/istanbul@3x.webp'
import cityViewLisbon from '../../assets/native/city-view/lisbon@3x.webp'
import cityViewLondon from '../../assets/native/city-view/london@3x.webp'
import cityViewNewYork from '../../assets/native/city-view/new-york@3x.webp'
import cityViewRio from '../../assets/native/city-view/rio@3x.webp'
import cityViewSeoul from '../../assets/native/city-view/seoul@3x.webp'
import cityViewTokyo from '../../assets/native/city-view/tokyo@3x.webp'
import wordApple from '../../assets/native/word/apple@3x.webp'
import wordBackpack from '../../assets/native/word/backpack@3x.webp'
import wordBall from '../../assets/native/word/ball@3x.webp'
import wordBench from '../../assets/native/word/bench@3x.webp'
import wordBicycle from '../../assets/native/word/bicycle@3x.webp'
import wordBoots from '../../assets/native/word/boots@3x.webp'
import wordBottle from '../../assets/native/word/bottle@3x.webp'
import wordBread from '../../assets/native/word/bread@3x.webp'
import wordBus from '../../assets/native/word/bus@3x.webp'
import wordCamera from '../../assets/native/word/camera@3x.webp'
import wordCheese from '../../assets/native/word/cheese@3x.webp'
import wordClock from '../../assets/native/word/clock@3x.webp'
import wordFlower from '../../assets/native/word/flower@3x.webp'
import wordHat from '../../assets/native/word/hat@3x.webp'
import wordIceCream from '../../assets/native/word/ice-cream@3x.webp'
import wordKey from '../../assets/native/word/key@3x.webp'
import wordLamp from '../../assets/native/word/lamp@3x.webp'
import wordLetter from '../../assets/native/word/letter@3x.webp'
import wordMap from '../../assets/native/word/map@3x.webp'
import wordOrange from '../../assets/native/word/orange@3x.webp'
import wordSuitcase from '../../assets/native/word/suitcase@3x.webp'
import wordTea from '../../assets/native/word/tea@3x.webp'
import wordTicket from '../../assets/native/word/ticket@3x.webp'
import wordUmbrella from '../../assets/native/word/umbrella@3x.webp'
import logoPrimary from '../../assets/native/logo/primary@3x.webp'
import logoOnDark from '../../assets/native/logo/on-dark@3x.webp'
import logoMonoLight from '../../assets/native/logo/mono-light@3x.webp'
import logoMonoDark from '../../assets/native/logo/mono-dark@3x.webp'
import lockupHorizontal from '../../assets/native/lockup/horizontal@3x.webp'
import lockupHorizontalOnDark from '../../assets/native/lockup/horizontal-on-dark@3x.webp'
import lockupStacked from '../../assets/native/lockup/stacked@3x.webp'
import lockupStackedOnDark from '../../assets/native/lockup/stacked-on-dark@3x.webp'
import lockupAppIcon from '../../assets/native/lockup/app-icon@3x.webp'
import neighbourChildOnBicycle from '../../assets/native/neighbour/child-on-bicycle@3x.webp'
import neighbourFatherAndChild from '../../assets/native/neighbour/father-and-child@3x.webp'
import neighbourGirlWithUmbrella from '../../assets/native/neighbour/girl-with-umbrella@3x.webp'
import neighbourGrandfatherReading from '../../assets/native/neighbour/grandfather-reading@3x.webp'
import neighbourGrandmotherWithFlowers from '../../assets/native/neighbour/grandmother-with-flowers@3x.webp'
import neighbourTeenWithBall from '../../assets/native/neighbour/teen-with-ball@3x.webp'
import neighbourWomanAtMarket from '../../assets/native/neighbour/woman-at-market@3x.webp'
import neighbourWomanWithBread from '../../assets/native/neighbour/woman-with-bread@3x.webp'
import patternDay from '../../assets/native/pattern/day@3x.webp'
import patternNight from '../../assets/native/pattern/night@3x.webp'
import fontBaloo2Bold from '../../assets/font/native/Baloo2-Bold.ttf'
import fontAtkinsonNextRegular from '../../assets/font/native/AtkinsonNext-Regular.ttf'
import fontAtkinsonNextBold from '../../assets/font/native/AtkinsonNext-Bold.ttf'

export const stampSources = {
  'cairo': stampCairo,
  'istanbul': stampIstanbul,
  'lisbon': stampLisbon,
  'london': stampLondon,
  'new-york': stampNewYork,
  'rio': stampRio,
  'seoul': stampSeoul,
  'tokyo': stampTokyo,
}

export const printedStampSources = {
  'cairo': printedStampCairo,
  'istanbul': printedStampIstanbul,
  'lisbon': printedStampLisbon,
  'london': printedStampLondon,
  'new-york': printedStampNewYork,
  'rio': printedStampRio,
  'seoul': printedStampSeoul,
  'tokyo': printedStampTokyo,
}

export const sceneSources = {
  'cairo': sceneCairo,
  'istanbul': sceneIstanbul,
  'lisbon': sceneLisbon,
  'london': sceneLondon,
  'new-york': sceneNewYork,
  'rio': sceneRio,
  'seoul': sceneSeoul,
  'tokyo': sceneTokyo,
  'night-train': sceneNightTrain,
  'world-map': sceneWorldMap,
}

export const cityViewSources = {
  'cairo': cityViewCairo,
  'istanbul': cityViewIstanbul,
  'lisbon': cityViewLisbon,
  'london': cityViewLondon,
  'new-york': cityViewNewYork,
  'rio': cityViewRio,
  'seoul': cityViewSeoul,
  'tokyo': cityViewTokyo,
}

export const wordSources = {
  'apple': wordApple,
  'backpack': wordBackpack,
  'ball': wordBall,
  'bench': wordBench,
  'bicycle': wordBicycle,
  'boots': wordBoots,
  'bottle': wordBottle,
  'bread': wordBread,
  'bus': wordBus,
  'camera': wordCamera,
  'cheese': wordCheese,
  'clock': wordClock,
  'flower': wordFlower,
  'hat': wordHat,
  'ice-cream': wordIceCream,
  'key': wordKey,
  'lamp': wordLamp,
  'letter': wordLetter,
  'map': wordMap,
  'orange': wordOrange,
  'suitcase': wordSuitcase,
  'tea': wordTea,
  'ticket': wordTicket,
  'umbrella': wordUmbrella,
}

export const logoSources = {
  'primary': logoPrimary,
  'on-dark': logoOnDark,
  'mono-light': logoMonoLight,
  'mono-dark': logoMonoDark,
}

export const lockupSources = {
  'horizontal': lockupHorizontal,
  'horizontal-on-dark': lockupHorizontalOnDark,
  'stacked': lockupStacked,
  'stacked-on-dark': lockupStackedOnDark,
  'app-icon': lockupAppIcon,
}

export const neighbourSources = {
  'child-on-bicycle': neighbourChildOnBicycle,
  'father-and-child': neighbourFatherAndChild,
  'girl-with-umbrella': neighbourGirlWithUmbrella,
  'grandfather-reading': neighbourGrandfatherReading,
  'grandmother-with-flowers': neighbourGrandmotherWithFlowers,
  'teen-with-ball': neighbourTeenWithBall,
  'woman-at-market': neighbourWomanAtMarket,
  'woman-with-bread': neighbourWomanWithBread,
}

export const patternSources = {
  'day': patternDay,
  'night': patternNight,
}

export const fontSources = {
  'Baloo2-Bold': fontBaloo2Bold,
  'AtkinsonNext-Regular': fontAtkinsonNextRegular,
  'AtkinsonNext-Bold': fontAtkinsonNextBold,
}
