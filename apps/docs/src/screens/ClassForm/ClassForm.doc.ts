import type { ScreenDoc } from '../../doc.ts';

export default {
  summary: 'Öğretmenin sınıf formu. Kaydedilince tek satıra katlanır, altında çocukların katılma kodu durur.',
  tone: 'page',
  device: 'phone',
  views: [
    { story: 'Default', label: 'Yeni sınıf' },
    { story: 'Saved', label: 'Kaydedilmiş' },
  ],
  tryIt: [
    'Hiçbir şey yazmadan “Save the class” butonuna basın. Üstte iki satır belirir, satıra basınca odak alanına gider.',
    'Ada “Class 4A” yazın, bir seviye seçip kaydedin. Sunucunun cevabı aynı alanın altında görünür.',
    'Adı “Class 4B” yapıp kaydedin. Form tek satıra katlanır, altında kod açılır.',
    '“Change” butonuna basın. Form yazdıklarınızla geri açılır, silme kartı onun altındadır.',
    '“Delete the class” butonuna basın. Odak sınıfı koruyan seçenektedir.',
  ],
  why: [
    { topic: 'Yazarken uyarmaz', text: 'Hatalar yalnızca gönderince çıkar. Düzelen alanın hatası hemen kalkar.' },
    { topic: 'Zorunlu olan sayılır, olmayan yazılır', text: 'İki alan zorunludur. Ötekilerin yanında “optional” durur.' },
    { topic: 'Kayıttan sonra sıra çocuklarda', text: 'Biten form yer tutmaz: seviyeyi ve dönemi söyleyen tek satır kalır. Boşalan yerde sınıfa katılma kodu durur.' },
    { topic: 'Kod iki yoldan', text: 'Telefonu olan kareyi okutur, olmayan “RIVER 27” yazar. “Print a card for each child” ikisini de çocuğun adıyla bir karta basar.' },
    { topic: 'Değişince kod aynı kalır', text: 'Form geri açılınca üstte kodun değişmeyeceği yazar. Dağıtılan kartlar geçerlidir.' },
    { topic: 'Haber ve odak satırda', text: 'Kayıttan sonra “Class 4B is ready.” okunur, odak katlanan satıra gelir. “Change” odağı forma götürür.' },
    { topic: 'Silme formun altındadır', text: 'Kaydedilmemiş sınıfın silinecek bir şeyi yoktur. Kayıttan sonra da silme, kodun yanında değil açılan formun altındadır.' },
    { topic: 'Ne gidecek, ne kalacak', text: 'Pencere silinenleri söyler. Çocukların haritası kalır, bu da yazılıdır.' },
  ],
} satisfies ScreenDoc;
