import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'Ekranın altındaki tek ana iş; içerik kayarken yerinde kalır.',
  when: ['Ekranda bir ana iş varsa: "Check", "Continue", "Save".', 'İçerik uzunsa ve buton hep elin altında kalsın istiyorsanız.', 'Bir soru ya da form ekranında.'],
  whenNot: [
    { text: 'Cevabın sonucu gösterilecekse', use: 'FeedbackBar' },
    { text: 'Uygulamanın bölümleri arasında geçilecekse', use: 'NavigationBar' },
    { text: 'Birçok küçük iş varsa', use: 'Toolbar' },
    { text: 'İş kısa bir bölümün içindeyse', use: 'Button' },
  ],
  anatomy: {
    story: 'WithSecondary',
    parts: [
      { name: 'Çubuk', selector: '.ds-action-bar', text: 'Ekranın iki kenarına kadar uzanır.' },
      { name: 'İkincil buton', selector: '.ds-action-bar__secondary', text: 'En çok bir tane. Ana butondan önce gelir.' },
      { name: 'Ana buton', selector: '.ds-action-bar__main', text: 'Ekranın tek dolu butonu.' },
    ],
  },
  rules: [
    { id: 'one-main', do: 'Tek dolu buton, yanındaki sessiz.', dont: 'İki dolu buton yan yana.', why: 'Çocuk en belirgin butona basar. İkisi de belirginse düşünmeden birini seçer.' },
    { id: 'say-the-step', do: 'Buton olacak işi söylüyor.', dont: 'Buton yalnızca onaylıyor.', why: 'Çocuk butona basmadan ne olacağını bilmeli. "OK" bunu söylemez.' },
    { id: 'keep-in-place', do: 'Ana buton hep sonda.', dont: 'Ana buton başta, "Skip" sonda.', why: 'Parmak yeri ezberler. Yer değişirse çocuk "Check" diye "Skip" butonuna basar.' },
  ],
  behavior: [
    { topic: 'Dar kap', text: 'Ana buton satırda kalan yeri doldurur. İkincil buton sığmazsa üst satıra çıkar.' },
    { topic: 'Geniş kap', text: 'Butonlar içerik sütununa hizalanır: ikincil buton başta, ana buton sonda.' },
    { topic: 'Cevaptan sonra', text: 'FeedbackBar aynı yere gelir ve butonu aynı noktada durur. Ortalanmış içerik de oynamasın diye iki çubuğa da `keepSpace` verilir.' },
    { topic: 'Web’de altta kalma', text: 'Kayan kabın son çocuğu olmalı. `sticky={false}` verilirse akışta durur, zemini ve çizgisi kalkar.' },
    { topic: 'Büyük yazı', text: 'Web’de çubuk kayan kabın yarısını geçerse yapışmaz, içeriğin sonunda durur.' },
    { topic: 'Native’de altta kalma', text: 'SafeAreaScreen ya da KeyboardAwareForm’un `footer` alanına koyun. Güvenli payı kendi bırakır, klavye açılınca onun üstüne çıkar.' },
    { topic: 'Uzun metin', text: 'Butonun yazısı alt satıra iner ve çubuk uzar. İkincil buton üst satıra geçer.' },
    { topic: 'Boş hâl', text: 'Yoktur: ana iş yoksa çubuk da konmaz.' },
    { topic: 'Hata hâli', text: 'Çubuk hatayı göstermez. Eksik alan kendi mesajını taşır, buton yeniden basılır kalır.' },
  ],
  motion: {
    story: 'Selecting',
    moments: [
      { when: 'İş sonradan çıkınca', what: 'Çubuk ekranın altından gelir ve belirir. Sayfayla birlikte gelen çubuk kıpırdamaz.', tokens: ['motion.open', 'motion.fade'] },
      { when: 'İş kalmayınca', what: 'Aşağı iner ve solar. O anda basılmaz olur.', tokens: ['motion.close'] },
      { when: 'İçerik kayınca', what: 'Hareket yoktur; ana iş hep aynı yerdedir.', tokens: [] },
    ],
  },
  writing: {
    rules: ['Ana buton tek eylemdir ve kısadır: "Check".', 'İkincil buton da bir eylemdir: "Skip", "Listen".'],
    examples: [
      { audience: 'child', good: 'Check', bad: 'Submit your answer' },
      { audience: 'adult', good: 'Save the lesson', bad: 'OK' },
    ],
  },
  accessibility: {
    keyboard: [{ keys: 'Tab', does: 'İçerikten sonra önce ikincil, sonra ana butona gelir.' }],
    says: ['Skip, button', 'Check, button'],
    notes: ['Çubuğun kendisi okunmaz, yalnızca butonları okunur.', 'Web’de odak alan öğe çubuğun altında kalmaz: çubuk kayan kaba kendi boyu kadar `scroll-padding-block-end` verir.'],
  },
  related: ['Button', 'FeedbackBar', 'NavigationBar', 'Toolbar'],
} satisfies ComponentDoc;
