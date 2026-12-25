import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'Birkaç seçenekten yalnızca birini seçtirir.',
  when: ['İki ile beş arasında seçenek varsa ve hepsi yan yana görülmeliyse.', 'Seçeneklerin açıklaması varsa.'],
  whenNot: [
    { text: 'Birden çok cevap verilebiliyorsa', use: 'CheckboxGroup' },
    { text: 'Bir sorunun şıklarıysa', use: 'AnswerGroup' },
    { text: 'İki ile dört kısa seçenek aynı ekranda görünüm değiştiriyorsa', use: 'SegmentedControl' },
    { text: 'Beşten çok seçenek varsa', use: 'Select' },
  ],
  anatomy: {
    story: 'WithDescriptions',
    parts: [
      { name: 'Soru', selector: '.ds-field__label', text: 'Grubun adıdır.' },
      { name: 'Yuvarlak', selector: '.ds-choice-box', text: 'Seçilince dolar ve içine nokta gelir.' },
      { name: 'Seçenek', selector: '.ds-choice__label', text: 'Satırın tamamı basılır.' },
      { name: 'Açıklama', selector: '.ds-choice__description', text: 'İsteğe bağlı. İki seçeneğin farkını söyler.' },
    ],
  },
  rules: [
    { id: 'start-with-one', do: 'En çok seçilen hazır geliyor.', dont: 'Her seçenek boş, kişi her seferinde seçiyor.', why: 'Hazır gelen seçenek çoğu kişiye bir dokunuş kazandırır. Karar gerçekten kişininse boş bırakılır.' },
    { id: 'all-answers', do: 'Her cevaba yer var.', dont: 'Bazı çocuklara uyan seçenek yok.', why: 'Radyo bir kez seçilince boşaltılamaz. Uyan seçenek yoksa çocuk yanlış birini seçer.' },
    { id: 'tell-apart', do: 'Seçenekler farkını söylüyor.', dont: 'Seçenekler sayı ve harf.', why: '"Level A2" bir çocuğa bir şey anlatmaz. Kısa kelime ve açıklama anlatır.' },
  ],
  behavior: [
    { topic: 'Dokunma', text: 'Satırın tamamı basılır ve en az 48 px yüksektir.' },
    { topic: 'Boş hâl', text: '`value={null}` hiçbirini seçmez. Seçildikten sonra kişi boşaltamaz.' },
    { topic: 'Salt okunur', text: 'Seçim görünür ve okunur, dokunuş değiştirmez.' },
    { topic: 'Dar kap', text: 'Yatay dizi sığarsa tek satırdır, sığmazsa hepsi alt alta iner. Bir satırda iki, altında bir seçenek kalmaz.' },
    { topic: 'Uzun metin', text: 'Alt satıra iner. Yuvarlak ilk satırın hizasında kalır.' },
    { topic: 'Hata hâli', text: '`message` grubun altına gelir. `not-yet` ve `danger` seçimin tamamını çerçeveler, `correct` yalnızca seçileni yeşile boyar. Seçim silinmez.' },
  ],
  motion: {
    story: 'Default',
    moments: [
      { when: 'Seçilince', what: 'Yuvarlak dolar, nokta küçükten büyüğe gelip oturur.', tokens: ['motion.state', 'motion.check'] },
      { when: 'Basınca', what: 'Satır 2 px iner.', tokens: ['motion.press-in', 'motion.press-out'] },
      { when: 'Sonuç gelince', what: 'Cümle seçeneklerin altından iner ve belirir. Düzelince geldiği yere döner.', tokens: ['motion.place', 'motion.fade'] },
    ],
  },
  writing: {
    rules: ['Soru cümlesiyle sorulur, seçenekler onun cevabıdır.', 'Seçenekler aynı uzunlukta tutulur.'],
    examples: [
      { audience: 'child', good: 'How hard?', bad: 'Difficulty level' },
      { audience: 'adult', good: 'When should we send the report?', bad: 'Report frequency' },
    ],
  },
  accessibility: {
    keyboard: [
      { keys: 'Tab', does: 'Gruba gelir ve seçili olanda durur. İkinci Tab gruptan çıkar.' },
      { keys: 'Ok tuşları', does: 'Sıradaki seçeneğe geçer ve onu seçer.' },
      { keys: 'Boşluk', does: 'Üzerinde durulan seçeneği seçer.' },
    ],
    says: ['How hard?, radio group. Easy, radio button, checked, 1 of 3'],
    notes: [
      'Seçili olan renkle değil, içindeki noktayla ayrılır.',
      'Native’de ok tuşu yoktur: okuyucu seçenekleri sırayla gezer, çift dokununca seçer.',
      'iOS grubun adını söylemez. Orada soru ayrı bir yazı olarak okunur.',
    ],
  },
  related: ['CheckboxGroup', 'SegmentedControl', 'Select', 'AnswerGroup'],
} satisfies ComponentDoc;
