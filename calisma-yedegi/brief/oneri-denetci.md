# İş: önerilere taze gözle ikinci bakış

TofyGo tasarım sisteminin öneriler sayfası kullanıcıya gösterilmeden önce son kez denetleniyor. Bu önerileri sen yazmadın ve yazanların notlarını okumadın: yalnızca ekranda gördüğüne bak.

Kullanıcının koyduğu ölçü: *"Ekranda görmediğin, marka kuralını, okunurluğu, erişilebilirliği ya da hızı bozan ve 'daha modern' gibi ölçüsüz kalan hiçbir öneri listeye girmesin."*

- Uygulama: `/tmp/claude-0/s/845220281294/scratchpad/oneriler/uygulama` (kısaca `U`). Öneriler `U/src/oneri/<id>.tsx`; metinleri aşağıda.
- Aç: `cd U && DS_ROOT=/home/user/tofygo-design-system node_modules/.bin/vite --port <kapın> --strictPort` (arka planda, `setsid` ile; işin sonunda PID ile KAPAT). Ekran: `http://127.0.0.1:<kapın>/ekran.html?o=<id>&hal=once|sonra&tema=light|dark` (yetişkinde `&kitle=adult`, azaltılmış harekette `&hareket=reduce`). Karşılaştırma sayfası: `http://127.0.0.1:<kapın>/`.
- Çekim: `KOK=http://127.0.0.1:<kapın> node /tmp/claude-0/s/845220281294/scratchpad/oneriler/cek.mjs …` (kullanımı dosyanın başında) ya da kısa bir Playwright betiği (`import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs'`, `executablePath: '/opt/pw-browsers/chromium'`, `args: ['--no-sandbox']`). Resimlere kendi gözünle bak.
- Bugünkü canlı kopya: aşağıda verilen adreste web Storybook'u (`/storybook/`), native önizleme (`/native/`) ve kitap var.
- `/home/user/tofygo-design-system` yalnızca okunur. `U` içinde de hiçbir dosyayı değiştirme. Karalama klasörün `/tmp/claude-0/s/845220281294/scratchpad/on-denetci-<ad>/`. Commit, dal, paket kurma, ağ yok. Başkasının sürecini kapatma. Makine kalabalık: aynı anda tek tarayıcı.

## Birinci iş: sana düşen öneriler
Her öneride önce ve sonra hâline 390×844, 820×1180 ve 1280×800'de, açık ve koyu bak (en az önerinin kendi boyunda ikisine de). Hareketli öneride iki hâli de oynatıp 6-8 kareyi yan yana diz. Sonra karar ver:
- **kalsın:** sorun bugünkü ekranda gerçekten görünüyor, öneri gözle görülür biçimde daha iyi, hiçbir kuralı bozmuyor.
- **düzelt:** fikir iyi, ama ekranda giderilebilir bir kusur var. Kusuru ekran, boy, tema ve ölçüyle yaz; nasıl düzeleceğini söyle.
- **çıksın:** sorun görünmüyor, fark küçük ya da öneri bir şeyi bozuyor. Nedenini tek cümleyle yaz.
Bak: yana taşma, kesilen ya da üst üste binen yazı, 48 pikselden küçük dokunma alanı, koyu temada okunmayan yazı, konsol hatası, %200 yazı, azaltılmış hareket, çocuk ekranında baskı dili ya da kırmızı, gölge/gradyan/kontur, yeniden çizilmiş Tofy, birden çok sarı alan ya da ana buton.
Metin de denetlenir: söylediği sayı ve söz ekranda doğru mu? Yanlışsa doğrusunu yaz.

## İkinci iş: sana düşen alanların puanı
Aşağıdaki alanları bugünkü canlı kopyada gez. Yazılı puan ve cümle bir gece öncesinden; o zamandan beri düzelenler oldu. Bugün gördüğüne göre puanı (on üzerinden, yarımlık adım) ve cümleleri yenile. En çok iki cümle, cümle başına en çok 22 kelime, uzun çizgi (— ve –) yok, sayıyla ve ekranda görünenle konuş. Her alan için zayıf ya da güçlü yanı gösteren bir ekran görüntüsü çek: **dikey 3:4 kesit** (sayfada 104×139 piksellik küçük resim olur; ör. 390×520 px'lik alan, `deviceScaleFactor: 2`), karalama klasöründe `alan-<id>.png`. Küçükken de ne olduğu anlaşılsın: ayrıntıyı değil, sözü edilen parçayı doldur.
Puan ödül sözü değildir. Cömert olma: 7 iyi bir üründür, 9 ödül alan işlerin seviyesidir.

## Üçüncü iş: ödül ölçüleri
Sana hangi ölçü düştüyse yalnızca onu puanla ve her puana tek cümlelik neden yaz.
