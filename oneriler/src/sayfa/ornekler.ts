/** Ödüllü örneklerle karşılaştırma: nerede gerideyiz, bizi ne ayırıyor. `oneriler` geride kaldığımız yere cevap veren önerilerdir. */
export interface Ornek {
  ad: string;
  odul: string;
  /** Ödülün sayfası. */
  kaynak: string;
  onlar: string;
  geride: string;
  ayiran: string;
  oneriler: string[];
}

export const ornekler: Ornek[] = [
  {
    ad: 'Duolingo',
    odul: 'Apple Design Awards 2023, Delight and Fun',
    kaynak: 'https://developer.apple.com/design/awards/2023/',
    onlar: 'Karakterler sorunun içinde: cümleyi onlar söylüyor, cevaba onlar karşılık veriyor. Eğlence işin üstüne eklenmiyor, işin içinden çıkıyor.',
    geride: 'Tofy’yi soruya bilerek koymadık, yüzü ipucu verebilir. Ama yerini dolduran bir şey de yok, ekranın alt yarısı süs.',
    ayiran: 'Can, seri, sıralama ve geri sayım yok. Gün bitince ekran bir tane daha istemiyor, kapanıyor.',
    oneriler: ['sahne', 'dinleyen', 'gece'],
  },
  {
    ad: 'CapWords',
    odul: 'Apple Design Awards 2025, Delight and Fun',
    kaynak: 'https://developer.apple.com/design/awards/2025/',
    onlar: 'Bir eşyanın fotoğrafını çekiyorsun, adını öğreniyorsun. Kart dönerken o eşyanın gerçek sesi duyuluyor.',
    geride: 'Bizim kelime kartımız yalnızca kelimeyi okuyor. Kelimenin dünyada nerede durduğu görünmüyor.',
    ayiran: 'Kamera ve fotoğraf istemiyoruz, çocuktan kişisel bilgi çıkmıyor. Kelimeler aynı elden çıkmış çizimlerle geliyor.',
    oneriler: ['sokak', 'sehirler'],
  },
  {
    ad: 'Pok Pok Playroom',
    odul: 'Apple Design Awards 2021, Delight and Fun',
    kaynak: 'https://www.apple.com/newsroom/2021/06/apple-announces-winners-of-the-2021-apple-design-awards/',
    onlar: 'Seviye, kazanmak ve kaybetmek yok. Elle kaydedilmiş yumuşak sesler ve yavaş hareketlerle serbestçe kurcalanıyor.',
    geride: 'Bizde çocuğun kurcalayıp kendi bulacağı bir şey yok. Her dokunuşun tek bir doğru işi var.',
    ayiran: 'Bizde de kaybetmek yok. Ama yapılan iş dört beceriye bağlı ve aileye sakin bir rapor olarak dönüyor.',
    oneriler: ['damga', 'ezgi'],
  },
  {
    ad: 'Dropbox marka sitesi',
    odul: 'Awwwards Site of the Day, 12 Şubat 2025, 7,67',
    kaynak: 'https://www.awwwards.com/sites/dropbox-brand',
    onlar: 'Kılavuz sen kaydırdıkça kendini kuruyor. Logo, renk, çizim ve üslup hareketle anlatılıyor.',
    geride: 'Bizim sitenin ilk ekranında akılda kalan tek bir an yok. Bileşen dizini de hâlâ yazı ağırlıklı.',
    ayiran: 'Onların sitesi markayı anlatıyor. Bizde her örnek çalışan bileşendir: kodu, sesi ve üç markasıyla.',
    oneriler: ['marka', 'duvar', 'atolye'],
  },
  {
    ad: 'The Sound of Mastercard',
    odul: 'Red Dot, marka sesi',
    kaynak: 'https://www.red-dot.org/project/the-sound-of-mastercard-55385',
    onlar: 'Tek bir ezgi var. Logoda, müzikte ve ödeme anında başka düzenlemeyle geri geliyor.',
    geride: 'Bizim seslerimiz aynı aileden, ama çocuğun mırıldanacağı tek bir ezgi duyulmuyor.',
    ayiran: 'Her sesin görüntüsü ve titreşimi de var. Üçü aynı cetvelde ölçülüyor, aralarındaki fark 25 ms’yi geçmiyor.',
    oneriler: ['ezgi', 'dalga'],
  },
  {
    ad: 'Dibber',
    odul: 'Red Dot 2024, anaokulu uygulaması',
    kaynak: 'https://www.red-dot.org/project/dibber-mobile-app-for-kindergartens-72832',
    onlar: 'Anaokulu çalışanı bilgiyi kaydediyor, gününü düzenliyor ve aileyle aynı yerden yazışıyor.',
    geride: 'Bizde davet kodu sınıfın kendi sayfasında duruyor. Öğretmen sınıfı kaydedince ekran oraya götürmüyor, yalnızca "Saved." diyor.',
    ayiran: 'Rapor çocukları birbiriyle karşılaştırmıyor ve her zaman bir sonraki küçük adımı söylüyor.',
    oneriler: ['katilma', 'rapor', 'gorev'],
  },
];
/** Neyi gördüğüm, neyi göremediğim. */
export const ornekNotu = 'Awwwards, Red Dot ve Apple haber sayfaları çalıştığım ortamdan açılmıyor. O satırları ödül sayfalarının arama özetinden yazdım, uygulamaların kendisini kullanmadım.';
