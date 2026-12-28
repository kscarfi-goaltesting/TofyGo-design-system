import type { ScreenDoc } from '../../doc.ts';

export default {
  summary: 'Ebeveynin haftalık raporu: çocuk ne yapabiliyor, evde ne yapılabilir.',
  tone: 'notice',
  device: 'phone',
  views: [
    { story: 'Default', label: 'Bu hafta' },
    { story: 'QuietWeek', label: 'Görevsiz hafta' },
    { story: 'LongSentence', label: 'Uzun cümle' },
  ],
  tryIt: ['Geçen haftayı seçin. Cümle ve kartların içi değişir, kartlar yerinde kalır.', 'Aşağıdaki bir göreve basın. Ayrıntısı alttan açılır.', 'Paneli Escape ile, dışına basarak ya da aşağı çekerek kapatın.'],
  why: [
    { topic: 'Önce tek cümle', text: 'Hafta, çocuğun ne yapabildiğini söyleyen tek cümleyle başlar. Kartı yoktur, telefonda 28, tablette 36 px yazılır. Acelesi olan onu okuyup çıkar.' },
    { topic: 'Cümlenin sınırı', text: 'En çok 60 karakter: telefonda iki üç, tablette bir iki satır. Uzunu kesilmez, küçülmez: alt satıra iner, kartlar aşağı kayar.' },
    { topic: 'Kıyas yok', text: 'Yüzde, sıralama ve düşen ok bulunmaz. İşaretler yalnızca biten görevleri sayar, toplamı kartın başlığındadır.' },
    { topic: 'Kısa sonuç', text: 'Satırın sonunda bir iki kelime yazar. Ayrıntısı satıra basınca açılır.' },
    { topic: 'Tek işle biter', text: 'Raporun sonunda yapılacak tek iş vardır. Ebeveyn uzun bir listeyle baş başa kalmaz.' },
    { topic: 'Sessiz hafta', text: 'Görev yapılmayan haftada sıfır yazılmaz, boş kart çizilmez. Haftanın cümlesi ve evde yapılacak iş kalır.' },
    { topic: 'Evde, ekransız', text: 'Sarı şerit uygulama istemeyen küçük bir iş önerir. Ekrandaki tek renkli zemin odur, tablette iki kartın altında boydan boya uzanır.' },
    { topic: 'Raporda Tofy yok', text: 'Rapor yetişkinle yetişkin gibi konuşur. Evdeki işi kelimelerin kendi çizimleri anlatır.' },
  ],
} satisfies ScreenDoc;
