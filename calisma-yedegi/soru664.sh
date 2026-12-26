S=/tmp/claude-0/s/845220281294/scratchpad; site=$1
for p in "web $site/storybook ''" "native $site/native --native"; do set -- $p; for g in "600 960" "664 1024" "768 1024" "820 1180"; do set -- $1 $2 $3 $g; [ "$3" = "''" ] && n="" || n="$3"; node $S/bak.mjs $S/bk-soru-$1-$4.png light $4 1 0.6 $n --h $5 --base $2 --wait 1200 ekranlar-soru--default 2>&1 | tail -1; done; done
