# Web Storybook'unu yeniden derler, üç markanın eski önizlemesinin yanına koyar.
cd /home/user/tofygo-design-system
S=/tmp/claude-0/s/845220281294/scratchpad
bash scripts/slot.sh bash -c "cd apps/docs && STORYBOOK_DISABLE_TELEMETRY=1 npx storybook build --quiet -o $S/site-son/storybook.yeni" > $S/markalar-derle.txt 2>&1 || { echo "derlenmedi"; tail -20 $S/markalar-derle.txt; exit 1; }
rm -rf $S/site-son/storybook && mv $S/site-son/storybook.yeni $S/site-son/storybook && echo derlendi
