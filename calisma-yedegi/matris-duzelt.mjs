// Denetim bulgularını matrise uygular. Tek seferlik.
import { readFileSync, writeFileSync } from 'node:fs';
const p = '/home/user/tofygo-design-system/docs/bilesen-matrisi.json';
const ham = readFileSync(p, 'utf8');
const d = JSON.parse(ham);
const by = Object.fromEntries(d.components.map((c) => [c.name, c]));
const set = (name, o) => { if (!by[name]) throw new Error(name); for (const k of Object.keys(o)) if (!(k in by[name])) throw new Error(`${name}.${k}`); Object.assign(by[name], o); };
const basa = (name, ...st) => { const c = by[name]; if (!c) throw new Error(name); c.states = [...st.filter((s) => !c.states.includes(s)), ...c.states]; };
const sonra = (name, st, once) => { const c = by[name]; if (c.states.includes(st)) return; const i = c.states.indexOf(once); if (i < 0) throw new Error(`${name}: ${once}`); c.states.splice(i + 1, 0, st); };

set('Text', { note: 'Atkinson Next. En küçük 15 px. Satır `child` için en fazla 45 karakter, `adult` için 680 px. Öğretilen kelime `word` boyuyla yazılır.' });
set('Heading', { note: 'Baloo 2, yalnızca ekran başlığı ve kart adı. En fazla iki satır, 60 karakter. Boyu kabın genişliği belirler. Görünen boy ile başlık düzeyi ayrı prop.' });
set('Icon', { sizes: ['24', '32', '48'] });
set('Button', { note: 'Ana, ikincil, sessiz; `critical` yalnızca `adult`. Ekranda tek ana buton, en altta.' });
set('PullToRefresh', { native: '`ScrollView` + Gesture Handler + Reanimated, içinde Spinner', note: 'Sistemin dönen halkası gösterilmez. Yenileme butonu da bulunur.' });
set('KeyboardAwareForm', { native: '`react-native-keyboard-controller` + kaydırma' });
set('Calendar', { note: 'Hafta pazartesi başlar. Yedi gün 48 px ile 384 px ister; daha dar kapta gün, ay ve yıl ayrı seçilir. Çocuğun günleri için VisitedDays kullanılır.' });
set('TimePicker', { note: 'Bildirim saati. 24 saat biçimi. Mola süresi dakikadır, NumberInput ile seçilir.' });
set('WordCard', { web: '`article` ya da `button`', native: '`View` ya da `Pressable`', states: ['hover', 'focus', 'pressed', 'selected', 'correct', 'not-yet'] });
set('ChildRow', { web: '`li` içinde `a` ya da `button`' });
set('ActivityRow', { web: '`li` içinde `a` ya da `button`', motion: 'Basış 100 ms' });
set('CityWindow', {
  web: '`button` + SVG maske', native: '`Pressable` + SVG maske', states: ['hover', 'focus', 'pressed'],
  motion: 'Parmağın içine girilir, 3000 ms, dokununca biter',
  note: '480 px altında düz pati kullanılır: dik telefonda şehirler görünmez, yerine `gecis` oynar. Soldan sağa sabah, öğle, öğleden sonra, akşam.',
});
for (const n of ['NavigationBar', 'DropdownMenu', 'ContextMenu', 'VideoPlayer', 'ProcessFrames', 'FlashCard', 'MemoryTile', 'MatchPair', 'LetterTile', 'HiddenObject']) basa(n, 'hover');
for (const n of ['HiddenObject', 'VideoPlayer', 'ProcessFrames', 'NumberInput']) sonra(n, 'pressed', 'focus');
set('LanguageSwitch', { states: ['hover', 'focus', 'pressed', 'disabled', 'selected', 'open'] });
set('ThemeSwitch', { states: ['hover', 'focus', 'pressed', 'disabled', 'selected'] });

set('AudioButton', { web: '`button` + uygulamanın çalıcısı', native: '`Pressable` + uygulamanın çalıcısı', note: 'Kelimeyi çalar. Çalarken bütün efektler susar. Web\'de çalıcı verilmezse `audio` kullanılır.' });
set('AudioPlayer', { web: 'Kendi kontrolleri + uygulamanın çalıcısı', native: 'Kendi kontrolleri + uygulamanın çalıcısı' });
set('VideoPlayer', { web: 'Kendi kontrolleri + `video`', native: 'Kendi kontrolleri + uygulamanın video katmanı' });

set('FeedbackBar', { motion: 'Alttan `flow` 280 ms, ardından Tofy: doğru 900, henüz değil 1500 ms', note: 'Zemin beyaz, renk ikonda. Odak butona geçer, sonuç duyurulur. Buton ilk andan dokunulur.' });
set('HintButton', { motion: 'Basış 100 ms; ipucu açılırken `dusun`', note: 'İkinci yanlıştan sonra görünür. Hak saymaz, bedeli yoktur.' });
set('SpellRow', { motion: 'Harfler sırayla' });
set('PawProgress', { motion: 'Parmak 340 ms: kaldır 120, bas 80, otur 140. Birden çok parmak 110 ms arayla' });
set('Stamp', { note: 'Çizim marka dosyasından gelir. -9° ile 9° arası döner. Boş yer kesik çizgiyle bekler.' });
set('JourneyMap', { motion: 'Adım başına 170 ms; Tofy yürürken `yuru`', note: 'Üç soru: neredeydim, neredeyim, sırada ne var. Tofy çocuğun bulunduğu yerde durur. Ülke adı, sınır ve bayrak yok.' });
set('LearningImage', { note: 'Cümle görselin altında metin olarak durur. Alt metin cevabı söylemez. Görselde Tofy bulunmaz.' });
set('VisitedDays', { note: 'Pazartesiden pazara yedi iz. Toplam gün sayılır, zincir değil. Gelinmeyen gün boş kalır, adlandırılmaz.' });
set('TofyStage', {
  web: 'Lottie; iskelet kodu Faz 2\'de ölçülür',
  note: 'Ekranda tek Tofy, tek hareket; arada en az 400 ms nefes. Tam figür en az 96 px, altında yalnızca baş. Çocuk okurken ve ekran dışında durur. Alt metin duruşu tek cümleyle anlatır.',
});
set('Celebration', { web: 'Lottie + Stamp', native: 'Lottie + Stamp', note: 'Görevde `damga` ile `cak` dönüşümlü, 1-4 yıldızla; boş yıldız açık lila. Şehirde damga, ardından `zipla`. Her doğru cevapta çalışmaz.' });
set('ScreenTransition', { motion: '`flow` 280 ms, pasaport sayfası gibi yana. Dar ekranda yeni şehre geçerken `gecis`, 2,4 sn', note: 'Dokunuş beklemez, hareketi bitirir. Azaltılmış harekette 150 ms `opacity`.' });
set('LoadingPaws', { note: 'Tam ekran bekleme: Spinner\'ın metinli hâli. Önce "Packing…" yazar, 8 saniyeden sonra ne yapılabileceğini söyler. Tofy yok, yalnızca parmaklar.' });
set('DayDone', { note: 'Kapatmak ödüldür. "Bir tane daha" denmez. 20 dakikalık mola önerisi de bu ekranla gelir; süreyi ebeveyn değiştirir.' });
set('OfflineState', { note: '"No internet right now." ve "Try again". Suçlu ve teknik kelime yok. Tofy görünmez.' });
set('ReportCard', { note: 'Yapılacak tek işle biter. Kayıp dili, düşen ok ve Tofy yok.' });
set('ReportBars', { note: 'En uzun çubuk Passport, kalanı koyu kenarlı Dusk. Sayı yanında, eksen ve ızgara yok.' });

const yeni = `{
  "$aciklama": ${JSON.stringify(d.$aciklama)},
  "components": [
${d.components.map((c) => '    ' + JSON.stringify(c)).join(',\n')}
  ]
}
`;
const eskiSatir = ham.split('\n'), yeniSatir = yeni.split('\n');
if (eskiSatir.length !== yeniSatir.length) throw new Error(`satır sayısı ${eskiSatir.length} -> ${yeniSatir.length}`);
writeFileSync(p, yeni);
console.log(`${yeniSatir.filter((l, i) => l !== eskiSatir[i]).length} satır değişti`);
