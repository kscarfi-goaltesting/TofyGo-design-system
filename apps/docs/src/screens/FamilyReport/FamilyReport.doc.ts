import type { ScreenDoc } from '../../doc.ts';

export default {
  summary: 'Ebeveynin haftalık raporu: çocuk ne yaptı, evde ne yapılabilir.',
  tone: 'notice',
  device: 'phone',
  tryIt: ['Geçen haftayı seçin. Kartlar yerinde kalır, içleri değişir.', 'Aşağıdaki bir göreve basın. Ayrıntısı alttan açılır.', 'Paneli Escape ile, dışına basarak ya da aşağı çekerek kapatın.'],
  why: [
    { topic: 'Kıyas yok', text: 'Yüzde, sıralama ve düşen ok bulunmaz. Pati izleri yalnızca biten görevleri sayar.' },
    { topic: 'Kısa sonuç', text: 'Satırın sonunda bir iki kelime yazar. Ayrıntısı satıra basınca açılır.' },
    { topic: 'Tek işle biter', text: 'Raporun sonunda yapılacak tek iş vardır. Ebeveyn uzun bir listeyle baş başa kalmaz.' },
    { topic: 'Sessiz hafta', text: 'Görev yapılmayan haftada sıfır yazılmaz, boş kart çizilmez. Tek cümle ve evde yapılacak iş kalır.' },
    { topic: 'Evde, ekransız', text: 'Sarı kart uygulama istemeyen küçük bir iş önerir. Ekrandaki tek vurgu odur.' },
    { topic: 'Raporda Tofy yok', text: 'Rapor yetişkinle yetişkin gibi konuşur. Ev kartını kelimelerin kendi çizimleri anlatır.' },
  ],
} satisfies ScreenDoc;
