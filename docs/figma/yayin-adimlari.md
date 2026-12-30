# Figma: yayın ve sonrası

Bu adımları siz yaparsınız. Dosya: [TofyGo Design System](https://www.figma.com/design/grURP89Sm9AsoXhiaTFf08).

## 1. Kütüphaneyi yayımlayın

Önce **Kapak** sayfasındaki çerçeveye sağ tıklayıp **Set as thumbnail** seçin. Dosya listesinde kapak görünür.

1. Dosyayı açın, sol panelde **Assets** sekmesine geçin.
2. **Library** simgesine (açık kitap) basın.
3. **Publish** düğmesine basın. Listede bileşenler, yazı stilleri ve `2 …` ile başlayan dört değişken koleksiyonu görünür. `1 Ham`, `3 Bileşen`, `4 Hesap` ve `5 Belge ölçüsü` görünmez, bu doğrudur.
4. Açıklama yazın ve yayımlayın.

## 2. Kullanım kurallarını yükleyin

Figma'nın yapay zekâsı bu dosyaları okur. Yedi dosya `docs/figma/guidelines/` klasöründedir, toplamı 107 KB'tır. Figma'nın sınırı 200 KB'tır.

1. **Assets**, **Library**, **Manage guidelines** yolunu izleyin.
2. Yedi `.md` dosyasını birlikte sürükleyin.
3. Kütüphaneyi yeniden yayımlayın. Kurallar yayınla birlikte geçerli olur.

Ayrıntı: [Figma yardım sayfası](https://help.figma.com/hc/en-us/articles/43509372175511-Add-guidelines-files-to-a-design-library). Kural değişince `node scripts/figma/guidelines.ts` dosyaları yeniden yazar.

## 3. Code Connect

30 Aralık 2026'da `Button`'da denendi, Figma reddetti: Code Connect yalnızca Organization ve Enterprise planlarında var. React ve React Native kodu bileşenin Dev Mode notundadır. Plan yükselirse yeniden denenir.
