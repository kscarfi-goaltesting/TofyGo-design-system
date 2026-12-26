# Geliştirme sunucularını ve derlenmiş siteyi yeniden açar.
cd /home/user/tofygo-design-system
S=/tmp/claude-0/s/845220281294/scratchpad
(cd apps/docs && exec npx storybook dev -p 6006 --host 127.0.0.1 --ci > $S/web-dev.txt 2>&1) &
(cd apps/docs-native && exec npx storybook dev -p 6007 --host 127.0.0.1 --ci > $S/native-dev.txt 2>&1) &
(exec node scripts/lib/serve.ts $S/site-son 6023 /TofyGo-design-system > $S/site-son.txt 2>&1) &
wait
