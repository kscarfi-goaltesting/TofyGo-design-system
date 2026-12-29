import type { ScreenDoc } from '../../doc.ts';

export default {
  summary: 'Ders bitince çocuk günün kelimeleriyle oynar, sonra bir öykü dinler ya da kısa bir film izler.',
  tone: 'play',
  device: 'phone',
  views: [
    { story: 'Default', label: 'Ders bitince' },
    { story: 'FirstOpen', label: 'İlk açılış' },
  ],
  tryIt: [
    '“Flashcards” kartını açın ve “Again” butonuna basın. Kelime sıranın sonunda yeniden gelir.',
    '“Match the Words” oyununda bir çizime, sonra başka bir kelimeye basın. İkisi de sarı olur, sonra yeniden denenir.',
    '“Story Order” oyununda kareleri taşımadan “Check” butonuna basın. Yeri yanlış olan kareler sarı olur, buton yerinde kalır.',
    'Bir oyunu bitirin ve “Back to games” butonuna basın. Kartında “Done” yazar, oyun yeniden açılır.',
    '“Listen and watch” rafını kaydırın, “The little seal” öyküsünü açın ve “Play” butonuna basın. Örnek kayıt sessizdir, sözleri “Show the words” açar.',
    'Baştan başlatın ve ilk açılışı izleyin. Amblem basar, sesler sorulur, oyunlar gelir.',
  ],
  why: [
    { topic: 'Önce oyunlar', text: 'Çocuk buraya oynamaya gelir: altı oyun birden görünür. Öykü ve film isteyene kalır, alttaki rafta durur.' },
    { topic: 'Aynı kelimeler, başka işler', text: 'Dersin altı kelimesi dört oyunda yeniden gelir. Çocuk onları görür, duyar, eşler ve yazar.' },
    { topic: 'Oyun bir ekrana sığar', text: 'Eşlenecek kartlar aynı anda görünür, çocuk hatırlarken sayfa kaydırmaz. Yatay telefonda oyunun adı ya da kelimeleri yana geçer.' },
    { topic: 'Tofy kartların üstünde', text: 'İlk ekranda selam verir, dokununca yeniden selamlar. Ayağı kartın kenarına basar, kartları aşağı itmez. Oyun sürerken görünmez, yalnızca bulunan nesneye sevinir.' },
    { topic: 'Bitiş sakindir', text: 'Oyun kısa bir ödüldür, tam ekran kutlama açmaz. Tofy tek cümle söyler, bitmiş oyun arkasında görünür.' },
    { topic: 'Yanlış durdurmaz', text: 'Uymayan parça sarı olur, çocuk hemen yeniden dener. Can, süre ve puan yoktur, ilerleme yalnızca artar.' },
    { topic: 'Dönüş yolu hep açık', text: 'Geri butonu oyun yüklenirken ve bağlantı yokken de durur, bekleme onun altını doldurur. Yarım kalan oyun için soru sorulmaz.' },
    { topic: 'Önce soru, sonra öykü', text: 'Öykünün ve filmin sorusu başlamadan okunur. Çocuk neyi dinleyeceğini bilir.' },
  ],
} satisfies ScreenDoc;
