import type { ScreenDoc } from '../../doc.ts';

export default {
  summary: 'Öğretmenin sınıf formu. Eksik alan yerini söyler, silme ancak kayıttan sonra görünür.',
  tone: 'page',
  device: 'phone',
  tryIt: [
    'Hiçbir şey yazmadan “Save the class” butonuna basın. Üstte iki satır belirir, satıra basınca odak alanına gider.',
    'Ada “Class 4A” yazıp kaydedin. Sunucunun cevabı aynı alanın altında görünür.',
    'Kaydettikten sonra “Delete the class” butonuna basın. Odak sınıfı koruyan seçenektedir.',
  ],
  why: [
    { topic: 'Yazarken uyarmaz', text: 'Hatalar yalnızca gönderince çıkar. Düzelen alanın hatası hemen kalkar.' },
    { topic: 'Zorunlu olan sayılır, olmayan yazılır', text: 'İki alan zorunludur. Ötekilerin yanında “optional” durur.' },
    { topic: 'Silme sonradan gelir', text: 'Henüz kaydedilmemiş sınıfın silinecek bir şeyi yoktur. Bölüm kayıttan sonra belirir.' },
    { topic: 'Ne gidecek, ne kalacak', text: 'Pencere silinenleri söyler. Çocukların haritası kalır, bu da yazılıdır.' },
  ],
} satisfies ScreenDoc;
