// "30 dakikada soru ekranı" sayfasının durakları. Sayfanın betiği, telefon ve resimleri çeken iş aynı listeyi okur.
export interface Stop {
  /** Bu başlığa gelince. İlk durağın başlığı yoktur: sayfanın başıdır. */
  heading?: string;
  /** Sayfadaki kaçıncı `QuestionScreen.tsx`? 0: ekran henüz yok. */
  screen: number;
  /** Doğru şık seçilmiş midir? */
  answered: boolean;
  /** Telefonun altındaki söz. Yazmıyorsa adımın kendi "Şimdi böyle" sözüdür. */
  text?: string;
  /** Telefon ve tablette kodun altında duran resim: adı, ilk ve son parçası. */
  picture?: { name: string; from: string; to: string };
}
export const stops: Stop[] = [
  { screen: 3, answered: true, text: 'Sonunda bu ekran olacak.' },
  { heading: 'sorulari-yazin', screen: 0, answered: false },
  { heading: 'ekrani-kurun', screen: 1, answered: false, picture: { name: 'soru', from: '.ds-lesson-progress', to: '.ds-answer-group' } },
  { heading: 'cevap-anini-baglayin', screen: 2, answered: true, picture: { name: 'cevap', from: '.ds-lesson-progress', to: '.ds-answer-group' } },
  { heading: 'siradaki-soruya-gecin', screen: 3, answered: true, picture: { name: 'cubuk', from: '.ds-answer-group', to: '.ds-feedback-bar' } },
  { heading: 'ekranin-tamami', screen: 3, answered: true, text: 'Ekranın tamamı: iki soru, baştan sona.' },
  { heading: 'sesi-ve-sahneyi-ekleyin', screen: 4, answered: false, picture: { name: 'sahne', from: '.ds-lesson-progress', to: '.ds-question-header' } },
];
