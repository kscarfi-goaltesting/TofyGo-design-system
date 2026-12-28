import type { ScreenDoc } from '../../doc.ts';

export default {
  summary: 'Ebeveynin ayarları. Sesler kapalı başlar, silme en sonda durur.',
  tone: 'page',
  device: 'phone',
  views: [
    { story: 'Default', label: 'Dolu harita' },
    { story: 'EmptyMap', label: 'Boş harita' },
  ],
  tryIt: ['“Sound effects” satırındaki oynat butonuna basın. Karar vermeden önce örnek duyulur.', '“Dark” seçin. Bütün ekran yerinde kalır, yalnızca renkler değişir.', '“Delete the map” butonuna basın. Neyin gideceği tek tek yazar, odak haritayı koruyan seçenektedir. Onaylayınca sonuç butonun yerinde yazar ve okunur.'],
  why: [
    { topic: 'Önce duyar, sonra seçer', text: 'Efekt, müzik ve titreşimin yanında dene butonu vardır. Üçü de kapalı başlar.' },
    { topic: 'Kelimenin sesi burada yoktur', text: 'Öğretilen kelime ders içeriğidir. Efektler kapalıyken de çalar.' },
    { topic: 'Hatırlatma ebeveyne gider', text: 'Çocuğa bildirim gönderilmez. Satırın altındaki cümle bunu söyler.' },
    { topic: 'Ne gidecek, sayısıyla', text: 'Kart haritada ne olduğunu sayar. Silme penceresi aynı üç satırı yineler, ekran okuyucu da açıklamayla birlikte okur.' },
    { topic: 'Suçlamaz, sormaz', text: 'Pencere “emin misin” demez. Ne silineceğini sorar, geri gelmeyeceğini tek cümleyle söyler.' },
    { topic: 'Boş haritada silme yok', text: 'Sayısı sıfır olan satır yazılmaz. Haritada hiçbir şey yoksa silme butonu da çizilmez.' },
    { topic: 'Kırmızı tek yerde', text: 'Ekrandaki silme butonu sakindir. Dolu kırmızı yalnızca onay penceresindedir ve ne sileceğini söyler.' },
  ],
} satisfies ScreenDoc;
