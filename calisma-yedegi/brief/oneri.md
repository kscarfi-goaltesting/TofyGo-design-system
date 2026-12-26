# İş: görsel önerilerin çalışan önce ve sonra hâli

TofyGo tasarım sistemi bitti ve yayında. Kullanıcı son olarak bir öneriler sayfası istiyor. Dört kişilik bir jüri sistemi gezdi, puanladı ve öneriler yazdı. Sen sana verilen önerileri **çalışan ekran** olarak kuruyorsun. Kullanıcı sayfada bir tutamağı kaydırıp bugün ile öneriyi karşılaştıracak, beğendiklerinin numarasını yazacak. Önerilerin kodu ana sisteme girmez.

Ana ağaç: `/home/user/tofygo-design-system` (yalnızca OKU, hiçbir dosyasını değiştirme). Başkaları orada çalışıyor.
Senin yerin: `/tmp/claude-0/s/845220281294/scratchpad/oneriler/uygulama` (kısaca `U`). Yalnızca kendi önerilerinin dosyalarına yaz: `U/src/oneri/<id>.tsx`, gerekirse `U/src/oneri/<id>.css`, `U/src/oneri/<id>/…` ve `U/public/goruntu/<id>-*.webp`. Karalama klasörün: `/tmp/claude-0/s/845220281294/scratchpad/on-<grup>/`.

## Önce oku
1. Grubunun dosyası: `/tmp/claude-0/s/845220281294/scratchpad/oneriler/gruplar/<grup>.md`. Her önerinin sorunu, ölçüleri, denenmiş kareleri ve varsa betiği orada. Karelere bak: neyin beğenildiğini gösterirler.
2. `U/src/ekran.tsx`, `U/src/sayfa/Cerceve.tsx`, `U/src/sayfa/veri.ts`, `U/src/ortak/oyna.ts`. Örnek olarak `U/src/damga/Damga.tsx`.
3. `/home/user/tofygo-design-system/CLAUDE.md` (marka kuralları ve dil) ve `AGENTS.md` (bileşenlerin prop'ları). Bileşenin kendi belgesi `apps/docs/src/components/<Ad>/<Ad>.doc.ts`, prop'ları `packages/core/src/components/<ad>.ts`.

Bugünkü sitenin derlenmiş kopyası (kitap, iki Storybook, marka önizlemeleri): `/tmp/claude-0/s/845220281294/scratchpad/site-oneri`. Sunmak için: `cd /home/user/tofygo-design-system && node scripts/lib/serve.ts /tmp/claude-0/s/845220281294/scratchpad/site-oneri <kapın + 100> /TofyGo-design-system` (iş bitince PID ile kapat). Ana ağaçta üç yeni ekran daha var: `@ekranlar/ClassPage` ve `@ekranlar/Games`; aile hesabı ekranı yolda.
Önceki yarının sekiz önerisi `U/src/oneri/` içinde hazır; aynı düzeni ve aynı özeni sürdür.

## Dosyanın biçimi
`<id>.tsx` iki bileşen dışa verir: `Once` (bugünkü hâl) ve `Sonra` (öneri). İkisi de tam ekrandır, prop almaz.
- `Once` bugünkü GERÇEK ekrandır: `@ekranlar/<Ad>/<Ad>.tsx` dosyasından alınır (`import { Question } from '@ekranlar/Question/Question.tsx'`), örnek verisi ekranın `.stories.tsx` dosyasındaki veridir. Elle benzetme yapma. Belge sitesi önerilerinde bugünkü sayfa aynı sitenin adresidir (`../bilesenler/` gibi; `U`daki sayfa `/oneriler/` altında yayımlanır); yerelde denemek için kitabı ayrı bir kapıda sunup Vite'ın `server.proxy` ayarını komut satırından değil kendi karalama yapılandırmandan ver.
- `Sonra` da olabildiğince gerçek ekrandan ve sistemin bileşenlerinden kurulur. Ekranın kendi dosyası prop ile değişmiyorsa onu `U/src/oneri/<id>/` altına kopyala ve yalnızca önerinin gerektirdiği satırları değiştir. Yeni stil gerekirse `<id>.css`te, token'larla (`var(--ds-…)`), sınıf adları `on-<id>__…` ile başlar.
- Takma adlar: `@ds/ui` ve `@ds/react` aynı pakettir; `@ekranlar`, `@belge`, `@cizim` (marka çizimleri: `scene/`, `neighbour/`, `word/`…).
- Öneri bir **hareketse** iki hâl aynı anda oynar: `useOyna(() => { … })` ile sayfadaki "İkisini oynat" butonunu dinle. Çağrılınca ekran önce ilk hâline döner, yaklaşık 400 ms sonra hareket kendiliğinden oynar. Ekrandaki gerçek buton da aynı işi görür. Web Animations API ya da CSS geçişi kullan; süreler ve eğriler token'dandır (`--ds-motion-…`), token'ı olmayan süreye nedenini yaz.
- Azaltılmış harekette (`?hareket=reduce`) yalnızca önerideki 150 ms'lik belirme kalır.
- Verilen piksel ölçüsü bir taslaktan gelir. Ekranda daha iyi duran komşu token değerini seçebilirsin; neden saptığını raporla.

## Dene ve bak
`cd U && DS_ROOT=/home/user/tofygo-design-system node_modules/.bin/vite --port <kapın> --strictPort` ile aç (arka planda, `setsid` ile; işin sonunda PID ile KAPAT). Adres: `http://127.0.0.1:<kapın>/ekran.html?o=<id>&hal=once|sonra&tema=light|dark` (yetişkin ekranında `&kitle=adult`, hareket için `&hareket=reduce`). Bir dosyayı ilk kez ekleyince Vite'ı yeniden başlatman gerekebilir (`import.meta.glob`).
Çekim: `KOK=http://127.0.0.1:<kapın> node /tmp/claude-0/s/845220281294/scratchpad/oneriler/cek.mjs …` (kullanımı dosyanın başında) ya da kendi kısa Playwright betiğin (`import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs'`, `executablePath: '/opt/pw-browsers/chromium'`, `args: ['--no-sandbox']`).
Her öneride **kendi gözünle bak**: 390×844, 820×1180 ve 1280×800; açık ve koyu; önce ve sonra. Harekette 6-8 kareyi yan yana diz. Şunları ölç: yana taşma yok, kesilen yazı yok, dokunulan öğe en az 48 px, konsolda hata yok, koyu temada yazı okunuyor. %200 yazıda (`document.documentElement.style.fontSize='200%'`) sayfa kullanılabilir kalır.
Makine dört işlemcili ve kalabalık: aynı anda tek tarayıcı aç, beklemeyi kısa tut, 6006 ve 6007'deki ortak önizlemeleri kapatma.
Sonda `cd U && npx tsc -p tsconfig.gecici.json` kendi dosyalarında hatasız olmalı.

## Kurallar
- Çocuk ekranında baskı dili, can, geri sayım, sıralama, kırmızı ve TOEFL yok; ilk yanlışta doğru şık açılmaz. Gradyan, gölge, kontur, cam, ince ikon, siyah ve gri yok. Tofy ve logo yeniden çizilmez, hazır hareket ve pozları kullanılır. Ekranda en çok bir sarı (Street Light) alan ve bir ana buton. Kelime ve ekran metni İngilizce, yazdığın açıklamalar Türkçe.
- Paket kurma, ağdan dosya indirme, ses üretme, başka depoya yazma yok. Commit atma, dal açma. Başkasının sürecini kapatma.
- Kullanıcının adını, e-postasını, şirketini hiçbir yere yazma.

## Taze göz
Bitirince önceki jürinin sözünü unut ve iki hâle yan yana bak: öneri gerçekten daha iyi mi, sorun ekranda gerçekten görünüyor mu, marka kuralını, okunurluğu, erişilebilirliği ya da hızı bozuyor mu? Bugünkü hâl jüriden sonra düzelmiş olabilir: sorun artık yoksa ya da öneri daha iyi değilse `karar: "çıksın"` de ve nedenini tek cümleyle yaz. Zayıf öneriyi listeye sokmak, eksik listeden kötüdür. Ama küçük bir ayarla iyileşiyorsa önce onu yap.

## Yazı
Her öneri için şu alanları doldur (Türkçe, sade; her cümle en çok 22 kelime, her alan en çok üç cümle; uzun çizgi (— ve –) kullanma; ölçüsüz söz ("daha modern") kullanma; ekranda görünen İngilizce söz tırnak içinde):
- `ad` (en çok beş kelime), `ozet` (tek cümle), `sorun` (bugün ekranda görünen, sayısıyla), `oneri` (ne değişir), `neden` (kime ne kazandırır), `bedel` (iş, boyut, hız ve bozabileceği yer; ölçtüysen sayısıyla), `klon` (öbür markalara etkisi: marka paketinden mi gelir, çekirdekte mi yaşar, parçası olmayan markada ne olur), `yer`, `etki`, `kitle`, `boy` (önerinin en iyi göründüğü ekran), `oynar`.
- Sorunun ekran görüntüsü: `U/public/goruntu/<id>-bugun.webp`, en çok 1200 px geniş, sorunu gösteren kesit (`node /home/user/tofygo-design-system/scripts/lib/browser.ts` içindeki `webp` yardımcısı PNG'yi çevirir; örneği `scripts/tanitim.ts`te).
