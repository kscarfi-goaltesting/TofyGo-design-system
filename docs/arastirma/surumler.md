# Paket sürümleri

> Faz 0 okuma notu. Araştırma ajanlarının raporundan üretildi; kararlarda kullanılan satırlara kaynağından bakıldı, kalanına bakılmadı. Bir satırı uygulamadan önce kaynağını aç. Karar kayıtlarıyla çelişirse karar geçerlidir.

23 Aralık 2026'daki durum. Kurmadan önce güncel sürüme yeniden bakılır.

## Çatışmalar

| Ne | Kanıt | Sonuç | Öneri |
|---|---|---|---|
| react ile react-dom farklı sürümde çalışmıyor | react-dom@19.3.1 eş aralığı `react ^19.3.1`. 19.3.0 ile 19.3.1 karıştırılınca çalışma anında hata: `Incompatible React versions: The "react" and "react-dom" packages must have the exact same version.` React Native 0.88.2 ve 0.89.1 içindeki renderer 19.3.0. Expo 58 ve 59 da 19.3.0 sabitliyor. | react-native'in aralığı `^19.3.0` olduğu için en yeniyi kurmak 19.3.1 getirir. Expo uygulaması 19.3.0'da kalır ve depoda iki React sürümü oluşabilir. | react ve react-dom birlikte 19.3.0 sabitlenir, hep birlikte yükseltilir. React Native tarafı React 19.2 ile de denendi ve geçti. |
| TypeScript 7 ile typescript-eslint | typescript-eslint@8.77.0 eş aralığı `typescript >=4.8.4 <6.1.0`. TypeScript 7.1.2 ile ESLint çalıştırıldı: çıkış 2, `typescript-eslint does not support TS 7.0.` | TypeScript 7 sabitlenirse lint kapısı çalışmaz. | typescript 6.0.3 sabitlenir. typescript-eslint 7'yi destekleyince yükseltilir. `tsc` 7.1.2 aynı örnek dosyalarda hatasız ve daha hızlı çalıştı (0,6 sn; 6.0.3 ile 3,4 sn). |
| TypeScript 7 ile Storybook'un prop tablosu üretimi | TypeScript 7.1.2'nin ana girişi yalnızca `./lib/version.cjs`; eski JavaScript API'si yok. `react-docgen-typescript` 2.4.0 bununla `Cannot read properties of undefined (reading 'React')` hatası verdi. Storybook 11.1.0'ın varsayılan üreticisi 6.0.3 ve 7.1.2 ile çalıştı, çıktılar aynıydı. 7.0'ı kabul etmiyor. | Eski `react-docgen-typescript` ayarı seçilirse TypeScript 7'ye geçişte tablo üretimi bozulur. | Varsayılan üretici kullanılır, `react-docgen-typescript` kurulmaz. Ortak bir dosyada yazılan prop tipleri iki platformun tablosunda da göründü. `core` yaklaşımı çalışıyor. |
| TypeScript 7 ile Vite eklentileri: çatışma görülmedi | Storybook'un web ve React Native Web derlemeleri Vite 8.4.5 ve TypeScript 7.1.2 ile çıkış 0 verdi. `tsdown` 0.23.12 eş aralığı `^5 \|\| ^6 \|\| ^7`, `rolldown-plugin-dts` 0.31.3 eş aralığı `^5 \|\| ^6 \|\| ~7.0 \|\| ~7.1`. | Vite tarafı TypeScript sürümünü belirlemiyor. Kütüphanenin `.d.ts` üretimi ayrıca denenmedi. | 6.0.3 ile başlanır. Paketleme aracı seçilirken `.d.ts` çıktısı denenir. |
| react-native-web 0.22 ile Storybook 11.1 | @storybook/react-native-web-vite@11.1.0 eş aralığı `react-native-web ^0.19.12 \|\| ^0.20.0 \|\| ^0.21.0`. En yeni sürümlerle sıkı kurulum `ERR_PNPM_PEER_DEP_ISSUES` ile durdu. React 19.3 ile sorun yok: 0.21.4 `^18 \|\| ^19`, 0.22.0 `^19` kabul ediyor. React Native 0.89.1 ile 0.21.4 derlendi ve çizildi. | 0.22.0 denemede çizildi ama Storybook'un desteklediği aralığın dışında kalıyor. | react-native-web 0.21.4 sabitlenir. Storybook 0.22'yi kabul edince yükseltilir. |
| Reanimated 4.7.1 ile react-native-web 0.22 | Derleme hatası: `react-native-web/dist/cjs/exports/StyleSheet/compiler/createReactDOMStyle.js` bulunamadı. react-native-web 0.22 paketinde `dist/cjs` klasörü yok. Reanimated 4.8.1 ile derlendi. | Expo 58'in Reanimated sürümü react-native-web 0.22 ile kullanılamaz. | 0.21.4'te kalınır. Bu sürümle Reanimated tarayıcıda çalıştı: basışta kart 2 px indi ve geri döndü. |
| Expo 58'in react-native-svg sürümü ile React Native Web Storybook | Expo 58 `react-native-svg` 15.16.0 sabitliyor. Derleme `@react-native/assets-registry/registry` bulunamadığı için durdu. Paket bunu bağımlılıklarına yazmıyor, React Native 0.88 de artık getirmiyor. 15.16.2 ile derlendi. | Expo'nun sabitlediği sürümle React Native Storybook'u açılmaz. | react-native-svg 15.16.2 sabitlenir. Expo'nun sürüm denetimi farkı uyarı olarak gösterebilir. Bu ve native derleme denenmedi. |
| En yeni Expo ile en yeni React Native, Reanimated ve Worklets aynı aileden değil | Expo 58 `latest` React Native 0.88.2 sabitliyor, npm'de `latest` 0.89.1. Reanimated 4.7.1: `react-native 0.86 - 0.88`, Worklets `0.13.x`. 4.8.1: `0.87 - 0.89`, `0.14.x`. 4.9.0: `0.87 - 0.89`, `0.15.x`. | Her paketin en yenisini almak Expo 58'in sabitlediği sürümlerle uyuşmaz. | Varsayılan set Expo 58 ile aynı tutulur. Uygulama çıplak React Native 0.89 ise recommendedSet'teki ikinci sürümler kullanılır. |
| Lottie web'de çizim motorunu dış adresten indiriyor | `lottie-react-native` web'de `@lottiefiles/dotlottie-react ^0.13.5` istiyor. Bu paket WASM dosyasını çalışırken `cdn.jsdelivr.net` ya da `unpkg.com` adresinden alıyor. İndirme engelliyken alan boş kaldı. Dosya `setWasmUrl` ile yerelden verilince Lottie çizildi; ekran görüntüsüne bakıldı. | Çocuk uygulamasında dış adrese istek gider, çevrimdışı çizim olmaz. 0.13.5'in dosyası sıkıştırılmış 715 KB. | `@lottiefiles/dotlottie-react` 0.13.5 açıkça yazılır, yalnızca Storybook'ta kullanılır, WASM yerelden sunulur. Web kütüphanesinde `lottie-web` hafif sürümü kullanılır: sıkıştırılmış 46 KB, WASM yok. Bu, 110 KB bütçenin yaklaşık yüzde 42'si. Tofy gerektiğinde yüklenmeli. |
| Babel 8 ile React Native araçları | @react-native/jest-preset@0.89.1 `@babel/core ^7.25.2` istiyor. npm `latest` 8.1.9. En yeni sürümlerle sıkı kurulum bunu, babel-jest'i ve Worklets'in Babel eklentilerini hata saydı. | En yeni Babel alınırsa kurulum durur. | @babel/core 7.29.21 ve @babel/runtime 7.29.20 sabitlenir. |
| pnpm eksik bağımlılıkları testte gizliyor | Jest doğrudan `node` ile çağrılınca `Cannot find module '@babel/runtime/helpers/interopRequireDefault'` hatası çıktı. Aynı test `npx jest` ile geçti. pnpm'in `.bin/jest` başlatıcısı `NODE_PATH` ayarlıyor. `babel-preset-expo` da aynı şekilde gizlendi. | Eksik paket testte görünmez, uygulamada hata verir. React Native kütüphanesi bu Babel ayarıyla derlenirse `@babel/runtime` onun bağımlılığı olmalı. | `@babel/runtime` açıkça yazılır. `pnpm verify` içinde Jest başlatıcı olmadan çağrılır ya da eksik bağımlılık denetimi eklenir. |
| Jest ile Reanimated | Ayar olmadan: `[Worklets] Native part of Worklets doesn't seem to be initialized.` `resolver: 'react-native-reanimated/jest/resolver.js'` eklenince test iki sette de geçti. `react-native-worklets/jest/resolver.js` tek başına yetmedi: ``[Worklets] `runOnUISync` is not supported on web.`` | Ayarsız kurulumda hareket kullanan hiçbir bileşen test edilemez. | Resolver ayarı ortak Jest dosyasına yazılır. Jest 30.5.2, içinde Jest 29 parçaları olan React Native preset'iyle çalıştı. |
| test-renderer'ın sürümü React'in ara sürümüne bağlı | test-renderer 1.3.x `react-reconciler ~0.34.0` kullanıyor, onun eş aralığı `react ^19.3.0`. 1.2.0 ise 0.33 kullanıyor: `^19.2.0`. Expo 55–57 denemelerinde eş denetimi 1.3.3 ile düştü, 1.2.0 ile temiz geçti. | Uygulama Expo 55–57 kullanıyorsa önerilen 1.3.3 uymaz. | React 19.3 ile 1.3.3, React 19.2 ile 1.2.0 kullanılır. İkisi birlikte yükseltilir. |
| Storybook 11 ile @storybook/react-native: çatışma yok | @storybook/react-native@11.0.1 eş aralığı `storybook ^11.0.0`. storybook 11.1.0 ile sıkı eş denetimi temiz. | İki Storybook aynı depoda yaşayabilir. Cihazda çalıştığı denenmedi. | Bottom-sheet ve safe-area-context yalnızca native Storybook uygulamasına eklenir. |
| Node 22.24 ile araçların `engines` alanı: çatışma yok | Son set `engineStrict: true` ile Node 22.24.0'da kuruldu, çıkış 0. Ters deneme: verdaccio 7.2.0 (`node >=24`) `ERR_PNPM_UNSUPPORTED_ENGINE` verdi. 707 paketin `engines` alanına göre en düşük Node 22 sürümü 22.22.2. Bunu stylelint belirliyor. | Bu kapla başlanabilir. Leeward deposu ise kendisi için Node 24 istiyor. | `engines.node` alanına `^22.22.2 \|\| ^24.15.0` yazılır. Node 24.24.0 `engines` alanlarına göre uyuyor, onunla kurulum yapılmadı. |
| pnpm 12 ile Node 22: çatışma yok, varsayılanlar değişti | pnpm 12.30.1 `node >=18` istiyor. Node 22.24.0'da kurulum, eş denetimi ve paketleme çalıştı. 11.0.0'dan beri `minimumReleaseAge` 1440 dakika, `strictDepBuilds` ve `blockExoticSubdeps` açık. Bugün yayınlanan gesture-handler 3.5.2, reanimated 4.9.0 ve stylelint 18.3.0 sıkı ayarda `ERR_PNPM_NO_MATURE_MATCHING_VERSION` verdi. | Yeni çıkan sürüm hemen kurulamaz; bu tedarik zinciri için iyi bir koruma. pnpm 10.28'de eş hatası ikinci kurulumda sessizce kayboldu. pnpm 12.30.1 iki kurulumda da ve `--frozen-lockfile` ile de hata verdi. | `packageManager: pnpm@12.30.1` yazılır. `strictPeerDependencies`, `engineStrict` ve `minimumReleaseAgeStrict` açılır. |
| React Native'in ESLint paketi ile ESLint 10 | @react-native/eslint-config@0.89.1 eş aralığı `eslint ^8 \|\| ^9`. `eslint-plugin-react-hooks` 7.1.1 Reanimated'da `y.value = ...` yazımını hata sayıyor: `react-hooks/immutability`. `y.set(...)` ve `y.get()` yazımı geçti. | Hazır paket kullanılamaz. Yaygın Reanimated örnekleri lint'ten geçmez. | `typescript-eslint` ve `eslint-plugin-react-hooks` ile kendi ayar dosyamız yazılır. Reanimated kodunda `.set()` ve `.get()` kullanılır. |
| MCP paketinin eski hattı | @modelcontextprotocol/sdk 1.32.3 README'si: `This is v1.x of the MCP TypeScript SDK, the maintenance line.` Düzeltmeler v2'nin çıkışından (2026-07-27) sonra en az altı ay sürecek. | Söz verilen süre 2027-01-27'de dolabilir. | Yeni sunucu `@modelcontextprotocol/server` 2.6.0 ile yazılır. Deneme sunucusu Node 22.24'te çağrıya doğru yanıt verdi. |
| Playwright ile kaptaki tarayıcı | playwright 1.66.1 Chromium 161.0.8219.4 (karar 1260) bekliyor. Kapta `chromium-1243` klasöründe 159.0.8154.112 var. Klasör adı ile dosyanın sürümü birbirini tutmuyor. | Varsayılan ayarla tarayıcı bulunmaz. Referans görseller başka bir Chromium'la üretilirse sahte fark çıkar. | Kapta `executablePath` verilir; denendi, çalıştı. Görsel test referansları tek ve sabit bir ortamda üretilir. |

## Denenen set

| Paket | Sürüm | Neden |
|---|---|---|
| `node` | 22.24.0 | Kapta bu var ve set bununla denendi. `engines.node`: `^22.22.2 \|\| ^24.15.0`. |
| `pnpm` | 12.30.1 | `packageManager` alanına yazılır. Set sıkı eş, sıkı motor ve bir günlük bekleme ayarlarıyla kuruldu. Kurulum betikleri kapalıydı (`--ignore-scripts`). |
| `react` | 19.3.0 | React Native'in içindeki renderer ve Expo 58 ile aynı. |
| `react-dom` | 19.3.0 | react ile birebir aynı olmalı. |
| `react-native` | 0.88.2 | Expo 58'in sürümü. Uygulama çıplak React Native 0.89 ise 0.89.1. İki set de JavaScript tarafında denendi, Android ve iOS derlemesi yapılmadı. |
| `expo` | 58.1.4 | Yalnızca örnek uygulama için. Uygulama çıplak React Native ise çıkarılır. |
| `react-native-web` | 0.21.4 | Storybook 11.1.0'ın kabul ettiği en yeni hat. |
| `react-native-reanimated` | 4.7.1 | Expo 58'in sürümü. React Native 0.89.1 ile 4.8.1. |
| `react-native-worklets` | 0.13.3 | Reanimated 4.7.1'in istediği hat. React Native 0.89.1 ile 0.14.1. |
| `react-native-gesture-handler` | 3.3.0 | Expo 58'in sürümü. React Native 0.89.1 ile 3.5.1. |
| `react-native-svg` | 15.16.2 | Expo 58'in istediği 15.16.0 ile React Native Web Storybook derlenmiyor. |
| `react-native-safe-area-context` | 5.11.1 | Expo 58'in aralığında. Native Storybook istiyor. |
| `lottie-react-native` | 7.5.2 | Tofy'nin native hareketi. Expo 58'in aralığında. 7.5.3 bugün yayınlandı, beklenmeli. |
| `lottie-web` | 5.13.0 | Tofy'nin web hareketi. WASM indirmez. Hafif sürümü gerektiğinde yüklenir. |
| `@lottiefiles/dotlottie-react` | 0.13.5 | Yalnızca Storybook'ta. lottie-react-native'in web'de istediği eş. WASM yerelden sunulur. |
| `@babel/core` | 7.29.21 | React Native araçları 7 istiyor. |
| `@babel/runtime` | 7.29.20 | React Native'in Babel ayarı bu paketi bizim koda ekliyor. Yazılmazsa eksik kalır. |
| `@react-native/babel-preset` | 0.88.2 | React Native ile aynı sürüm. 0.89 setinde 0.89.1. |
| `@react-native/metro-config` | 0.88.2 | Worklets'in zorunlu eşi. 0.89 setinde 0.89.1. |
| `@react-native/jest-preset` | 0.88.2 | Native testlerin temeli. Expo ve çıplak React Native için aynı. 0.89 setinde 0.89.1. |
| `jest` | 30.5.2 | Native bileşen testi geçti. Reanimated'ın resolver ayarı gerekir. |
| `@testing-library/react-native` | 14.1.1 | Bileşen kullanıcı gibi basılarak test edildi. |
| `test-renderer` | 1.3.3 | React 19.3 için. React 19.2'de 1.2.0. |
| `@testing-library/react` | 16.3.3 | Web bileşen testleri için. Eş denetimi temiz, test yazılmadı. |
| `@testing-library/dom` | 10.4.2 | @testing-library/react'in zorunlu eşi. |
| `radix-ui` | 1.9.1 | Web davranış katmanı için aday. Ölçümden sonra React Aria ile ikisinden biri kalır. |
| `react-aria-components` | 1.23.0 | Web davranış katmanı için diğer aday. |
| `typescript` | 6.0.3 | typescript-eslint'in desteklediği en yeni hat. `tsc` hatasız geçti. |
| `@types/react` | 19.3.4 | React 19.3 tipleri. |
| `@types/react-dom` | 19.3.0 | React 19.3 tipleri. |
| `@types/node` | 22.20.8 | Node 22 tipleri. |
| `vite` | 8.4.5 | Storybook 11 ve Vitest 5 ile uyumlu. |
| `@vitejs/plugin-react` | 6.4.0 | Vite 8 için. |
| `storybook` | 11.1.0 | Tek Storybook'un ana paketi. |
| `@storybook/react-vite` | 11.1.0 | Web kütüphanesinin Storybook'u. Derlendi. |
| `@storybook/react-native-web-vite` | 11.1.0 | Native kütüphanenin tarayıcı önizlemesi. Derlendi ve çizildi. |
| `@storybook/react-native` | 11.0.1 | Cihazda Storybook. Eş denetimi temiz, cihazda denenmedi. |
| `@storybook/addon-docs` | 11.1.0 | Belge sayfaları ve prop tabloları. |
| `@storybook/addon-a11y` | 11.1.0 | Erişilebilirlik denetimi. |
| `@storybook/addon-vitest` | 11.1.0 | Hikâyeler test olarak çalıştı. |
| `@gorhom/bottom-sheet` | 5.2.14 | Yalnızca native Storybook uygulaması istiyor. |
| `vitest` | 5.1.2 | Web birim ve hikâye testleri. |
| `@vitest/browser-playwright` | 5.1.2 | Vitest'i gerçek tarayıcıda çalıştırır. vitest ile aynı sürüm olmalı. |
| `playwright` | 1.66.1 | Tarayıcı sürücüsü. @playwright/test ile aynı sürüm. |
| `@playwright/test` | 1.66.1 | Görsel ve klavye testleri. Kapta tarayıcı yolu elle verilir. |
| `eslint` | 10.17.0 | typescript-eslint 8.77 ile çalıştı. |
| `typescript-eslint` | 8.77.0 | TypeScript 6.0.3 ile çalıştı. |
| `eslint-plugin-react-hooks` | 7.1.1 | React kuralları. Reanimated'da `.set()` yazımını zorunlu kılar. |
| `stylelint` | 18.2.0 | 18.3.0 bugün yayınlandı. Örnek CSS denetimi geçti. |
| `stylelint-config-standard` | 41.1.0 | stylelint 18 için. |
| `@terrazzo/cli` | 2.11.0 | Önerilen token aracı. Resolver dosyasını okuyan tek araç; modlar standart dosyada kalır. |
| `@terrazzo/parser` | 2.11.0 | Eklentilerin zorunlu eşi. Native çıktı eklentimiz bununla yazılır. |
| `@terrazzo/plugin-css` | 2.11.0 | `--tg-` önekli CSS değişkenlerini yazdı. |
| `@terrazzo/plugin-js` | 2.11.0 | İsteğe bağlı. İstemci için ağır; README'si sunucu tarafını öneriyor. |
| `style-dictionary` | 5.8.1 | Terrazzo'nun alternatifi. Seçilmezse çıkarılır. |
| `@iconify-json/solar` | 1.2.18 | Yalnızca ikon üretim betiği okur, uygulama paketine girmez. Sıkı kurulum denemesinin dışında ayrıca incelendi; eş bağımlılığı yok. |
| `@modelcontextprotocol/server` | 2.6.0 | Tasarım sistemi MCP sunucusu için güncel hat. |
| `@modelcontextprotocol/client` | 2.6.0 | Yalnızca sunucunun testinde kullanılır. |
| `zod` | 4.6.7 | MCP araç girdilerini tanımlar. |
| `@changesets/cli` | 3.2.0 | Sürüm ve değişiklik kaydı. Kuruldu, komutu çalıştırılmadı. |

## Solar ikonları

`@iconify-json/solar` 1.2.18 içinde adı `-bold` ile biten 1.719 ikon var. `-bold-duotone` bu sayıya girmiyor; o 1.753. 1.719 ikonun 27'si paketin `hidden` diye işaretlediği ikon. Kullanılabilir Bold sayısı 1.692. Ayrıca `-bold` ile biten 86 takma ad var. Lisans alanı `package.json` içinde `CC-BY-4.0`, `info.json` içinde `CC BY 4.0`. Yazar alanı 480 Design. `solar-icon-set` 2.0.1'in lisans alanı `GPL-3.0`, LICENSE dosyası da GPL sürüm 3. Kullanılabilir Bold ikonlardan yalnızca `smartphone-update-bold` sabit beyaz (`#fff`) içeriyor; alınırsa `currentColor` kuralına göre düzeltilmeli. Çizim gövdesinin ortancası 1.260 bayt, sıkıştırılmamış. 1.719 ikonun 1.104'ü 1 KB'ı geçiyor. "Tek ikon 1 KB altı" hedefinin sıkıştırılmış boyutla mı ölçüleceği yazılmalı.
