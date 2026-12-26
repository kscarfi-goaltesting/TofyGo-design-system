# Site derlemesinden iki akış: karşılama ve sınıf formu, bütün pencerelerde.
S=/tmp/claude-0/s/845220281294/scratchpad
bash $S/derle-yeni.sh; tail -2 $S/site-yeni.txt | head -1
bash $S/site-ile.sh $S/site-yeni 6071 "node scripts/acceptance.ts --base {site} --only ekranlar --yalniz karsilama,sinif-formu,soru,konusma --jobs 3"
echo "akis cikis $?"; date -u +%H:%M
