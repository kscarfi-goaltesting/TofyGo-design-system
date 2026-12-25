import type { Messages } from '@ds/core';

/**
 * VoiceOver ve TalkBack elle denetim listesi. Storybook'un ve kitabın sayfası aynı satırları buradan okur.
 * Beklenen okuma hazır metinlerden türer: metin değişince liste de değişir. Rol adını telefon kendi diliyle söyler, sözcüğü farklı olabilir.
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
/** Uygulamanın verdiği söz ve telefonun söylediği rol: İngilizcesi ve Türkçesi. */
type Say = (en: string, tr: string) => string;

const step = (does: string, hears: Step['hears']): Step => ({ does, hears, ios: 'Denenmedi', android: 'Denenmedi' });

/** Listedeki her hareketin iki telefonda karşılığı. */
export const gestures = [
  { name: 'Sağa kaydır', ios: 'Tek parmakla sağa', android: 'Tek parmakla sağa', does: 'Sıradaki parçaya geçer.' },
  { name: 'İki kez dokun', ios: 'Ekranın herhangi bir yerine', android: 'Ekranın herhangi bir yerine', does: 'Seçili parçaya basar.' },
  { name: 'Yukarı kaydır', ios: 'Tek parmakla yukarı', android: 'Tek parmakla yukarı', does: 'Kaydırıcının değerini bir adım artırır.' },
  { name: 'İşler listesini aç', ios: 'Rotoru “Actions” yapıp aşağı kaydır', android: 'Üç parmakla dokun, “Actions” seç', does: 'Satırın kendi işlerini okur.' },
  { name: 'Geri hareketi', ios: 'İki parmakla Z çiz', android: 'Telefonun geri tuşu', does: 'Açık pencereyi kapatır.' },
];

export const subjects: Subject[] = [
  {
    title: 'Soru akışı',
    page: 'ekranlar-soru--belge',
    start: 'Soru ekranını açın ve ilk soruyu baştan sona çözün. Soru ve şıklar iki dilde de İngilizcedir.',
    steps: [
      step('Ekranı aç', (m, say) => `${m.QuestionHeader.position(1, 3)}. What is the talk about?, ${say('heading', 'başlık')}`),
      step('Sağa kaydır', (m, say) => `${m.QuestionHeader.listen}, ${say('button', 'düğme')}`),
      step('Sağa kaydır, ikinci şıkka gel', (_, say) => `A science fair, ${say('radio button, not checked', 'radyo düğmesi, işaretli değil')}`),
      step('İki kez dokun', (m, say) => `${m.FeedbackBar['not-yet']} ${m.FeedbackBar['not-yet-action']}, ${say('button', 'düğme')}`),
      step('Butona bas, aynı şıkka dön', (m, say) => `A science fair ${m.AnswerOption.disabled}, ${say('radio button, dimmed', 'radyo düğmesi, kapalı')}`),
      step('Başka bir yanlış şıkta iki kez dokun', (m) => `${m.FeedbackBar.hint} Listen for the word “bus”.`),
      step('Doğru şıkta iki kez dokun', (m, say) => `${m.FeedbackBar.correct} ${m.FeedbackBar['correct-action']}, ${say('button', 'düğme')}`),
    ],
  },
  {
    title: 'AlertDialog',
    page: 'alert-dialog--belge',
    start: 'İlk örnekteki butonla silme sorusunu açın.',
    steps: [
      step('Pencereyi aç', (_, say) => say('Delete Class 4B?, heading', '4B silinsin mi?, başlık')),
      step('Sağa kaydır, sona kadar git', (_, say) => say('Keep class, button, comes last. The page behind is never read', 'Sınıfı koru, düğme, en son gelir. Arkadaki sayfa hiç okunmaz')),
      step('Geri hareketi', (_, say) => say('Delete class, button. The cursor is back on the opener', 'Sınıfı sil, düğme. İmleç, pencereyi açan butona döner')),
    ],
  },
  {
    title: 'Sheet',
    page: 'sheet--belge',
    start: 'İlk örnekteki butonla paneli açın. Aynı denemeyi kapatma butonuyla da yapın.',
    steps: [
      step('Paneli aç', (_, say) => say('New words, heading', 'Yeni kelimeler, başlık')),
      step('Geri hareketi', (_, say) => say('New words, button. The cursor is back on the opener', 'Yeni kelimeler, düğme. İmleç, paneli açan butona döner')),
      step('Yeniden aç, kapatma butonunda iki kez dokun', (_, say) => say('New words, button. The page does not start from the top', 'Yeni kelimeler, düğme. Sayfa baştan okunmaz')),
    ],
  },
  {
    title: 'Select',
    page: 'select--belge',
    start: 'Henüz seçilmemiş bir alanla başlayın.',
    steps: [
      step('Alana gel', (m, say) => `${say('Your city', 'Şehir')}, ${m.Select.placeholder}, ${say('pop-up button', 'açılır düğme')}`),
      step('İki kez dokun', (_, say) => say('Your city, heading', 'Şehir, başlık')),
      step('Sağa kaydır, ikinci satıra gel', (m, say) => `${say('London', 'Londra')}, ${m.common.position(2, 6)}`),
      step('İki kez dokun', (_, say) => say('Your city, London. The list closes, the cursor is back on the field', 'Şehir, Londra. Liste kapanır, imleç alana döner')),
      step('Listeyi yeniden aç, aynı satıra gel', (m, say) => `${say('London', 'Londra')}, ${m.common.selected}`),
    ],
  },
  {
    title: 'Slider',
    page: 'slider--belge',
    start: 'İlk örnek %60 ile açılır.',
    steps: [
      step('Şeride gel', (_, say) => say('Volume, 60%, adjustable', 'Ses düzeyi, %60, ayarlanabilir')),
      step('Yukarı kaydır', (_, say) => say('The new value is read once and is above 60%', 'Yeni değer bir kez okunur, %60’tan büyüktür')),
      step('Sona gelene kadar yukarı kaydır', (_, say) => say('100%. The value stops there', '%100. Değer orada kalır')),
    ],
  },
  {
    title: 'SwipeActions',
    page: 'swipe-actions--belge',
    start: 'Yalnızca iOS ve Android’de vardır. Satırı kaydırmadan iki işi de yapın.',
    steps: [
      step('Satıra gel', (_, say) => say('Deniz, 12 words this week, button, actions available', 'Deniz, bu hafta 12 kelime, düğme, işlemler kullanılabilir')),
      step('İşler listesini aç', (_, say) => say('Print. Delete', 'Yazdır. Sil')),
      step('Sağa kaydır, menüye gel', (_, say) => say('Actions for Deniz, button', 'İşlemler: Deniz, düğme')),
      step('İki kez dokun, menüde gez', (_, say) => say('Print. Delete. Same order as on the row', 'Yazdır. Sil. Satırdakiyle aynı sıra')),
    ],
  },
  {
    title: 'Toast',
    page: 'toast--belge',
    start: '“Live” örneğindeki butona basın ve hiçbir şeye dokunmayın.',
    steps: [
      step('Haberin gelmesini bekle', (m, say) => `${m.Alert.correct}: ${say('Saved to your notebook. The cursor does not move', 'Defterine eklendi. İmleç yerinden oynamaz')}`),
      step('Sağa kaydırıp habere gel', (m, say) => `${m.common.close}, ${say('button', 'düğme')}`),
      step('“OverDialog” örneğinde pencereyi aç, butona bas', (m, say) => `${m.Alert.correct}: ${say('Link copied. The window stays open', 'Bağlantı kopyalandı. Pencere açık kalır')}`),
      step('İçinde iş olan haberi bekle', (_, say) => say('Bring it back, button. It stays until it is closed', 'Geri getir, düğme. Kapatılana kadar ekranda kalır')),
    ],
  },
  {
    title: 'Carousel',
    page: 'carousel--belge',
    start: 'Beş şehirli örneği açın.',
    steps: [
      step('İlk karta gel', (m, say) => `${say('Istanbul', 'İstanbul')}, ${m.Carousel.position(1, 5)}`),
      step('Sonraki butonunda iki kez dokun', (m, say) => `${say('London', 'Londra')}, ${m.Carousel.position(2, 5)}`),
      step('Son karta kadar ilerle', (m, say) => `${m.common.next}, ${say('button, dimmed. The cursor stays', 'düğme, kapalı. İmleç yerinde kalır')}`),
    ],
  },
  {
    title: 'JourneyMap',
    page: 'journey-map--belge',
    start: 'Dört şehirli haritayı açın. İzler ve Tofy hiç okunmamalı.',
    steps: [
      step('Haritaya gel', (m, say) => m.JourneyMap.done(say('Istanbul', 'İstanbul'))),
      step('Sağa kaydır', (m, say) => m.JourneyMap.current(say('London', 'Londra'))),
      step('Bir daha sağa kaydır', (m) => m.JourneyMap.next('Tokyo')),
      step('Son durağa gel', (m, say) => m.JourneyMap.ahead(say('Cairo', 'Kahire'))),
      step('“Walking” örneğinde sonraki şehre geç', (m, say) => m.JourneyMap.arrived(say('London', 'Londra'))),
    ],
  },
];

export const sayEnglish: Say = (en) => en;
export const sayTurkish: Say = (_, tr) => tr;
export const resultText = (result: Result): string => (typeof result === 'string' ? result : `${result.ok ? 'Tamam' : 'Düzeltilecek'}: ${result.device}, ${result.day}${result.note ? `. ${result.note}` : ''}`);
