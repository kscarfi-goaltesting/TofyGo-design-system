#!/usr/bin/env bash
# GEÇİCİ, son gönderimde silinir. Ana ekran uygulaması bilerek dondurulur, sistem "yanıt vermiyor" kutusunu açar.
home=com.google.android.apps.nexuslauncher
front() { adb shell dumpsys window displays | grep -m1 mCurrentFocus; }
freeze() {
  adb shell input keyevent KEYCODE_HOME; sleep 4; front
  local pid; pid=$(adb shell pidof $home); echo "ana ekran $pid"
  adb shell kill -STOP "$pid"
  adb shell input tap 540 1200; sleep 1; adb shell input tap 540 1300
  for i in $(seq 1 30); do
    sleep 3
    if front | grep -q "Not Responding"; then echo "SONUÇ: kutu açıldı ($((i * 3)) sn)"; front; return; fi
    if [ "$(adb shell pidof $home)" != "$pid" ]; then echo "SONUÇ: kutu açılmadı, ana ekran sessizce kapatıldı ($((i * 3)) sn)"; return; fi
  done
  echo "SONUÇ: 90 saniyede ikisi de olmadı"
}
reread() { adb shell "cmd uimode night yes && cmd uimode night no"; sleep 4; }

adb root; sleep 3; adb wait-for-device
adb install "$RUNNER_TEMP/app-release.apk"
echo "=== 1. Kutular açık. Tur kutuyu görüp kapatmalı, görüntü temiz olmalı."
adb shell settings put global hide_error_dialogs 0; reread; freeze
node apps/mobile/tour/run.ts --platform android --filter accordion--default,button--primary --out ortu --tree; echo "SONUÇ: tur $?"
node -e "
import('./apps/mobile/tour/picture.ts').then(({ decode }) => {
  const { readFileSync, readdirSync } = require('node:fs');
  for (const name of readdirSync('ortu/android')) {
    const { width, height, data } = decode(readFileSync('ortu/android/' + name));
    const at = (x, y) => [...data.subarray((y * width + x) * 4, (y * width + x) * 4 + 3)].join(' ');
    console.log('SONUÇ:', name, width, height, 'kenar', at(5, 640), 'orta', at(270, 640));
  }
  for (const name of readdirSync('ortu/erisim')) console.log('SONUÇ: ağaç', name, readFileSync('ortu/erisim/' + name, 'utf8').includes('com.tofygo.designsystem'));
})"
front
echo "=== 2. Ayar yazıldı, telefon daha okumadı."
adb shell settings put global hide_error_dialogs 1; freeze
adb shell am force-stop $home; sleep 6; front
echo "=== 3. Gece kipi açılıp kapandı, telefon ayarı okudu."
reread; freeze; front
exit 0
