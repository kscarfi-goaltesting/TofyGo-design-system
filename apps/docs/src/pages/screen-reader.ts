import { cities, neighbours } from '@ds/art';
import type { Messages } from '@ds/core';

/**
 * VoiceOver ve TalkBack elle denetim listesi. Storybook'un ve kitabın sayfası aynı satırları buradan okur.
 * Beklenen okuma hazır metinlerden türer: metin değişince liste de değişir. Rol adını telefon kendi diliyle söyler, sözcüğü farklı olabilir.
 * Örneğin kendi yazısı (soru, şehir, buton adı) dil değişince de İngilizce kalır: iki dilde aynı yazılır. `scripts/audit-docs.ts` örnekle karşılaştırır.
 */
export type Result = 'Denenmedi' | { day: string; device: string; ok: boolean; note?: string };
export interface Step {
  /** Yapılacak hareket. */
  does: string;
  /** Beklenen okuma, iki dilde. */
  hears: (m: Messages, say: Say) => string;
  ios: Result;
  android: Result;
}
export interface Subject {
  title: string;
  /** Storybook sayfasının kimliği. */
  page: string;
  start: string;
  steps: Step[];
}
/** Telefonun söylediği rol ve denetleyene not: İngilizcesi ve Türkçesi. */
type Say = (en: string, tr: string) => string;

const step = (does: string, hears: Step['hears']): Step => ({ does, hears, ios: 'Denenmedi', android: 'Denenmedi' });

/** Listedeki her hareketin iki telefonda karşılığı. */
export const gestures = [
  { name: 'Sağa kaydırın', ios: 'Tek parmakla sağa', android: 'Tek parmakla sağa', does: 'Sıradaki parçaya geçer.' },
  { name: 'İki kez dokunun', ios: 'Ekranın herhangi bir yerine', android: 'Ekranın herhangi bir yerine', does: 'Seçili parçaya basar.' },
  { name: 'Yukarı kaydırın', ios: 'Tek parmakla yukarı', android: 'Tek parmakla yukarı', does: 'Kaydırıcının değerini bir adım artırır.' },
  { name: 'İşler listesini açın', ios: 'Rotoru “Actions” yapıp aşağı kaydırın', android: 'Üç parmakla dokunun, “Actions” seçin', does: 'Satırın kendi işlerini okur.' },
  { name: 'Geri hareketi', ios: 'İki parmakla Z çizin', android: 'Telefonun geri tuşu', does: 'Açık pencereyi kapatır.' },
];

export const subjects: Subject[] = [
  {
    title: 'Soru akışı',
    page: 'ekranlar-soru--belge',
    start: 'Soru ekranını açın ve ilk soruyu baştan sona çözün. Soru ve şıklar iki dilde de İngilizcedir.',
    steps: [
      step('Ekranı açın, sahneye gelin', (_, say) => `${say(`${cities.cairo.name}: ${neighbours['woman-at-market'].alt}`, `${cities.cairo.nameTr}: ${neighbours['woman-at-market'].altTr}`)}, ${say('image', 'görüntü')}`),
      step('Sağa kaydırın', (m, say) => `${m.SceneCard.listen}, ${say('button', 'düğme')}`),
      step('Sağa kaydırın', (m, say) => `${m.QuestionHeader.position(1, 3)}. What is the talk about?, ${say('heading', 'başlık')}`),
      step('Sağa kaydırın, ikinci şıkka gelin', (_, say) => `A science fair, ${say('radio button, not checked', 'radyo düğmesi, işaretli değil')}`),
      step('İki kez dokunun', (m, say) => `${m.FeedbackBar['not-yet']} ${m.FeedbackBar['not-yet-action']}, ${say('button', 'düğme')}`),
      step('Butona basın, aynı şıkka dönün', (m, say) => `A science fair ${m.AnswerOption.disabled}, ${say('radio button, dimmed', 'radyo düğmesi, kapalı')}`),
      step('Başka bir yanlış şıkta iki kez dokunun', (m, say) => `${m.FeedbackBar.hint} ${m.FeedbackBar['hint-action']}, ${say('button', 'düğme')}`),
      step('Butona basın', (m) => `${m.SpeechBubble.says} Listen for the word “bus”.`),
      step('Doğru şıkta iki kez dokunun', (m, say) => `${m.FeedbackBar.correct} ${m.FeedbackBar['correct-action']}, ${say('button', 'düğme')}`),
    ],
  },
  {
    title: 'AlertDialog',
    page: 'alert-dialog--belge',
    start: 'İlk örnekteki butonla silme sorusunu açın.',
    steps: [
      step('Pencereyi açın', (_, say) => `Delete Class 4B?, ${say('heading', 'başlık')}`),
      step('Sağa kaydırın, sona kadar gidin', (_, say) => `Keep class, ${say('button, comes last. The page behind is never read', 'düğme, en son gelir. Arkadaki sayfa hiç okunmaz')}`),
      step('Geri hareketi', (_, say) => `Delete class, ${say('button. The cursor is back on the opener', 'düğme. İmleç, pencereyi açan butona döner')}`),
    ],
  },
  {
    title: 'Sheet',
    page: 'sheet--belge',
    start: 'İlk örnekteki butonla paneli açın. Aynı denemeyi kapatma butonuyla da yapın.',
    steps: [
      step('Paneli açın', (_, say) => `New words, ${say('heading', 'başlık')}`),
      step('Geri hareketi', (_, say) => `New words, ${say('button. The cursor is back on the opener', 'düğme. İmleç, paneli açan butona döner')}`),
      step('Yeniden açın, kapatma butonunda iki kez dokunun', (_, say) => `New words, ${say('button. The page does not start from the top', 'düğme. Sayfa baştan okunmaz')}`),
    ],
  },
  {
    title: 'Select',
    page: 'select--belge',
    start: 'Henüz seçilmemiş bir alanla başlayın.',
    steps: [
      step('Alana gelin', (_, say) => `Your city, Pick a city, ${say('pop-up button', 'açılır düğme')}`),
      step('İki kez dokunun', (_, say) => `Your city, ${say('heading', 'başlık')}`),
      step('Sağa kaydırın, ikinci satıra gelin', (m) => `London, ${m.common.position(2, 6)}`),
      step('İki kez dokunun', (_, say) => `Your city, London. ${say('The list closes, the cursor is back on the field', 'Liste kapanır, imleç alana döner')}`),
      step('Listeyi yeniden açın, aynı satıra gelin', (m) => `London, ${m.common.selected}`),
    ],
  },
  {
    title: 'Slider',
    page: 'slider--belge',
    start: 'İlk örnek %60 ile açılır.',
    steps: [
      step('Şeride gelin', (_, say) => `Volume, 60%, ${say('adjustable', 'ayarlanabilir')}`),
      step('Yukarı kaydırın', (_, say) => say('The new value is read once and is higher', 'Yeni değer bir kez okunur, öncekinden büyüktür')),
      step('Sona gelene kadar yukarı kaydırın', (_, say) => `100%. ${say('The value stops there', 'Değer orada kalır')}`),
    ],
  },
  {
    title: 'SwipeActions',
    page: 'swipe-actions--belge',
    start: 'Yalnızca iOS ve Android’de vardır. Satırı kaydırmadan iki işi de yapın.',
    steps: [
      step('Satıra gelin', (_, say) => `Deniz, 12 words this week, ${say('button, actions available', 'düğme, işlemler kullanılabilir')}`),
      step('İşler listesini açın', () => 'Print. Delete report'),
      step('Sağa kaydırın, menüye gelin', (_, say) => `Actions for Deniz, ${say('button', 'düğme')}`),
      step('İki kez dokunun, menüde gezin', (_, say) => `Print. Delete report. ${say('Same order as on the row', 'Satırdakiyle aynı sıra')}`),
    ],
  },
  {
    title: 'Toast',
    page: 'toast--belge',
    start: '“Live” örneğindeki butona basın ve hiçbir şeye dokunmayın.',
    steps: [
      step('Haberin gelmesini bekleyin', (m, say) => `${m.Alert.correct}: Saved to your notebook. ${say('The cursor does not move', 'İmleç yerinden oynamaz')}`),
      step('Sağa kaydırıp haberin sonuna gelin', (m, say) => `${m.common.close}, ${say('button', 'düğme')}`),
      step('“OverDialog” örneğinde pencereyi açın, butona basın', (m, say) => `${m.Alert.correct}: Link copied. ${say('The window stays open', 'Pencere açık kalır')}`),
      step('İçinde iş olan haberi bekleyin', (_, say) => `Bring it back, ${say('button. It stays until it is closed', 'düğme. Kapatılana kadar ekranda kalır')}`),
    ],
  },
  {
    title: 'Carousel',
    page: 'carousel--belge',
    start: 'Beş şehirli örneği açın.',
    steps: [
      step('İlk karta gelin', (m) => `Istanbul, ${m.Carousel.position(1, 5)}`),
      step('Sonraki butonunda iki kez dokunun', (m) => `London, ${m.Carousel.position(2, 5)}`),
      step('Son karta kadar ilerleyin', (m, say) => `${m.common.next}, ${say('button, dimmed. The cursor stays', 'düğme, kapalı. İmleç yerinde kalır')}`),
    ],
  },
  {
    title: 'JourneyMap',
    page: 'journey-map--belge',
    start: 'Dört şehirli haritayı açın. İzler ve Tofy hiç okunmamalı.',
    steps: [
      step('Haritaya gelin', (m) => m.JourneyMap.done('Istanbul')),
      step('Sağa kaydırın', (m) => m.JourneyMap.current('London')),
      step('Bir daha sağa kaydırın', (m) => m.JourneyMap.next('Tokyo')),
      step('Son durağa gelin', (m) => m.JourneyMap.ahead('Cairo')),
      step('“Walking” örneğinde sonraki şehre geçin', (m) => m.JourneyMap.arrived('London')),
    ],
  },
];

export const sayEnglish: Say = (en) => en;
export const sayTurkish: Say = (_, tr) => tr;
export const resultText = (result: Result): string => (typeof result === 'string' ? result : `${result.ok ? 'Tamam' : 'Düzeltilecek'}: ${result.device}, ${result.day}${result.note ? `. ${result.note}` : ''}`);
