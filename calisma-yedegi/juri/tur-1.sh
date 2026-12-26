# Önizleme açıkken bir kerede bakılacaklar. WEB ve NATIVE ortamdan gelir.
S=/tmp/claude-0/s/845220281294/scratchpad; D=$S/juri/duzelen
cd $S/juri
for p in web native; do node kare-dizi.mjs $p table--default "Sort by Word" $D/tablo-sira-$p.png 390 844 0,60,140,240,500 || echo "tablo $p olmadı"; done
node cocuk-bak.mjs web 820x1180 1280x800 & node cocuk-bak.mjs native 820x1180 1280x800 & wait
for n in 3 5 6 7 8; do timeout 100 node duzeltme.mjs $n || echo "duzeltme $n olmadı"; done
