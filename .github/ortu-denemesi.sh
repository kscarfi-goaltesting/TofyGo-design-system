#!/usr/bin/env bash
# GEÇİCİ, son gönderimde silinir. Ana ekran uygulaması öndeyken dondurulur ve ona dokunulur: sistem "yanıt vermiyor" kutusunu açar.
home=com.google.android.apps.nexuslauncher
app=com.tofygo.designsystem
front() { adb shell dumpsys window displays | grep -m1 -o 'mCurrentFocus=.*'; }
why() { adb logcat -b all -d | grep -E "am_anr|ANR in com|Killing [0-9]+:$home" | cut -c1-230 | head -6; }
reread() { adb shell "cmd uimode night yes && cmd uimode night no"; sleep 5; }
fresh() { adb shell am force-stop $app; adb shell am force-stop $home; sleep 6; }
# Dondurur, kutudan uzağa dokunur, 40 saniye boyunca öndeki pencereyi izler.
freeze() {
  local last="" now
  adb logcat -b all -c
  adb shell input keyevent KEYCODE_HOME; sleep 5
  pid=$(adb shell pidof $home)
  adb shell kill -STOP "$pid"
  adb shell input tap 540 250 > /dev/null 2>&1 &
  for i in $(seq 1 40); do
    now=$(front); [ "$now" != "$last" ] && echo "SONUÇ: ${i}. sn önde $now, ana ekran $(adb shell pidof $home) (donan $pid)"; last=$now
    grep -q "Not Responding" <<< "$now" && break
    sleep 1
  done
  why
}

adb root; sleep 3; adb wait-for-device
adb install "$RUNNER_TEMP/app-release.apk"
echo "=== 1. Kutulara izin var: kutu açılıyor mu?"
adb shell settings put global hide_error_dialogs 0; reread; freeze
echo "=== 2. Kutu açıkken tur koşar: kutuyu görüp kapatmalı, görüntüler temiz olmalı."
node apps/mobile/tour/run.ts --platform android --filter=--default --part 1/20 --out ortu --tree; echo "SONUÇ: tur $?"
node -e "
import('./apps/mobile/tour/picture.ts').then(({ decode }) => {
  const { readFileSync, readdirSync } = require('node:fs');
  for (const name of readdirSync('ortu/android')) {
    const { width, data } = decode(readFileSync('ortu/android/' + name));
    const at = (x, y) => [...data.subarray((y * width + x) * 4, (y * width + x) * 4 + 3)].join(' ');
    console.log('SONUÇ:', name, 'kenar', at(5, 640), 'orta', at(270, 640));
  }
  for (const name of readdirSync('ortu/erisim')) console.log('SONUÇ: ağaç', name, readFileSync('ortu/erisim/' + name, 'utf8').includes('com.tofygo.designsystem'));
})"
echo "=== 3. Açılışta çıkmış kutu: ayar yazılınca gidiyor mu, komut kapatıyor mu?"
fresh; freeze
adb shell settings put global hide_error_dialogs 1; sleep 3; echo "SONUÇ: ayar yazıldı, önde $(front)"
reread; echo "SONUÇ: gece kipi açılıp kapandı, önde $(front)"
adb shell am start -a android.intent.action.VIEW -d "'tofygo://story?id=button--primary'" $app; sleep 8; echo "SONUÇ: uygulama açıldı, önde $(front)"
adb shell "dumpsys window displays | grep -o 'Not Responding: [a-z.]*' | cut -d ' ' -f 3 | sort -u | xargs -r -n 1 am force-stop"; sleep 3; echo "SONUÇ: komuttan sonra önde $(front)"
echo "=== 4. Ayar yazılı, gece kipi oynatılmadı: kutu hiç açılmamalı."
adb shell settings put global hide_error_dialogs 0; reread
adb shell settings put global hide_error_dialogs 1; fresh; freeze
exit 0
