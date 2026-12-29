import type { ScreenDoc } from '../../doc.ts';

export default {
  summary: 'Ebeveyn kapıdan geçer, sonra üç kısa adımda aile hesabını kurar.',
  tone: 'calm',
  device: 'phone',
  views: [
    { story: 'Default', label: 'Kapı' },
    { story: 'LastStep', label: 'Son adım' },
  ],
  tryIt: [
    '“Start” butonuna basın ve sorunun cevabını sayı tuşlarıyla yazın. Doğru cevap kurulumu açar.',
    'E-postaya “deniz@” yazıp alandan çıkın. Uyarı yalnızca yazdığınız alanın altında belirir.',
    'Adresi ve şifreyi tamamlayıp “Send me a code” butonuna basın. 000000 tutmaz, öbür altı rakam sonraki adımı açar.',
    'İkinci adımda geri okuna basın. Yazdıklarınız yerindedir, kod yeniden istenmez.',
    'Son adımda önce “Dark”, sonra “Türkçe” seçin. Bütün ekran yerinde değişir.',
  ],
  why: [
    { topic: 'Önce kapı', text: 'Kurulum çarpma sorusunun arkasındadır. Çocuk e-posta ya da şifre alanı görmez.' },
    { topic: 'İlk ekran tek bloktur', text: 'Başlık, üç adım ve “Start” ekranın ortasında bir arada durur. Ebeveyn ne sorulacağını ve nereden başlayacağını tek bakışta görür.' },
    { topic: 'Hata zamanında gelir', text: 'Yazılan alandan çıkınca söylenir, boş geçilene bir şey denmez. Eksikler ana butona basınca sayılır.' },
    { topic: 'Kod tek başına durur', text: 'Kod beklenirken öbür alanlar çekilir: kod ve uyarısı küçük telefonda da bir arada görünür. Altıncı rakamdan sonra basılacak buton yoktur.' },
    { topic: 'Çocuğun gerçek adı sorulmaz', text: 'Takma ad ve resim yeter. Okuyamayan çocuk kendi haritasını resimden tanır.' },
    { topic: 'Hazır olan kapalı durur', text: 'Sessiz saatler ve saat dilimi dolu gelir. Değiştirmek isteyen açar.' },
    { topic: 'Seçim yerinde denenir', text: 'Dil ve tema seçilince ekranın kendisi değişir. Kurulum cihazın diliyle açılır.' },
    { topic: 'Uygulamada ve sitede', text: 'Telefonda klavye yazılan alanı örtmez, başlık yerinde kalır. Sitede ilk Tab durağı menüyü atlatır, sayfa yardım bağlantılarıyla biter.' },
  ],
} satisfies ScreenDoc;
