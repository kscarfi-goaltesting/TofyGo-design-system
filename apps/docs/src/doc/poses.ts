import type { CharacterPose } from '@ds/core';

/** Her pozun yeri. Storybook'un Tofy sayfası ve kitap aynı listeyi okur; bu dosya bu yüzden React ve tarayıcı istemez. */
export const poseUses: Readonly<Record<CharacterPose, string>> = {
  passport: 'Karşılamada, selamın ardından.',
  suitcase: 'Yola çıkarken: yeni şehir ya da yeni bölüm açılınca.',
  map: 'Sıradaki şehir seçilirken ve boş haritada.',
  waiting: 'Boş ekranda: daha bir şey eklenmemişken.',
  reading: 'Hikâye rafında ve okuma becerisini anlatırken.',
  writing: 'Boş defterde ve yazma becerisini anlatırken.',
  sign: 'Kısa bir duyuruda. Yazı levhanın üstüne değil, yanındaki başlığa yazılır.',
  istanbul: 'İstanbul damgası basılınca, zıplamanın ardından.',
  london: 'Londra damgası basılınca, zıplamanın ardından.',
  'new-york': 'New York damgası basılınca, zıplamanın ardından.',
  tokyo: 'Tokyo damgası basılınca, zıplamanın ardından.',
};
