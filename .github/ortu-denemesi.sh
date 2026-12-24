#!/usr/bin/env bash
# GEÇİCİ, son gönderimde silinir. Ana ekran uygulaması bilerek dondurulur, sonra uygulama açılır: sistem "yanıt vermiyor" kutusunu açar.
home=com.google.android.apps.nexuslauncher
app=com.tofygo.designsystem
front() { adb shell dumpsys window displays | grep -m1 -o 'mCurrentFocus=.*'; }
freeze() {
  adb logcat -b all -c
  adb shell am force-stop $app
  adb shell input keyevent KEYCODE_HOME; sleep 5
  pid=$(adb shell pidof $home); echo "ana ekran $pid, önde: $(front)"
  adb shell kill -STOP "$pid"
}
# Öndeki pencereyi bu kadar saniye izler, değişince yazar.
watch() {
  local last="" now
  for i in $(seq 1 "$1"); do now=$(front); [ "$now" != "$last" ] && echo "SONUÇ: ${i}. sn önde $now, ana ekran $(adb shell pidof $home)"; last=$now; sleep 1; done
}
why() { adb logcat -b all -d | grep -E "am_anr|am_kill|am_crash|ANR in|Showing ANR|anr dialog|Killing [0-9]+:$home" | cut -c1-260 | head -12; }
reread() { adb shell "cmd uimode night yes && cmd uimode night no"; sleep 5; }

adb root; sleep 3; adb wait-for-device
adb install "$RUNNER_TEMP/app-release.apk"
adb shell settings get global hide_error_dialogs
echo "=== 1. Kutular açık, yalnız uygulama açılır."
adb shell settings put global hide_error_dialogs 0; reread; freeze
adb shell am start -a android.intent.action.VIEW -d "'tofygo://story?id=button--primary'" $app; watch 45; why
echo "=== 2. Kutular açık, tur koşar. Tur kutuyu görüp kapatmalı, görüntüler temiz olmalı."
adb shell am force-stop $home; sleep 5; freeze
node apps/mobile/tour/run.ts --platform android --filter --default --part 1/5 --out ortu --tree; echo "SONUÇ: tur $?"; why
node -e "
import('./apps/mobile/tour/picture.ts').then(({ decode }) => {
  const { readFileSync, readdirSync } = require('node:fs');
  for (const name of readdirSync('ortu/android')) {
    const { width, data } = decode(readFileSync('ortu/android/' + name));
    const at = (x, y) => [...data.subarray((y * width + x) * 4, (y * width + x) * 4 + 3)].join(' ');
    console.log('SONUÇ:', name, 'kenar', at(5, 640), 'orta', at(270, 640));
  }
})"
echo "=== 3. Ayar yazıldı, telefon daha okumadı."
adb shell settings put global hide_error_dialogs 1; adb shell am force-stop $home; sleep 5; freeze
adb shell am start -a android.intent.action.VIEW -d "'tofygo://story?id=button--primary'" $app; watch 45; why
echo "=== 4. Gece kipi açılıp kapandı, telefon ayarı okudu."
adb shell am force-stop $home; sleep 5; reread; freeze
adb shell am start -a android.intent.action.VIEW -d "'tofygo://story?id=button--primary'" $app; watch 45; why
exit 0
