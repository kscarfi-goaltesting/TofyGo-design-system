S=/tmp/claude-0/s/845220281294/scratchpad; site=$1
one() { node $S/bak.mjs $S/foy375/d$1.png dark 375 8 0.5 --native --h 667 --base $site/native --wait 900 $(cat $S/foy375/n$1) 2>&1 | tail -1; }
for f in 00 02 04; do one $f & one $(printf '%02d' $((10#$f + 1))) & wait; done
