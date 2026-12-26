# Aile B2: MultiSelect, DateRangePicker, FilterBar

Örnek bileşenler: `Select`, `Combobox` (alan + liste), `CheckboxGroup` (işaret), `DatePicker`, `Calendar` (gün ızgarası), `TagInput`, `Tag`/çip, `Sheet` (dar kap), `DropdownMenu`.
Sözleşmeler ve mantık hazır: `packages/core/src/components/{MultiSelect,DateRangePicker,FilterBar}.ts`; `logic/day-range.ts` (`dayRange`, `rangeLength`, `pickDay`, `placeInRange`, `rangeWords`), `logic/filters.ts` (`withFilter`, `activeFilters`, `filterWords`). Metinler `messages/{en,tr}.ts` içinde.

**Bu ailede `internal/` izni:** `packages/{react,react-native}/src/internal/` içinde yeni dosya açabilirsin; var olan `day-*`, `calendar-*`, `typed-*`, `option*` dosyalarına aralık ya da çoklu seçim için geriye uyumlu parametre ekleyebilirsin (Calendar ve DatePicker'ın davranışı ve testleri değişmez). `field.*` senin değil.

## MultiSelect (çocuk ve yetişkin)
- Kapalı alan: ilk seçimin adı ve kalanın sayısı ("Reading +2"). Sayı bir çiptir, ad taşarsa kısalır (`…`), sayı hep görünür. Seçim yoksa `placeholder`. Alanın yüksekliği seçimle büyümez.
- Liste: her satır işaret kutusu + ad (`OptionField`/Checkbox'ın görünüşü), 48 px. Seçmek listeyi KAPATMAZ. Üstte arama (`searchable`; 12'den çok seçenekte kendiliğinden), altta "N selected" ve seçim varsa "Clear". Dar kapta (600 px altı) `Sheet` gibi alttan açılır, altta tek "Done" butonu.
- `max`: dolunca öbürleri kapanır, nedeni listenin altında yazar ("Pick up to 3") ve duyurulur; seçili olan çıkarılabilir.
- Web: `role="listbox" aria-multiselectable` + arama varsa `combobox` düzeni; ok, Home/End, Boşluk seçer, Esc kapatır ve odak alana döner, harfle atlama (arama yoksa). RAC'ın `ListBox selectionMode="multiple"`'ı ve var olan Select altyapısı. Gizli `<select multiple>`/girişlerle form gönderimi (`name`).
- Native: `Sheet` içinde liste, `role="checkbox"`, `pressedState`. 
- Klavyesiz çocuk: çip, silme çarpısı küçük hedef olmasın; silme listeden yapılır.
- Listede olmayan seçim silinmez, başta gelir (sözleşme).

## DateRangePicker (yalnız yetişkin)
- Alan: tek kutuda iki uç, arada kısa çizgi yerine "to" değil → `messages`'taki `value` biçimi; web'de RAC `DateRangePicker` (iki `DateInput`), native'de alan butonu + `Sheet`.
- Panel: geniş kapta iki ay yan yana, dar kapta tek ay. `presets` geniş kapta solda dikey, dar kapta üstte kayan çip sırası (`FilterBar` gibi değil: basınca aralık seçilir ve panel kapanır).
- Aralığın görünüşü pati izinden gelsin ama okunaklı kalsın: iki uç dolu ana renk ve günün biçimi; aradaki günler aynı satırda kesintisiz açık bant (`surface.selected`), haftanın başı ve sonu yuvarlanır; bandın iki ucu uç günün altına girer. Bugün kendi işaretini korur. Seçilemeyen gün aralığın içindeyse üstü çizili değil soluk + "not available" okunur.
- Akış: ilk basış başlangıç (altta "Pick the last day."), üstünde gezinirken ön izleme bandı (web hover/ok tuşları), ikinci basış bitiş ve seçim biter. İkinci gün öncekinden erkense yer değişir. Yarım seçim `onChange` çalıştırmaz, panel kapanınca eskisine döner.
- Seçilen gün sayısı altta yazar ("23 days") ve duyurulur. "Clear" siler.
- Elle yazma web'de çalışır; ters aralık danger satırıyla ve ne yapılacağıyla söylenir.
- `min`, `max`, `isUnavailable`; %200 yazıda tek ay ve kaydırma yok.

## FilterBar (yalnız yetişkin)
- Geniş kap: süzgeçler yan yana birer açılır buton (`Select` biçimli, `sm`/`md`): seçim yoksa adı ("Skill"), seçim varsa adı + seçilen ("Skill: Reading"), birden çoksa "+2". Yanında `result` ve seçim varsa "Clear all" (metin butonu). Sığmayan süzgeç alt satıra iner; iki satırı geçecekse dar düzene döner.
- Dar kap (600 px altı): tek "Filter" butonu + seçili sayısı; basınca panel (`Sheet`), içinde süzgeçler başlıklı öbekler (tekli: radyo görünüşü, çoklu: işaret). Seçilen HEMEN uygulanır; paneldeki alt buton "Show 12 reports" gibi değil, sonucu yazan `result` + "Done". 
- Seçilenler altta silinebilir çipler olarak yazmaz: aynı bilgi iki kez durur. Butonun kendisi söyler.
- `result` değişince duyurulur (yazarken değil, seçimden sonra bir kez). `role="group"` (web `search` değil) + `aria-label`.
- `value`'da boş süzgeç yazılmaz (`withFilter` hazır).
- `useAdultOnly('FilterBar', true)`.

## Test (en az)
MultiSelect: seçim listeyi kapatmaz; Esc odağı alana döndürür; max dolunca kapanır ve söylenir; arama süzer, sonuç yoksa cümle; form değeri; axe; dar kapta panel. DateRangePicker: iki basış aralık; ters sıra düzelir; yarım seçim geri döner; klavyeyle seçim; hazır aralık; `min/max`; elle yazma; tr'de hafta pazartesi başlar. FilterBar: seçim hemen uygulanır; temizle; dar kapta sayı; sonuç bir kez duyurulur.
