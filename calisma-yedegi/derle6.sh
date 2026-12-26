# Üç markanın altı Storybook'unu son kodla derler ve 6050'nin sunduğu $S/site-son içine takas eder. İkişer ikişer.
S=/tmp/claude-0/s/845220281294/scratchpad; SITE=$S/site-son; cd /home/user/tofygo-design-system
: > $S/derle6.txt
book() { # klasör marka uygulama
  local name=${1//\//-} start=$(date +%s); local out=$S/derle6-$name
  rm -rf "$out"
  if (cd apps/$3 && BRAND=$2 STORYBOOK_DISABLE_TELEMETRY=1 NODE_OPTIONS=--max-old-space-size=4096 npx storybook build -o "$out" --quiet) > $S/derle6-$name.txt 2>&1; then
    mkdir -p "$SITE/$(dirname $1)"; [ -d "$SITE/$1" ] && mv "$SITE/$1" "$out-eski"; mv "$out" "$SITE/$1"; rm -rf "$out-eski"
    echo "✓ $1 ($(( $(date +%s) - start )) sn)" >> $S/derle6.txt
  else echo "✗ $1" >> $S/derle6.txt; fi
}
only=${1:-hepsi}
{ [ $only = hepsi ] || [ $only = tofygo ]; } && { book storybook tofygo docs & book native tofygo docs-native & wait; }
{ [ $only = hepsi ] || [ $only = kerte ]; } && { book marka/kerte/storybook kerte docs & book marka/kerte/native kerte docs-native & wait; }
{ [ $only = hepsi ] || [ $only = pirpir ]; } && { book marka/pirpir/storybook pirpir docs & book marka/pirpir/native pirpir docs-native & wait; }
date -u '+bitti %H:%M' >> $S/derle6.txt
