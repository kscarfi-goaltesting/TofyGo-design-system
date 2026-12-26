# Belge kusurlarını düzeltme (jüri gezisinin bulguları)

Önce `/tmp/claude-0/s/845220281294/scratchpad/brief/ortak.md` dosyasını oku. Oradaki yasaklar aynen geçerli: commit, push, stash, checkout, restore, clean yok; kendi listenden başka dosyaya yazma yok; npm'e ve başka dış servise istek yok.

## Kaynak
- Kusurların tam metni: `/tmp/claude-0/s/845220281294/scratchpad/juri/ab313fb9.json` içinde `kusurlar` (1'den sayılır; `yer, adim, beklenen, gorulen, onem, goruntu`). `H4, H5, H8` diye yazılanlar `/tmp/claude-0/s/845220281294/scratchpad/juri/ab5d72cd.json` içindeki `kusurlar`ın 4., 5., 8. satırıdır. Görüntüleri Read ile aç, bak.
- Aynı dosyalardaki `oneriler` UYGULANMAZ. Onları ürünün sahibi seçecek. Sen yalnız kusuru gider: en küçük, en doğru düzeltme.
- Jüri 20.22 derlemesinde gezdi. Kusur bugünkü kodda sürüyor mu, önce kendin yeniden üret. Sürmüyorsa öyle yaz.

## Çalışma yeri
- Geliştirme önizlemesi açık: `http://127.0.0.1:6006` (Storybook kabuğu `/?path=/docs/button--belge`, çıplak sayfa `/iframe.html?id=button--belge&viewMode=docs`, hikâye `&viewMode=story`). Native önizleme `http://127.0.0.1:6007`. Bunları kapatma, yeniden başlatma. Dosya kaydedince sayfa kendini yeniler; başka yardımcılar da kaydediyor, ölçerken sayfa yenilenirse yeniden ölç.
- Bazı kusurlar yalnız Storybook'un KABUĞUNDA çıkar (sayfa çerçevenin içinde): iki hâlde de dene.
- Kitap: `node apps/kitap/src/build.ts --cikis <karalama klasörün>/kitap --taban /TofyGo-design-system`, sonra `node scripts/lib/serve.ts <karalama klasörün>/kitap <kendi portun> /TofyGo-design-system`. İşin bitince yalnız kendi başlattığın sunucuyu durdur.
- Karalama klasörün: `/tmp/claude-0/s/845220281294/scratchpad/bk-<adın>/`.

## Yapış
1. Yeniden üret (betikle ölç ya da görüntüyle gör). 2. Kök nedeni bul; aynı kusur başka sayfalarda da varsa ortak parçada çöz. 3. Tekrarını yakalayan denetim ekle: önce var olan yere (`scripts/audit-docs.ts`, `scripts/acceptance.ts`, `scripts/lib/docs-check.ts`, kitapta `apps/kitap/test/*.test.ts` ve `apps/kitap/src/denetim.ts`); yeni denetim dosyası açma. Tek seferlik yazı ya da ölçü düzeltmesi denetim istemez. 4. 390 ve 1280'de, açık ve koyuda gözle bak (Read ile aç). Yazı 15 px'in altına inmez, yana taşma olmaz, odak halkası kesilmez.
- Belge yazıları Türkçe, kısa, düz; cümle en çok 22 kelime; uzun çizgi yok; emoji yok; ölçüsüz övgü yok.
- Ham renk ve ölçü yazma: `--ds-…` token'ları. Gölge, gradyan, ince çizgi süs yok. Tofy ve logo yeniden çizilmez.
- `packages/**` içine yazma. Orada değişiklik gerekiyorsa raporundaki `istekler`e dosya, satır ve nedenle yaz.
- Üretilen dosyaları (`kitap/**` içindeki üretilenler, `llms*.txt`, `packages/*/generated`) elle düzeltme; kaynağını düzelt, `node scripts/kitap.ts` ile üret. `node scripts/kitap.ts` ve `node scripts/ai.ts`i yalnız kitap yardımcısı koşar.
- İş bitince: `npx tsc -p apps/docs --noEmit` (kitapta `npx tsc -p apps/kitap --noEmit`), dokunduğun dosyalara `npx eslint` ve `npx stylelint`, dokunduğun denetimin kendisi. Tam site derlemesi yapma; onu ben yapacağım.
- Zamanı uzatma: bir kusurda iki deneme sonuç vermediyse nedenini yaz, sonrakine geç.

## Rapor
Şemadaki alanları doldur: her kusur için ne yaptın, hangi dosya, kanıtı (ölçü ya da görüntü yolu). Denemediğini "geçti" diye yazma.
