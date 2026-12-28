import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'Telefonun kamerasıyla okunan kare kod: sınıfa katılmak ya da uygulamayı indirmek için.',
  when: ['Öğretmen sınıf kodunu tahtada ya da kâğıtta paylaşacaksa.', 'Bilgisayar ekranından telefona geçilecekse: uygulamayı indirmek, raporu açmak.'],
  whenNot: [
    { text: 'Kodu okutacak telefon, onu gösteren telefonsa', use: 'Button' },
    { text: 'Aynı ekranda başka bir sayfaya gidilecekse', use: 'Link' },
    { text: 'Kod yalnızca kopyalanacaksa', use: 'CopyButton' },
  ],
  anatomy: {
    story: 'Default',
    parts: [
      { name: 'Kart', selector: '.ds-qrcode', text: 'Her temada beyaz. Kodun çevresinde dört karelik boşluk bırakır.' },
      { name: 'Kod', selector: '.ds-qrcode__code', text: 'Bağlantıyı taşıyan kareler. Telefon kodu üç yuvarlak köşesinden bulur.' },
      { name: 'Alt yazı', selector: '.ds-qrcode__caption', text: 'Elle yazılacak kod. Dokununca hepsi birden seçilir.' },
    ],
  },
  rules: [
    { id: 'short-link', do: 'Bağlantı kısa, kareler iri.', dont: 'Bağlantı uzun, kareler ince.', why: 'Kareler inceldikçe telefon daha çok yaklaşmak ister. İzleme ekleri bağlantıdan çıkarılır.' },
    { id: 'with-caption', do: 'Altında elle yazılacak kod var.', dont: 'Kod tek başına.', why: 'Kamerası olmayan da katılabilmeli. Öğretmen kodu sesli de okuyabilir.' },
    { id: 'say-what', do: 'Yanında ne olacağı yazıyor.', dont: 'Kod açıklamasız duruyor.', why: 'Kare kod nereye gittiğini göstermez. Okutan, ne açılacağını önceden bilmeli.' },
    { id: 'same-phone', do: 'Telefonda buton duruyor.', dont: 'Telefonda kare kod duruyor.', why: 'Telefon kendi ekranını okutamaz. Aynı işi telefonda bir buton yapar.' },
  ],
  behavior: [
    { topic: 'Renk', text: 'Kart beyaz, kareler koyudur. Koyu temada ve yüksek karşıtlıkta da değişmez: ters kodu bazı telefonlar okumaz.' },
    { topic: 'Boy', text: '`sm` masadaki ekran, `md` kart ve pencere, `lg` tahta ve poster içindir. Uzaktan okunacak kod büyük seçilir.' },
    { topic: 'Hata payı', text: '`level="M"` ekranda yeter. Baskıda `Q` seçilir: kâğıt kirlense de okunur, kareler biraz sıklaşır.' },
    { topic: 'Üretim', text: 'Kod cihazda üretilir. Bağlantı hiçbir servise gönderilmez, internet gerekmez.' },
    { topic: 'Kopyalama', text: 'Kopyalama butonu kartın içinde değildir. `CopyButton` bir `Stack` ile kartın altına ya da yanına konur.' },
    { topic: 'Dar kap', text: 'Kart kabına sığar, kod kare kalır. Yanındaki yazıya yer açmak için küçülmez.' },
    { topic: 'Uzun alt yazı', text: 'Kelime sığmazsa yazı küçülür, ortadan bölünmez.' },
    { topic: 'Uzun bağlantı', text: 'Bağlantı uzadıkça kareler incelir. En çok 666 harf sığar, `Q` ile 482. “ş” ve “ğ” gibi harfler iki yer tutar.' },
    { topic: 'Boş hâl', text: '`value` boşken aynı boyda bir yer tutucu durur, kod gelince sayfa kaymaz. Ekran okuyucu olmayan kodu söylemez.' },
    { topic: 'Hata hâli', text: 'Sığmayan bağlantıda yanlış kod çizilmez, kartta kısa bir bağlantı istenir. Geliştirme sürümünde uyarı da çıkar.' },
  ],
  motion: { moments: [] },
  writing: {
    rules: ['`label` okutunca ne olacağını söyler, “QR code” demez.', 'Alt yazı kısa koddur, bağlantının kendisi değildir.', 'Sınıf kodu bir kelime ve iki rakamdır: “RIVER 27”. Sesli okununca harfler karışmaz.', 'Yanındaki cümle ne yapılacağını söyler: “Open the camera and point it at the code.”'],
    examples: [{ audience: 'adult', good: 'Scan to join class 4A', bad: 'QR code' }],
  },
  accessibility: {
    keyboard: [{ keys: 'Tab', does: 'Durmaz. Kod basılmaz, yalnızca okunur.' }],
    says: ['Scan to join class 4A, image', 'RIVER 27'],
    notes: ['Kod tek resimdir, kareler tek tek okunmaz.', 'Kamera kullanamayan için alt yazı ya da bir bağlantı her zaman yanında durur.', 'Alt yazı gerçek yazıdır: büyür, seçilir ve ekran okuyucu okur.'],
  },
  related: ['CopyButton', 'Link', 'Button', 'Image'],
} satisfies ComponentDoc;
