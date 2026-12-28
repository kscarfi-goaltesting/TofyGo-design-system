/**
 * İki dokunma alanının arasında en az 8 px kalır (kitap: Temeller, Boşluk). Bu listedekiler bilerek bitişiktir: her biri tek parça bir nesnedir
 * ve komşuya kayan parmak hiçbir şeyi bozmaz. "Yer yoktu" bir neden değildir. Hangi aralığın ölçüldüğü `scripts/audit.ts` içindedir.
 *
 * - `inside`: iki hedef de bu kabın içindeyse. `each` yazılıysa ikisi de ona uymalı, `painted` yazılıysa kabın boyalı ya da çerçeveli tek bir şeridi de olmalı.
 * - `pair: 'field'`: yazı alanı ile aynı kutunun içindeki düğme.
 * - `pair: 'companion'`: aynı nesnenin iki işi. Düğmenin adı komşusunun adını taşır: "Class 4B" ve "Remove Class 4B".
 */
export interface Joined { what: string; why: string; inside?: string; each?: string; painted?: true; pair?: 'field' | 'companion' }

export const joined: Joined[] = [
  { what: 'SegmentedControl, LanguageSwitch, ThemeSwitch', inside: '.ds-segmented-control, [role=radiogroup]', painted: true, why: 'Tek şerit, içinde kayan tek seçim. Araya boşluk girince ayrı düğmeler gibi görünür; yanlış parça bir dokunuşla düzelir' },
  { what: 'ButtonGroup bitişik hâli', inside: '.ds-button-group[data-layout=joined]', painted: true, why: 'Tek işin parçalarıdır, aynı şeridi paylaşırlar. Yanlış parça bir dokunuşla düzelir' },
  { what: 'Tabs', inside: '[role=tablist]', why: 'Sekmeler tek satırdır, seçim çizgisi birinden öbürüne kayar. Yanlış sekme bir dokunuşla düzelir' },
  { what: 'Açılan listeler: Select, Combobox, TimePicker, DropdownMenu, ContextMenu', inside: '[role=listbox], [role=menu]', why: 'Liste tek kontroldür, satırları en az 48 px yüksektir. Boşluk, listenin ortasında basılmayan şeritler bırakır' },
  { what: 'Table başlığı', inside: 'thead, [role=row]:has(> [role=columnheader])', why: 'Sütun başlığı hücresinin tamamından basılır, hücreler bitişiktir. Yanlış sıralama bir dokunuşla geri döner' },
  { what: 'Table sıkı satırları', inside: '.ds-table__lines-list, [role=list]', each: '.ds-table__line-input, .ds-table__line-box, [role=listitem] > [role=checkbox]', why: 'Tek kartın içinde 72 px yüksek satırlardır, satırın her yeri seçer. Boşluk, listenin ortasında basılmayan şeritler bırakır. Yanlış satır bir dokunuşla geri döner' },
  { what: 'Calendar günleri', inside: '[role=group]', each: '[aria-label*=", 20"]', why: 'Haftanın yedi günü 390 px ekrana 48 pikselle ancak bitişik sığar; araya boşluk koymak günü 48 pikselin altına indirir. 304 pikselden dar kapta takvim Gün, Ay ve Yıl alanlarına döner' },
  { what: 'Yazı alanı ve içindeki düğme: temizle, göster, takvimi aç, azalt', pair: 'field', why: 'Kutu tek kontroldür. Düğmenin 48 px alanı tamdır, dışına basmak yalnızca yazmaya başlatır' },
  { what: 'Silinebilir Chip, FlashCard, WordCard, ListItem satırının ikinci işi', pair: 'companion', why: 'İkisi aynı nesnenin işidir. Küçük olanın 48 px alanı tamdır, çevresi kartın ya da satırın kendisidir' },
];
