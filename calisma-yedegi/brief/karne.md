# Bileşen karnesi: bir öbek bileşeni baştan sona gözden geçir, kusuru düzelt, satırını yaz

Önce `ortak.md` ve `bilesen.md` oku. Dayanak: `docs/SON-TUR.md` 4. bölüm (113-140. satırlar) ve `CLAUDE.md`. Hedef cümle: "arayüz ve deneyim ödül jürisinin önüne çıkacak kalitede". Yani "hata yok" yetmez; bak, düşün, daha iyisi mümkünse yap. Ama çalışan bir şeyi keyfine göre değiştirme: her değişikliğin tek cümlelik bir nedeni olsun.

## Nasıl çalışırsın

1. **Gör.** Her bileşenin föyü hazır: `/tmp/claude-0/s/845220281294/scratchpad/foy/<kimlik>.png` (390 px: web açık, native açık, web koyu, native koyu) ve `/tmp/claude-0/s/845220281294/scratchpad/foy/<kimlik>-genis.png` (1280 px açık, koyu). Hepsini Read ile aç. Eksik ya da eski ise `node /tmp/claude-0/s/845220281294/scratchpad/foy.mjs /tmp/claude-0/s/845220281294/scratchpad/foy-<adın> --web <taban> --native <taban> <kimlik>` ile çek. Overview yetmezse öbür hikâyeleri de aç (`--suffix`).
2. **Oku.** Kod iki platformda, stil, token dosyası, hikâyeler, `.doc.ts`, `.rules.tsx`, `.example.tsx`.
3. **Oyna.** En az bir hikâyeyi tarayıcıda gerçekten kullan: dokun, bas ve bırak, klavyeyle gez, aç, kapat, yanlış yap, geri dön. Ara kareleri çek.
4. **Düzelt.** Kendi bileşen klasörlerin (web, native, belge) ve `tokens/component/<ad>.json` senin. Ortak dosya (`internal/`, `core/`, `semantic/`, `scripts/`) değişecekse yapma, rapora yaz. Aynı hata iki bileşendeyse nedeni ortaktır: rapora yaz.
5. **Kanıtla.** Değişen her bileşende: `node scripts/check.ts <Ad>` , `node scripts/every.ts <kimlik>` ve `--native`, testler üç markada (`BRAND=tofygo|kerte|pirpir`). Düzelttiğin her kusuru yakalayan bir test ekle; test eklenemiyorsa nedenini yaz.
6. **Yaz.** Her bileşen için `/tmp/claude-0/s/845220281294/scratchpad/karne/<adın>.json` içine bir satır (biçim aşağıda).

## Sorular

- **UI:** Hizalama (metnin görsel ortası, ikonla yazı aynı çizgide), boşluk ritmi (yakın olan ilişkili), köşe (iç köşe = dış köşe − pay), ikon ağırlığı, aynı boydaki kontroller aynı yükseklikte, uzun metin (Türkçe, Almanca uzunluğunda), tek harf, boş içerik, 320 px ve 1280 px, hap biçimi. Koyu temada zemin basamakları ayrılıyor mu? Kart içinde kart, gereksiz çerçeve, fazla başlık var mı?
- **UX:** İşi ilk bakışta belli mi? En önemli şey en belirgin mi? Her dokunuşun görünen bir cevabı var mı (seçiliyken, pasifken, beklerken de)? Hatadan dönüş var mı? Dokunma 48 px, aralık 8 px. Tek elle ulaşılıyor mu? Metin ne olacağını söylüyor mu?
- **Durum:** varsayılan, hover, basılı, odak, seçili, pasif, salt okunur, yükleniyor, boş, doğru, henüz değil, danger ve birleşimleri (seçili + pasif, hata + odak, seçili + basılı). Hikâyesi olmayan durum var mı?
- **Mod:** açık, koyu, iki kontrast; iç içe tema; açılan katmanda tema; tema değişirken parlama yok.
- **Kod:** iki platformda aynı prop, varsayılan, ad; `ref`; kontrollü ve kontrolsüz; sunucuda çizim; gereksiz yeniden çizim yok; ölü kod, tekrar, gereksiz sarmalayıcı yok.
- **Erişim:** klavye, ekran okuyucunun okuyacağı söz, kapanınca odağın dönüşü, %200 yazı, azaltılmış hareket.
- **Platform:** web ile native yan yana: boy, boşluk, renk, satır kırılımı aynı mı? Farkın nedeni yazılı mı?

## Satırın biçimi

```json
{ "Button": { "ui": "…", "ux": "…", "durum": "…", "mod": "…", "kod": "…", "erisim": "…", "platform": "…" } }
```

Her hücre üç sözden biriyle başlar: `geçti`, `düzeltildi: <ne>`, `uygulanmaz, çünkü <neden>`. `geçti` yazmak için bakmış olman gerekir: yanında en çok 8 kelimeyle neye baktığını yaz (`geçti: 320 px, uzun metin, koyu`). Bakmadığını `geçti` yazma; `denenmedi: <neden>` yaz, ben tamamlarım.

## Raporun

En çok 400 kelime: düzelttiklerin (önce → sonra, dosya), ortak dosya isteklerin, beğenmeyip dokunmadıkların (nedeniyle), koştuğun komutlar ve sonuçları, denemediklerin.
