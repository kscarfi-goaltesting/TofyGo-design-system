import type { CharacterPose } from '@ds/core';

/** Her pozun yeri. Storybook'un Tofy sayfası ve kitap aynı listeyi okur; bu dosya bu yüzden React ve tarayıcı istemez. */
export const poseUses: Readonly<Record<CharacterPose, string>> = {
  welcome: 'Karşılamada, selamın ardından.',
  loading: 'Uzun süren yüklemede. Yükleme göstergesi kendisi çizer.',
  offline: 'Bağlantı kesilince. Çevrimdışı ekranı kendisi çizer.',
  empty: 'Boş ekranda: daha bir şey eklenmemişken.',
  reading: 'Hikâye rafında ve okuma becerisini anlatırken.',
  writing: 'Boş defterde ve yazma becerisini anlatırken.',
  sign: 'Kısa bir duyuruda. Yazı levhanın üstüne değil, yanındaki başlığa yazılır.',
  istanbul: 'İstanbul damgası basılınca, zıplamanın ardından.',
  london: 'Londra damgası basılınca, zıplamanın ardından.',
  'new-york': 'New York damgası basılınca, zıplamanın ardından.',
  tokyo: 'Tokyo damgası basılınca, zıplamanın ardından.',
};
