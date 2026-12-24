// build/generate.ts yazar, elle değiştirme.
import pawWindowEmpty from '../assets/paw-window/empty.webp'
import pawWindowTofy from '../assets/paw-window/tofy.webp'
import pawWindowTofyLightPad from '../assets/paw-window/tofy-light-pad.webp'
import teachingAntNest from '../assets/teaching/ant-nest.webp'
import teachingGreenhouse from '../assets/teaching/greenhouse.webp'
import teachingMuseum from '../assets/teaching/museum.webp'
import teachingStation from '../assets/teaching/station.webp'
import teachingTelescope from '../assets/teaching/telescope.webp'
import teachingLakeVan1 from '../assets/teaching/lake-van-1.webp'
import teachingLakeVan2 from '../assets/teaching/lake-van-2.webp'
import teachingLakeVan3 from '../assets/teaching/lake-van-3.webp'
import teachingLakeVan4 from '../assets/teaching/lake-van-4.webp'

// Expo'nun web derlemesi sayı verir, Vite adres verir. İkisi de `<Image source>` içine konur.
const image = (source, width, height) => (typeof source === 'string' ? { uri: source, width, height } : source)

export const pawWindowSources = /* @__PURE__ */ (() => ({
  empty: image(pawWindowEmpty, 1200, 1010),
  tofy: image(pawWindowTofy, 1200, 1010),
  'tofy-light-pad': image(pawWindowTofyLightPad, 1200, 1010),
}))()

export const teachingSources = /* @__PURE__ */ (() => ({
  'ant-nest': image(teachingAntNest, 1200, 900),
  greenhouse: image(teachingGreenhouse, 1200, 900),
  museum: image(teachingMuseum, 1200, 900),
  station: image(teachingStation, 1200, 900),
  telescope: image(teachingTelescope, 1200, 900),
  'lake-van-1': image(teachingLakeVan1, 1200, 900),
  'lake-van-2': image(teachingLakeVan2, 1200, 900),
  'lake-van-3': image(teachingLakeVan3, 1200, 900),
  'lake-van-4': image(teachingLakeVan4, 1200, 900),
}))()
