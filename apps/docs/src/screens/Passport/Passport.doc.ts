import type { ScreenDoc } from '../../doc.ts';

export default {
  summary: 'Çocuğun üç sayfası: bugünkü şehir, pasaport ve yolculuk.',
  tone: 'record',
  device: 'phone',
  views: [
    { story: 'Default', label: 'Yeni damga' },
    { story: 'Stamped', label: 'Basılmış damgalar' },
    { story: 'NotLoaded', label: 'Açılmayan sayfa' },
  ],
  tryIt: [
    'Damgayı istediğiniz yere sürükleyin, basılı tutun ve bırakın. Kısa basış dokulu, uzun basış dolu bir iz bırakır.',
    'Baştan başlatın ve “Stamp it” butonuna basın. Damga yerini ve süresini kendisi seçer.',
    '“Go to Tokyo” butonuna basın. Telefonda Tofy ekranı baştan başa yürür, şehir ardından açılır.',
    'Pasaporta dönün ve damgalı bir şehre basın. Yoldaki yeri gösterilir. Bastığınız iz yerindedir.',
    '“Today” sayfasında “Open Tokyo” butonuna basın ve şehre girin.',
    '“Açılmayan sayfa” hâlinde “Try again” butonuna basın. Menü yerinde kalır, sonra pasaport açılır.',
    'Cihazı masaüstüne alın. Alt çubuk yan menüye dönüşür.',
  ],
  why: [
    { topic: 'Damgayı çocuk basar', text: 'Yeri, açısı ve mürekkebi onundur. Her basış güzel bir iz verir, geri sayım yoktur. Basmadan çıkarsa damga onu bekler.' },
    { topic: 'İz her ekranda aynı yerde', text: 'Sayfa telefonda da masaüstünde de iki sütundur. Telefonda basılan damga tablette aynı köşede durur.' },
    { topic: 'Damgalar önce gelir', text: 'Telefonda dört damga ve “Go to Tokyo” butonu ilk ekrana sığar. Gelinen günler altta durur, çocuk ne yapacağını aramaz.' },
    { topic: 'Kazanılan silinmez', text: 'Damga, gün ve yol geri alınmaz. Boş yer “eksik” diye adlandırılmaz, sıradaki şehirdir. Sayfadaki tek pati oradadır.' },
    { topic: 'Tofy işin yanında', text: 'Butonun yanında bekler, damga basılınca sevinir. Sıçrayınca hiçbir yazıya değmez, butonu ekranın dışına itmez. Telefonda “Today” sayfasında kalan yeri doldurur ve butonun kenarına basar.' },
    { topic: 'Sayfa açılmazsa', text: 'İnternet varken pasaport gelmezse yerinde boş bir bank durur. Çocuk damgalarının durduğunu okur, menüden öbür sayfalara gider.' },
    { topic: 'Günler seri değildir', text: '“23 days on the road” yalnızca artar. Gelinmeyen gün bir şey kaybettirmez ve söylenmez.' },
    { topic: 'Dört parmak, dört beceri', text: 'Sıra değişmez: reading, listening, speaking, writing. Sıradaki parmak kesik kenarla bekler, çocuk ne yapacağını oradan bulur. Şehrin penceresi zaten patidir: onun yanında becerinin ikonu durur.' },
    { topic: 'Yer yoksa şehrin sahnesi', text: 'Pati penceresi 480 px altında şehir gösteremez. Telefonda ve yatay tablette yerine şehrin sahnesi, geniş ekranda pencerenin kendisi durur.' },
    { topic: 'Şehre yol gidilir', text: 'Menüde sayfa yerinde değişir. Şehre gidiş ise bir yolculuktur: telefonda Tofy yürür, dokununca beklemeden biter.' },
    { topic: 'Tek içerik, iki düzen', text: 'Gezinme aynı veriyi kullanır. Pencere 840 px’ten darsa altta, genişse yanda durur.' },
  ],
} satisfies ScreenDoc;
