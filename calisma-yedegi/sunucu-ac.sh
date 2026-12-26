# Geliştirme Storybook'ları yanıt vermiyorsa açar, açıksa dokunmaz. İki ajan aynı anda koşsa da bir kez açılır.
S=/tmp/claude-0/s/845220281294/scratchpad
exec 9> $S/sunucu.kilit; flock 9
cd /home/user/tofygo-design-system
for pair in "docs 6006 web-dev" "docs-native 6007 native-dev"; do
  set -- $pair
  curl -s -o /dev/null -m 4 "http://127.0.0.1:$2/iframe.html" && { echo "$2 açık"; continue; }
  (cd apps/$1 && STORYBOOK_DISABLE_TELEMETRY=1 setsid nohup npx storybook dev -p $2 --host 127.0.0.1 --ci > $S/$3.txt 2>&1 9>&- < /dev/null &)
  for i in $(seq 1 90); do curl -s -o /dev/null -m 2 "http://127.0.0.1:$2/iframe.html" && break; sleep 1; done
  curl -s -o /dev/null -m 4 "http://127.0.0.1:$2/iframe.html" && echo "$2 açıldı" || { echo "$2 AÇILMADI"; tail -5 $S/$3.txt; }
done
