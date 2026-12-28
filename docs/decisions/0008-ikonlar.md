# 0008. İkonlar

**Durum:** Onaylandı. Kullanıcı kararları bana bıraktı (23 Aralık 2026)

**24 Aralık 2026:** İkon bir veri nesnesidir, onu `Icon` çizer: `<Icon icon={ListenIcon} />`. Böylece aynı ikon web'de ve native'de aynı dosyadan gelir. O gün pakette 225 ikon vardı, 60'ının kendi küçük hareketi vardı. Bugünkü sayılar ve Solar'da olmayan ikon için üretici: [ikonlar](../ikonlar.md).

## Karar

- Genel ikonlar Solar'ın yalnızca **Bold** stilinden gelir. Kaynak `@iconify-json/solar`, lisans CC BY 4.0. 480 Design `LICENSE-THIRD-PARTY.md` içinde anılır.
- TofyGo'nun 19 ikonu kendi işinde her zaman kullanılır. Ev, dinle, yeniden, doğru, kapat ve yıldız da bunların içinde. Solar'daki benzerleri pakete alınmaz.
- Bütün set alınmaz. Yaklaşık 150 ikonla başlanır, yenisi tek komutla eklenir.
- `solar-icon-set` paketi kullanılmaz: lisansı GPL-3.0.
- Her ikon ayrı dışa aktarılır ve kendisi verilir: `icon={ListenIcon}`. `icon="listen"` gibi adla çağırma yoktur.
- En küçük boy 24 px (`tofygo-marka-tr.md:1259`).

## Neden

Marka ince çizgi ikonu yasaklıyor. Linear, Outline ve Broken stilleri bu kurala takılır; Bold dolu leke olduğu için takılmaz.

**Neden adla çağrılmıyor:** Leeward'da ikon adla seçiliyor. Bu yüzden yalnızca `Button` alan uygulamaya bütün ikonlar geliyor: 62,8 KB (gzip). Aynı buton, modüller ayrı derlenip çizimler çıkarılınca 1,3 KB. Her ikon ayrı dışa aktarılınca web paketine yalnızca kullanılan çizim girer.

Native'de de aynı yazılır, ama orada kullanılmayan ikon kendiliğinden atılmaz; Expo'da bu özellik deneysel. İkonlar bu yüzden tek tek yoldan alınır.

## Dikkat

- TofyGo ikonları rengi sabit taşıyor: 18'i `#3A2462`, XP mürekkebi `#8350DA`. 18'i pakete girerken `currentColor` olur, mürekkep rengini korur. Çizim değişmez.
- Marka ızgarası 96 birim, Solar'ınki 24. Marka kuralı (kenar payı 8, iç boşluk en az 6) 24'lük ızgarada 2 ve 1,5 birime denk gelir. İki kural çelişmiyor.
- **19 ikonun birkaçı bu kurala uymuyor.** Denetleyici yeni ikonda hata, bu 19'da uyarı verir. Çizimleri değiştirmek markanın işi.
- Yoğunluğu 1 olan ekranda 24 px'te `passport` içindeki pati seçilmiyor; telefon ve tablette (yoğunluk 2 ve üstü) seçiliyor. Baktım.
- İki setin ağırlığı `pnpm icons:sheet` ile yan yana basılır, `pnpm icons:check` ölçer.
- Çocuk ekranında kilit simgesi kullanılmaz. Yazısız ikon orada yalnızca kapat, geri ve dinle içindir.
- "Tek ikon 1 KB altı" sınırı sıkıştırılmış boyutla ölçülür; Solar çizimlerinin çoğu ham hâlde 1 KB'ı geçiyor.
