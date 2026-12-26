# Duran denetimler: lint, tip, üretilen dosyalar. Sonuç $D içinde, özet ekranda.
D=/tmp/claude-0/s/845220281294/scratchpad/duragan; mkdir -p $D; rm -f $D/*
cd /home/user/tofygo-design-system
(npx eslint packages --max-warnings 0 > $D/eslint1.txt 2>&1; echo "cikis $?" >> $D/eslint1.txt) &
(npx eslint apps scripts brands *.mjs *.ts --max-warnings 0 --no-error-on-unmatched-pattern > $D/eslint2.txt 2>&1; echo "cikis $?" >> $D/eslint2.txt) &
(npx stylelint "packages/**/*.css" "apps/**/*.css" "apps/*/.storybook/*.css" > $D/stylelint.txt 2>&1; echo "cikis $?" >> $D/stylelint.txt; for p in brand core tokens icons art motion react react-native mcp-server; do npx tsc -p packages/$p --noEmit > $D/tip-$p.txt 2>&1; echo "cikis $?" >> $D/tip-$p.txt; done) &
(for p in apps/docs apps/docs-native apps/kitap apps/mobile scripts packages/core/test brands/tofygo/tools; do n=$(echo $p | tr / -); npx tsc -p $p --noEmit > $D/tip-$n.txt 2>&1; echo "cikis $?" >> $D/tip-$n.txt; done; node scripts/index.ts --check > $D/index.txt 2>&1; echo "cikis $?" >> $D/index.txt; node scripts/matris.mjs --check > $D/matris.txt 2>&1; echo "cikis $?" >> $D/matris.txt) &
wait
for f in $D/*.txt; do c=$(tail -1 $f); if [ "$c" != "cikis 0" ]; then echo "== $(basename $f) $c"; grep -v "^$" $f | cut -c1-230 | head -${1:-25}; fi; done; echo bitti
