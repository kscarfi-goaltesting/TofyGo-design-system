# Kullanım: foy-cek.sh <site adresi>   768 px'te kalan genel bakışlar (web), taze derlemeden.
S=/tmp/claude-0/s/845220281294/scratchpad; site=$1
{ echo chip--overview memory-tile--overview spell-row--overview word-card--overview activity-row--overview child-row--overview; } > $S/foy768/w05b
for f in 05b 06 07 08 09; do
  node $S/bak.mjs $S/foy768/y$f.png light 768 5 0.42 --base $site/storybook --wait 900 $(cat $S/foy768/w$f) 2>&1 | tail -1
done
