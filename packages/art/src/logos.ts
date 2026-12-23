import { logoColors, logoLetters, logoViewBox } from './data/logo.ts'
import type { LogoName } from './names.ts'
import type { SvgText } from './types.ts'

const wordmark = ([tofy, go]: readonly [string, string]): SvgText =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${logoViewBox}"><path fill="${tofy}" fill-rule="evenodd" d="${logoLetters.tofy}"/><path fill="${go}" fill-rule="evenodd" d="${logoLetters.go}"/></svg>`

/**
 * Yalnızca harflerden oluşan logo. En küçük genişlik 64 px; altında uygulama simgesi (`loadLockup('app-icon')`),
 * 24 px altında pati (`pawShape`) durur. Dört yanda genişliğin %17'si kadar boşluk kalır.
 */
export const logos: Readonly<Record<LogoName, SvgText>> = {
  primary: /* @__PURE__ */ wordmark(logoColors.primary),
  'on-dark': /* @__PURE__ */ wordmark(logoColors['on-dark']),
  'mono-light': /* @__PURE__ */ wordmark(logoColors['mono-light']),
  'mono-dark': /* @__PURE__ */ wordmark(logoColors['mono-dark']),
}

export type LogoSurface =
  | 'white'
  | 'morning'
  | 'paper'
  | 'dusk'
  | 'street-light'
  | 'city-park'
  | 'reef'
  | 'passport'
  | 'night-train'

/** Hangi zeminde hangi logo durur. Fotoğraf ve desen üstüne logo konmaz. */
export const logoForSurface: Readonly<Record<LogoSurface, LogoName>> = {
  white: 'primary',
  morning: 'primary',
  paper: 'primary',
  dusk: 'mono-dark',
  'street-light': 'mono-dark',
  'city-park': 'mono-dark',
  reef: 'mono-dark',
  passport: 'mono-light',
  'night-train': 'on-dark',
}
